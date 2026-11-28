import type { Lesson, ProfileState, Subject, Unit } from "./types";
import { orderedUnits } from "./unit-prefs";

/**
 * The student's learning sequence for one subject: which units are open and where
 * "carry on" points. Every unit is open (a class may be taught in any order, and
 * children in one room are at different levels), so the sequence only decides the
 * order, in the student's own unit order (unitPrefs) or the content order.
 */

export interface SequencedUnit {
  unit: Unit;
  /** 0-based position among the student's real units, in their order. */
  index: number;
  planLocked: boolean;
  gateLocked: boolean;
  locked: boolean;
  blockedBy: Unit | null;
}

/** The student's real units for this subject, in their order. */
export function unitSequence(subject: Subject, state: ProfileState): SequencedUnit[] {
  return orderedUnits(subject, state)
    .filter((d) => !d.custom)
    .map((d) => subject.units.find((u) => u.id === d.id))
    .filter((u): u is Unit => !!u)
    .map((unit, index) => ({ unit, index, planLocked: false, gateLocked: false, locked: false, blockedBy: null }));
}

/** Lock state for one unit: always open. */
export function unitGate(
  _subject: Subject,
  _state: ProfileState,
  _unitId: string,
  _sequence?: SequencedUnit[],
): Omit<SequencedUnit, "unit" | "index"> {
  return { planLocked: false, gateLocked: false, locked: false, blockedBy: null };
}

export interface NextStep {
  unit: Unit;
  lesson: Lesson;
  /** The lesson has been opened before (a progress record exists). */
  started: boolean;
}

/** Where this student carries on in this subject: the first unfinished lesson in their order. */
export function nextLessonInSequence(
  subject: Subject,
  state: ProfileState,
  sequence: SequencedUnit[] = unitSequence(subject, state),
): NextStep | null {
  for (const s of sequence) {
    const lesson = s.unit.lessons.find((l) => !state.lessonProgress?.[l.id]?.completed);
    if (lesson) return { unit: s.unit, lesson, started: !!state.lessonProgress?.[lesson.id] };
  }
  return null;
}
