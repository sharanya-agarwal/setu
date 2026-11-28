import { SUBJECTS, allLessons } from "@/content";
import type { DbUser } from "./db";
import type { HomeworkAssignment, HomeworkView, ProfileState } from "./types";
import { ibLevelForPct } from "./types";
import { isSubjectShown, subjectNameFor } from "./subject-rules";
import { usedSubjectIds } from "./subject-view";

/**
 * Server-side helpers shared by the parent/educator APIs: compute a student's
 * per-subject IB levels and whether homework assignments are complete.
 */

export interface SubjectSnapshot {
  subjectId: string;
  name: string;
  icon: string;
  accent: string;
  /** ACCURACY: share of answered questions that were right. Says nothing about how
   *  much of the subject has been covered — 1 lesson answered perfectly is 100%. */
  masteryPct: number;
  /** COVERAGE: share of the subject's lessons finished. This is the "how far along
   *  are they" number a parent actually expects from a progress bar. */
  completionPct: number;
  /** How many questions the accuracy figure is based on. 3 answers is not a verdict. */
  answered: number;
  /** Estimated IB MYP achievement level 1-7 from average mastery. */
  level: number;
  lessonsCompleted: number;
  lessonsTotal: number;
}

export function subjectSnapshots(state: ProfileState | undefined): SubjectSnapshot[] {
  const stats = state?.skillStats ?? {};
  const p = state?.personalization;
  const used = usedSubjectIds(state);
  return SUBJECTS.flatMap((s) => {
    const lessons = allLessons(s);
    const skills = new Set<string>();
    for (const { lesson } of lessons) for (const q of lesson.questions) skills.add(q.skill);
    // Mastery = honest accuracy (correct/attempted) over the skills actually practised.
    let correct = 0;
    let attempts = 0;
    for (const sk of skills) {
      const st = stats[sk];
      if (!st) continue;
      correct += st.correct;
      attempts += st.attempts;
    }
    const masteryPct = attempts ? Math.round((correct / attempts) * 100) : 0;
    const lessonsCompleted = lessons.filter(({ lesson }) => state?.lessonProgress?.[lesson.id]?.completed).length;
    const completionPct = lessons.length ? Math.round((lessonsCompleted / lessons.length) * 100) : 0;
    // A subject the child's board doesn't have (Design off IB, say) is left out unless
    // they have actually used it (the same test the student's own menus use, so a
    // parent never sees a subject the child can't reach), and every name is the
    // board's own: a parent of a CBSE child should read "Social Science", not IB's
    // "Individuals & Societies".
    if (!isSubjectShown(p, s.id, state?.grade) && !used.has(s.id)) return [];
    return [{
      subjectId: s.id,
      name: subjectNameFor(p, s.id, state?.grade, s.name),
      icon: s.icon,
      accent: s.accent,
      masteryPct,
      completionPct,
      answered: attempts,
      level: ibLevelForPct(masteryPct),
      lessonsCompleted,
      lessonsTotal: lessons.length,
    }];
  });
}

export function homeworkView(hw: HomeworkAssignment, state: ProfileState | undefined): HomeworkView {
  let done = false;
  if (hw.kind === "custom") done = !!hw.completedAt;
  else if (hw.kind === "lesson" && hw.lessonId) done = !!state?.lessonProgress?.[hw.lessonId]?.completed;
  else if (hw.kind === "exam" && hw.subjectId)
    done = !!state?.examHistory?.some((e) => e.subjectId === hw.subjectId && e.at >= hw.createdAt);
  return { ...hw, done };
}

/** Per-skill strengths and weaknesses across everything the student has practised.
 *  Based on real accuracy — a skill in progress that they're acing counts as a strength,
 *  and only genuine struggle (several wrong + low accuracy) counts as a weakness. */
export function skillBreakdown(state: ProfileState | undefined) {
  const entries = Object.entries(state?.skillStats ?? {}).map(([skill, st]) => {
    const attempts = st.attempts || 0;
    const wrong = Math.max(0, attempts - st.correct);
    const pct = attempts ? Math.round((st.correct / attempts) * 100) : 0;
    return { skill, pct, wrong };
  });
  const sorted = [...entries].sort((a, b) => b.pct - a.pct);
  return {
    strengths: sorted.filter((e) => e.pct >= 85).slice(0, 5).map(({ skill, pct }) => ({ skill, pct })),
    weaknesses: sorted
      .filter((e) => e.wrong >= 2 && e.pct < 55)
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 5)
      .map(({ skill, pct }) => ({ skill, pct })),
  };
}

/** Engagement over the last `days` days: XP per day + active-day count + consistency %. */
export function engagement(state: ProfileState | undefined, days = 14) {
  const daily = state?.dailyActivity ?? {};
  const out: { day: string; xp: number }[] = [];
  const base = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    out.push({ day: key, xp: daily[key] ?? 0 });
  }
  const activeDays = out.filter((d) => d.xp > 0).length;
  return {
    series: out,
    activeDays,
    consistencyPct: Math.round((activeDays / days) * 100),
    xpThisPeriod: out.reduce((sum, d) => sum + d.xp, 0),
  };
}

/** Compact overview of one student, safe to show their parent or educator. */
export function studentSummary(u: DbUser, state: ProfileState | undefined) {
  const subjects = subjectSnapshots(state);
  const weakest = [...subjects].sort((a, b) => a.masteryPct - b.masteryPct)[0] ?? null;
  const eng = engagement(state);
  const skills = skillBreakdown(state);
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    grade: u.grade,
    goals: u.goals,
    plan: u.plan,
    xp: state?.xp ?? 0,
    streak: state?.streak ?? 0,
    lessonsCompleted: Object.values(state?.lessonProgress ?? {}).filter((p) => p.completed).length,
    curriculum: state?.personalization?.curriculum ?? null,
    subjects,
    weakest,
    strengths: skills.strengths,
    weaknesses: skills.weaknesses,
    engagement: eng,
  };
}
