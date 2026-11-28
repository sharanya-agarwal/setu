import type { Lesson, ProfileState, Subject, UnitPref } from "./types";
import { learningLanguage, studentBand, studentBoard, unitInBand, unitInBoard, unitInLanguage } from "./band";

/**
 * Per-student unit personalisation — the student's own running order plus any units
 * they added because their school teaches something Setu doesn't ship.
 *
 * This lived inline in the subject page; it's shared now that the journey page has a
 * management tab that edits the same preferences. Everything here is pure so both
 * callers derive identical lists from the same state.
 */

/** A unit as shown to a student — a real content unit or one they added themselves. */
export interface DisplayUnit {
  id: string;
  title: string;
  description: string;
  color: string;
  lessons: Lesson[];
  custom: boolean;
}

const CUSTOM_COLOR = "#64748b";
const CUSTOM_BLURB = "A unit you added for your school's syllabus.";

/**
 * Content units for this subject at the student's grade band, in the language they
 * are learning. Untagged legacy units always show.
 *
 * The language filter applies even when showAllGrades is on: "show all grades" means
 * every year of THIS language, not every language at once.
 */
export function unitsForBand(subject: Subject, state: ProfileState, showAllGrades = false) {
  const band = studentBand(state);
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  // Board applies under showAllGrades too: it widens the years, never the boards.
  return subject.units.filter(
    (u) => unitInLanguage(u, lang) && unitInBoard(u, board) && (showAllGrades || unitInBand(u.band, band))
  );
}

/**
 * The student's units in their chosen order: real units for their band, then the ones
 * they added. Units added to the content after they set an order still appear (at the
 * end) rather than silently vanishing.
 */
export function orderedUnits(subject: Subject, state: ProfileState, showAllGrades = false): DisplayUnit[] {
  const prefs: UnitPref = state.unitPrefs?.[subject.id] ?? {};
  const custom = prefs.added ?? [];
  const pool: DisplayUnit[] = [
    ...unitsForBand(subject, state, showAllGrades).map((u) => ({
      id: u.id,
      title: u.title,
      description: u.description,
      color: u.color,
      lessons: u.lessons,
      custom: false,
    })),
    ...custom.map((c) => ({
      id: c.id,
      title: c.title,
      description: c.description ?? CUSTOM_BLURB,
      color: CUSTOM_COLOR,
      lessons: [] as Lesson[],
      custom: true,
    })),
  ];
  const order = prefs.order?.length ? prefs.order : pool.map((u) => u.id);
  return [
    ...order.map((id) => pool.find((u) => u.id === id)).filter((u): u is DisplayUnit => !!u),
    ...pool.filter((u) => !order.includes(u.id)),
  ];
}

/** Merge a partial preference change for one subject into the profile state. */
export function withUnitPrefs(state: ProfileState, subjectId: string, next: Partial<UnitPref>): ProfileState {
  const prefs = state.unitPrefs?.[subjectId] ?? {};
  return { ...state, unitPrefs: { ...state.unitPrefs, [subjectId]: { ...prefs, ...next } } };
}

/** Swap a unit one place up (-1) or down (+1). Returns the new order, or null at the ends. */
export function reorder(units: DisplayUnit[], id: string, dir: -1 | 1): string[] | null {
  const ids = units.map((u) => u.id);
  const i = ids.indexOf(id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= ids.length) return null;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  return ids;
}

export function newCustomUnitId(): string {
  return "cu-" + Math.random().toString(36).slice(2, 9);
}
