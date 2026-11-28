import type { ProfileState, SkillStat, Subject, Unit } from "./types";
import { allLessons, subjectSkills } from "@/content";

/**
 * How a skill is doing, based on the honest tally of correct vs attempted — NOT a
 * slow-climbing EMA. The rules match how a teacher actually grades effort:
 *
 *   • Just started / mid-way but getting them right → "Amazing" (never punished for
 *     not having finished yet).
 *   • A slip or two → "Developing".
 *   • Only when several are wrong AND accuracy is low → "Needs work".
 *
 * This is why a half-finished skill a learner is acing shows Amazing, not "Needs work".
 */
export type MasteryBand = "amazing" | "developing" | "needs-work" | "none";

export interface MasteryView {
  attempts: number;
  correct: number;
  wrong: number;
  /** 0..100 accuracy over attempted questions (0 when nothing attempted). */
  accuracy: number;
  band: MasteryBand;
  label: string;
  /** i18n key for `label`, so components can translate it with t(labelKey, label). */
  labelKey: string;
  color: string;
  /** True only for genuine trouble (several wrong + low accuracy) — drives "Needs attention". */
  needsWork: boolean;
}

const COLORS: Record<MasteryBand, string> = {
  amazing: "#34d399", // mint/green
  developing: "#fbbf24", // amber
  "needs-work": "#f87171", // coral/red
  none: "#94a3b8", // slate — not started
};

/** i18n keys, parallel to LABELS. */
const LABEL_KEYS: Record<MasteryBand, string> = {
  amazing: "mastery.amazing",
  developing: "mastery.developing",
  "needs-work": "mastery.needsWork",
  none: "mastery.notStarted",
};

const LABELS: Record<MasteryBand, string> = {
  amazing: "Amazing",
  developing: "Developing",
  "needs-work": "Needs work",
  none: "Not started",
};

export function masteryView(stat: SkillStat | undefined): MasteryView {
  const attempts = stat?.attempts ?? 0;
  const correct = stat?.correct ?? 0;
  const wrong = Math.max(0, attempts - correct);
  const accuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;

  let band: MasteryBand;
  if (attempts === 0) band = "none";
  else if (wrong === 0 || accuracy >= 85) band = "amazing";
  else if (wrong >= 2 && accuracy < 55) band = "needs-work";
  else band = "developing";

  return {
    attempts,
    correct,
    wrong,
    accuracy,
    band,
    label: LABELS[band],
    labelKey: LABEL_KEYS[band],
    color: COLORS[band],
    needsWork: band === "needs-work",
  };
}

/** The skills a subject teaches that the learner has actually attempted. */
export function attemptedSkills(subject: Subject, state: ProfileState | undefined): string[] {
  const stats = state?.skillStats ?? {};
  return subjectSkills(subject).filter((sk) => (stats[sk]?.attempts ?? 0) > 0);
}

/** Overall accuracy across every skill the learner has attempted in a subject. */
export function subjectAccuracy(subject: Subject, state: ProfileState | undefined): MasteryView {
  const stats = state?.skillStats ?? {};
  let correct = 0;
  let attempts = 0;
  for (const sk of subjectSkills(subject)) {
    const s = stats[sk];
    if (!s) continue;
    correct += s.correct;
    attempts += s.attempts;
  }
  return masteryView({ correct, attempts });
}

/** Fraction 0..1 of a subject's lessons the learner has completed (within a band, if given). */
export function subjectCompletion(
  subject: Subject,
  state: ProfileState | undefined,
  keep?: (unit: Unit) => boolean
): { done: number; total: number; pct: number } {
  const lessons = allLessons(subject).filter(({ unit }) => (keep ? keep(unit) : true));
  const done = lessons.filter(({ lesson }) => state?.lessonProgress?.[lesson.id]?.completed).length;
  const total = lessons.length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

/** Fraction 0..1 of a single unit's lessons the learner has completed. */
export function unitCompletion(unit: Unit, state: ProfileState | undefined): { done: number; total: number; pct: number } {
  const total = unit.lessons.length;
  const done = unit.lessons.filter((l) => state?.lessonProgress?.[l.id]?.completed).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}
