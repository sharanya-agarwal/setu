import { resolveQuestionRef, type QuestionRef } from "@/content";
import type { Question } from "./types";

/**
 * Server-side question lookup + marking for assigned papers (it also served the
 * now-retired live classroom). Kept dependency-free (no React/store) so API routes can use it.
 */

/**
 * Look a question up by a stored reference: the full questionKey "subject/lesson/question"
 * (what sheets store now), or a bare id from an older sheet. Bare ids
 * are ambiguous for AI-generated lessons (they all restart at q1), so pass the sheet's
 * subject as `subjectHint` where there is one. See resolveQuestionRef.
 */
export function findQuestionById(ref: string, subjectHint?: string): QuestionRef | null {
  return resolveQuestionRef(ref, subjectHint);
}

/** The lesson a question belongs to — needed so mistakes land in the right place. */
export function lessonForQuestion(ref: string, subjectHint?: string): Pick<QuestionRef, "lessonId" | "subjectId"> | null {
  const found = resolveQuestionRef(ref, subjectHint);
  return found ? { lessonId: found.lessonId, subjectId: found.subjectId } : null;
}

/** Mirrors the client's checkAnswer so a paper marks the same way practice does. */
export function isCorrect(q: Question, given: string): boolean {
  const norm = (t: string) => t.trim().toLowerCase().replace(/\s+/g, " ");
  if (q.type === "numeric") {
    const g = parseFloat(given.replace(/[, ]/g, ""));
    const a = parseFloat(String(q.answer).replace(/[, ]/g, ""));
    if (Number.isNaN(g) || Number.isNaN(a)) return norm(given) === norm(String(q.answer));
    return Math.abs(g - a) < 0.001;
  }
  const g = norm(given);
  if (g === norm(String(q.answer))) return true;
  return (q.acceptable ?? []).some((alt) => norm(alt) === g);
}

/** A question with the answer stripped — what a student sees before submitting. */
export function questionForStudent(q: Question) {
  return {
    id: q.id,
    type: q.type,
    prompt: q.prompt,
    choices: q.choices,
    skill: q.skill,
    difficulty: q.difficulty,
  };
}

/** The full question with answer + explanation — returned only after submitting. */
export function questionWithAnswer(q: Question) {
  return {
    id: q.id,
    type: q.type,
    prompt: q.prompt,
    choices: q.choices,
    skill: q.skill,
    difficulty: q.difficulty,
    answer: q.answer,
    explanation: q.explanation,
    misconception: q.misconception,
  };
}
