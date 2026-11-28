import type { CurriculumId, GradeBand, LanguageId, ProfileState, Unit } from "@/lib/types";
import { bandForGrade } from "@/lib/syllabus";
import { gradeNumberFrom } from "@/lib/curricula";

/**
 * The grade band a student belongs to, derived from their saved grade (falling back
 * to their age, then a middle-school default). Single source of truth so every
 * surface — subjects, lessons, exams, library — filters content the same way.
 */
export function studentBand(state: Pick<ProfileState, "grade" | "personalization">): GradeBand {
  const gradeNum = gradeNumberFrom(state.grade) ?? (state.personalization?.age ? state.personalization.age - 5 : 8);
  return bandForGrade(Math.min(12, Math.max(1, gradeNum)));
}

/** Does this unit's band match the student's? Untagged (legacy) units always match. */
export function unitInBand(unitBand: GradeBand | undefined, band: GradeBand): boolean {
  return !unitBand || unitBand === band;
}

/** The language the student is learning. Spanish is the default, as it was the only one. */
export function learningLanguage(state: Pick<ProfileState, "personalization"> | undefined): LanguageId {
  return state?.personalization?.language ?? "spanish";
}

/**
 * Does this unit teach the language the student picked?
 *
 * Units with no `language` are not language-specific and always match, which is
 * every unit in every other subject.
 */
export function unitInLanguage(unit: Pick<Unit, "language">, lang: LanguageId): boolean {
  return !unit.language || unit.language === lang;
}

/** The student's board, or undefined when they haven't picked one. */
export function studentBoard(state: Pick<ProfileState, "personalization"> | undefined): CurriculumId | undefined {
  return state?.personalization?.curriculum;
}

/**
 * Is this unit written for the student's board?
 *
 * Only a SINGLE-board tag is a restriction. That is the board-specific case (for
 * example an ICSE-only Java unit), and it matches where the model is heading (one
 * `board` per unit).
 *
 * The other tagged units are shared senior content whose multi-board lists were written
 * as "suits these boards" notes: every one leaves out American, British and General,
 * and several leave out CBSE. Enforcing those would hide Calculus from A-Level students
 * and Sports Science from CBSE ones, so they stay visible to everyone until the tags are
 * cleaned up. A student with no board set sees no single-board unit, since we can't
 * tell whether it's theirs.
 */
export function unitInBoard(unit: Pick<Unit, "boards">, board: CurriculumId | undefined): boolean {
  if (!unit.boards || unit.boards.length !== 1) return true;
  return board === unit.boards[0];
}

/**
 * Band, language AND board in one call — what every list of units actually wants.
 * `board` is required (pass `studentBoard(state)`) so a new caller can't silently
 * forget it and leak another board's unit.
 */
export function unitVisible(
  unit: Pick<Unit, "band" | "language" | "boards">,
  band: GradeBand,
  lang: LanguageId,
  board: CurriculumId | undefined
): boolean {
  return unitInBand(unit.band, band) && unitInLanguage(unit, lang) && unitInBoard(unit, board);
}
