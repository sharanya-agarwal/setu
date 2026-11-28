import type { SubjectId } from "./types";

/**
 * Curriculum intelligence layer — the board-accurate scope & sequence.
 *
 * The moat of Setu is not the list of topics (those overlap across boards) but
 * *how each board sequences and frames them by grade*. This module encodes the
 * Grades 1–12 spine and the per-board, per-grade-band topic maps, transcribed
 * from the Curriculum Intelligence Database research (Tier-1 sources: ibo.org,
 * cbseacademic.nic.in / ncert.nic.in, cisce.org, cambridgeinternational.org).
 *
 * The four boards Setu offers: IB, Cambridge, CBSE, ICSE/ISC. These topic maps are
 * roadmap data for building their courses, never shown as available courses; what
 * each board teaches per grade, and what Setu has, is board-catalogue.ts.
 */

export type Board = "ib" | "igcse" | "cbse" | "icse";

// The board picker that lived here (SYLLABUS_BOARDS) is gone: /syllabus picks a
// programme from CURRICULUM_OPTIONS (curricula.ts) with its status from
// board-readiness.ts, so there is one list of boards, not two. `Board` stays as
// the key of the topic maps below.

/** The five developmental grade bands used across the topic maps. */
export type BandId = "g1-2" | "g3-5" | "g6-8" | "g9-10" | "g11-12";

export const BANDS: { id: BandId; label: string; grades: [number, number]; ages: string }[] = [
  { id: "g1-2", label: "Grades 1–2", grades: [1, 2], ages: "ages 6–8" },
  { id: "g3-5", label: "Grades 3–5", grades: [3, 5], ages: "ages 8–11" },
  { id: "g6-8", label: "Grades 6–8", grades: [6, 8], ages: "ages 11–14" },
  { id: "g9-10", label: "Grades 9–10", grades: [9, 10], ages: "ages 14–16" },
  { id: "g11-12", label: "Grades 11–12", grades: [11, 12], ages: "ages 16–18" },
];

/** The stage each board calls this grade band (research §2.1 stage-to-grade spine). */
export const STAGE_SPINE: Record<BandId, Record<Board, string>> = {
  "g1-2": { cbse: "Foundational Stage", icse: "Primary", ib: "PYP", igcse: "Cambridge Primary" },
  "g3-5": { cbse: "Preparatory Stage", icse: "Primary / Middle", ib: "PYP", igcse: "Cambridge Primary" },
  "g6-8": { cbse: "Middle Stage", icse: "Middle", ib: "MYP (Years 1–3)", igcse: "Cambridge Lower Secondary" },
  "g9-10": { cbse: "Secondary (Phase 1)", icse: "ICSE (Class 9–10)", ib: "MYP (Years 4–5)", igcse: "Cambridge IGCSE / O Level" },
  "g11-12": { cbse: "Secondary (Phase 2)", icse: "ISC (Class 11–12)", ib: "Diploma Programme", igcse: "Cambridge AS / A Level" },
};

export function bandForGrade(grade: number): BandId {
  if (grade <= 2) return "g1-2";
  if (grade <= 5) return "g3-5";
  if (grade <= 8) return "g6-8";
  if (grade <= 10) return "g9-10";
  return "g11-12";
}

export function bandMeta(id: BandId) {
  return BANDS.find((b) => b.id === id)!;
}

/** How each board assesses — the deepest fault line (research §2.2). */
export const BOARD_ASSESSMENT: Record<Board, { model: string; scale: string; note: string }> = {
  ib: {
    model: "Criterion-related (best-fit)",
    scale: "1–7 (four criteria A–D, each /8)",
    note: "Judged against subject-specific criteria, not averaged. MYP adds the Personal Project; DP adds TOK, the Extended Essay and CAS.",
  },
  igcse: {
    model: "Standards / grade-boundary",
    scale: "A*–G (9–1 in some regions)",
    note: "Many subjects tiered Core (C–G) vs Extended (A*–C); grade boundaries set per session for comparable outcomes.",
  },
  cbse: {
    model: "Competency-based, marks-driven",
    scale: "9-point A1–E (relative)",
    note: "Usually 80 theory + 20 internal. From 2026 the Class 10 board runs twice a year; ~50% competency-based questions.",
  },
  icse: {
    model: "Absolute marks → grades",
    scale: "9-point (1 highest)",
    note: "Strong English and practical/project weighting. ~80 external + 20 internal; percentage via 'Best of 5'.",
  },
};

/** A subject's scope & sequence: board → grade band → ordered topic list. */
export interface SubjectSyllabus {
  subject: SubjectId;
  name: string;
  icon: string;
  /** board → band → topics taught in that band. Missing bands = not yet mapped. */
  map: Partial<Record<Board, Partial<Record<BandId, string[]>>>>;
}

/** Topics for one subject, board and band (empty array if unmapped). */
export function topicsFor(s: SubjectSyllabus, board: Board, band: BandId): string[] {
  return s.map[board]?.[band] ?? [];
}
