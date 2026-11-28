import type { GradeBand, Lesson, Question, Subject, SubjectId, Unit } from "@/lib/types";
import { math } from "./math";
import { science } from "./science";
import { english } from "./english";
import { societies } from "./societies";
import { language } from "./language";
import { arts } from "./arts";
import { phe } from "./phe";
import { design } from "./design";
import { accountancy } from "./accountancy";
import { business } from "./business";
import { economics } from "./economics";
import generatedUnits from "./generated-units.json";

/**
 * Additional syllabus units authored as data (schema-validated) and codegenned into
 * generated-units.json, merged onto each subject so every grade band has a full pool
 * of units. Keeping them as JSON keeps generated content from ever breaking the build.
 */
const GENERATED = generatedUnits as unknown as Partial<Record<SubjectId, Unit[]>>;

/** Primary bands whose thin, hand-written placeholder units are retired the moment
 *  proper full units are authored for that subject+band (they were pitched too low). */
const PRIMARY_BANDS = new Set<GradeBand>(["g1-2", "g3-5"]);

function withGenerated(subject: Subject): Subject {
  const extra = GENERATED[subject.id];
  if (!extra || extra.length === 0) return subject;
  const generatedBands = new Set(extra.map((u) => u.band).filter(Boolean) as GradeBand[]);
  // Drop the legacy primary placeholder unit for any band we've now authored real units for.
  const kept = subject.units.filter((u) => !(u.band && PRIMARY_BANDS.has(u.band) && generatedBands.has(u.band)));
  const existing = new Set(kept.map((u) => u.id));
  const merged = [...kept, ...extra.filter((u) => !existing.has(u.id))];
  return { ...subject, units: merged };
}

// The three commerce subjects come last: they show only on the boards and grades
// that teach them (subject-rules.ts), so for most students the list is unchanged.
export const SUBJECTS: Subject[] = [math, science, english, societies, language, arts, phe, design, accountancy, business, economics].map(
  withGenerated
);

export function getSubject(id: string): Subject | undefined {
  return SUBJECTS.find((s) => s.id === id);
}

export function getUnit(subjectId: string, unitId: string): Unit | undefined {
  return getSubject(subjectId)?.units.find((u) => u.id === unitId);
}

export function getLesson(subjectId: string, lessonId: string): { subject: Subject; unit: Unit; lesson: Lesson } | undefined {
  const subject = getSubject(subjectId);
  if (!subject) return undefined;
  for (const unit of subject.units) {
    const lesson = unit.lessons.find((l) => l.id === lessonId);
    if (lesson) return { subject, unit, lesson };
  }
  return undefined;
}

export function allLessons(subject: Subject): { unit: Unit; lesson: Lesson }[] {
  return subject.units.flatMap((unit) => unit.lessons.map((lesson) => ({ unit, lesson })));
}

export function questionKey(subjectId: SubjectId, lessonId: string, questionId: string): string {
  return `${subjectId}/${lessonId}/${questionId}`;
}

export function findQuestion(subjectId: string, lessonId: string, questionId: string): Question | undefined {
  return getLesson(subjectId, lessonId)?.lesson.questions.find((q) => q.id === questionId);
}

export interface QuestionRef {
  q: Question;
  subjectId: SubjectId;
  lessonId: string;
  /** The full questionKey — what any NEW stored reference should use. */
  key: string;
}

/** Every bare question id → the questions carrying it. Built once, on first fallback. */
let bareIndex: Map<string, QuestionRef[]> | null = null;

/**
 * Resolve a stored question reference to the question itself.
 *
 * Question ids are only unique WITHIN a lesson: AI-generated lessons all restart at
 * q1..q8, so hundreds of questions are called "q1". Anything that stores a reference
 * (educator sheets, live-class pushes) must store the full questionKey
 * "subject/lesson/question", and that is what this resolves first.
 *
 * Bare ids are still accepted, because sheets saved before keys existed hold them.
 * Those resolve to the first match (inside `subjectHint` when the caller knows the
 * subject, as a sheet does), with a warning when the id is ambiguous so a
 * wrong-question report can be traced.
 */
export function resolveQuestionRef(ref: string, subjectHint?: string): QuestionRef | null {
  if (!ref) return null;
  const parts = ref.split("/");
  if (parts.length >= 3) {
    const subjectId = parts[0];
    const questionId = parts[parts.length - 1];
    const lessonId = parts.slice(1, -1).join("/");
    const found = getLesson(subjectId, lessonId);
    const q = found?.lesson.questions.find((x) => x.id === questionId);
    return q && found ? { q, subjectId: found.subject.id, lessonId, key: ref } : null;
  }

  if (!bareIndex) {
    bareIndex = new Map();
    for (const s of SUBJECTS)
      for (const { lesson } of allLessons(s))
        for (const q of lesson.questions) {
          const list = bareIndex.get(q.id) ?? [];
          list.push({ q, subjectId: s.id, lessonId: lesson.id, key: questionKey(s.id, lesson.id, q.id) });
          bareIndex.set(q.id, list);
        }
  }
  const all = bareIndex.get(ref) ?? [];
  const inSubject = subjectHint ? all.filter((m) => m.subjectId === subjectHint) : [];
  const matches = inSubject.length ? inSubject : all;
  if (matches.length === 0) return null;
  if (matches.length > 1)
    console.warn(`[questions] bare id "${ref}" matches ${matches.length} questions; using ${matches[0].key}. Store full keys.`);
  return matches[0];
}

/** All skills in a subject with the lessons that teach them. */
export function subjectSkills(subject: Subject): string[] {
  const skills = new Set<string>();
  for (const { lesson } of allLessons(subject)) for (const q of lesson.questions) skills.add(q.skill);
  return [...skills];
}

export interface Misconception {
  skill: string;
  misconception: string;
  /** The lesson this came from, for a "learn more" link. */
  lessonId: string;
  lessonTitle: string;
  unitTitle: string;
}

/**
 * Common misconceptions for a subject, drawn from every question's `misconception`.
 * Optionally restrict to a grade band (untagged units always included) and de-duplicate
 * near-identical entries so the library reads cleanly.
 */
export function misconceptionsFor(subject: Subject, band?: GradeBand | null): Misconception[] {
  const out: Misconception[] = [];
  const seen = new Set<string>();
  for (const unit of subject.units) {
    if (band && unit.band && unit.band !== band) continue;
    for (const lesson of unit.lessons) {
      for (const q of lesson.questions) {
        if (!q.misconception) continue;
        const key = q.misconception.trim().toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({
          skill: q.skill,
          misconception: q.misconception,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          unitTitle: unit.title,
        });
      }
    }
  }
  return out;
}
