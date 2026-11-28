import type { ReadingAttempt } from "./types";

/**
 * The teacher-only "might help to try" note. PROTOTYPE: not validated, not a screening,
 * and never shown to the child.
 *
 * It looks at one plain fact per practice answer: was read-aloud used on that question
 * (ProfileState.readingAttempts). If a child gets clearly more right when the question
 * was read aloud, their teacher sees a short, kind tip about keeping read-aloud on. It
 * names no condition, gives the child no score and makes no judgement about the child.
 *
 * A note is made only when ALL of these hold:
 *  1. a parent has switched the "readingNote" feature on (checked by the caller, on the
 *     server, with featureOn);
 *  2. at least MIN_EACH answers with read-aloud AND MIN_EACH without, counted only on
 *     skills the class has practised (at least MIN_CLASSMATES other children in the
 *     class have answered that skill), so one odd lesson does not count;
 *  3. the share right with read-aloud is at least GAP_THRESHOLD higher than without.
 *
 * The numbers below are GUESSES chosen for the prototype, not research values. They are
 * named constants so they can be changed and tested.
 */

/** Guess: fewer answers than this on either side is too little to say anything. */
export const MIN_EACH = 6;
/** Guess: how much higher (as a share, 0..1) the read-aloud accuracy must be. */
export const GAP_THRESHOLD = 0.25;
/** Guess: a skill counts as "practised by the class" once this many classmates answered it. */
export const MIN_CLASSMATES = 2;

export interface GentleNote {
  studentId: string;
  withReadAloud: { right: number; total: number };
  withoutReadAloud: { right: number; total: number };
  /** Skills the counted answers came from (for the teacher; never shown to the child). */
  skills: string[];
}

export type GentleReason = "ok" | "no-consent" | "too-few" | "no-gap";

/** Skills that at least MIN_CLASSMATES children (other than `exceptId`) have answered. */
export function classSkills(skillStatsByChild: Record<string, Record<string, { attempts: number }> | undefined>, exceptId: string): Set<string> {
  const count = new Map<string, number>();
  for (const [childId, stats] of Object.entries(skillStatsByChild)) {
    if (childId === exceptId || !stats) continue;
    for (const [skill, s] of Object.entries(stats)) if (s && s.attempts > 0) count.set(skill, (count.get(skill) ?? 0) + 1);
  }
  return new Set([...count].filter(([, n]) => n >= MIN_CLASSMATES).map(([k]) => k));
}

/** Pure: the note for one child, or the reason there is none. */
export function gentleNoteFor(
  studentId: string,
  attempts: ReadingAttempt[] | undefined,
  practised: Set<string>,
  consentOn: boolean
): { note: GentleNote | null; reason: GentleReason } {
  if (!consentOn) return { note: null, reason: "no-consent" };
  const on = { right: 0, total: 0 };
  const off = { right: 0, total: 0 };
  const skills = new Set<string>();
  for (const a of attempts ?? []) {
    if (!a || typeof a.skill !== "string" || !practised.has(a.skill)) continue;
    const side = a.readAloud ? on : off;
    side.total += 1;
    if (a.correct) side.right += 1;
    skills.add(a.skill);
  }
  if (on.total < MIN_EACH || off.total < MIN_EACH) return { note: null, reason: "too-few" };
  const gap = on.right / on.total - off.right / off.total;
  if (gap < GAP_THRESHOLD) return { note: null, reason: "no-gap" };
  return { note: { studentId, withReadAloud: on, withoutReadAloud: off, skills: [...skills].sort() }, reason: "ok" };
}
