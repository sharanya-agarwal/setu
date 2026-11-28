import type { CurriculumId } from "./types";

/**
 * The programmes a student can pick, each with its own grade/year names. Every
 * option maps to an internal `board` that drives grading, assessment criteria and
 * paper naming (see curriculum.ts).
 *
 * Setu offers four boards: IB, Cambridge, CBSE and ICSE/ISC. Being listed here
 * is not a claim that Setu teaches the programme: which ones have a course lives
 * in board-readiness.ts, and every picker reads it from there.
 */
export interface CurriculumOption {
  /** Programme id, e.g. "ib-myp". Stored on the profile. */
  id: string;
  label: string;
  /** Group heading for the picker: the board. */
  group: string;
  /** Internal board used for grading/criteria. */
  board: CurriculumId;
  /** Grade/year names for this programme, in order. */
  grades: string[];
}

const range = (from: number, to: number, fmt: (n: number) => string) =>
  Array.from({ length: to - from + 1 }, (_, i) => fmt(from + i));

/** The programmes offered in every picker: the four boards, nothing else. */
export const CURRICULUM_OPTIONS: CurriculumOption[] = [
  // ---------- International Baccalaureate ----------
  { id: "ib-pyp", label: "IB PYP (Primary)", group: "International Baccalaureate", board: "ib", grades: range(1, 5, (g) => `Grade ${g} (PYP)`) },
  {
    id: "ib-myp",
    label: "IB MYP (Middle Years)",
    group: "International Baccalaureate",
    board: "ib",
    grades: ["MYP 1 (Grade 6)", "MYP 2 (Grade 7)", "MYP 3 (Grade 8)", "MYP 4 (Grade 9)", "MYP 5 (Grade 10)"],
  },
  { id: "ib-dp", label: "IB Diploma (DP)", group: "International Baccalaureate", board: "ib", grades: ["DP Year 1 (Grade 11)", "DP Year 2 (Grade 12)"] },

  // ---------- Cambridge International ----------
  { id: "cambridge-primary", label: "Cambridge Primary", group: "Cambridge International", board: "igcse", grades: range(1, 6, (s) => `Stage ${s} (Grade ${s})`) },
  { id: "cambridge-lower", label: "Cambridge Lower Secondary", group: "Cambridge International", board: "igcse", grades: ["Stage 7 (Grade 7)", "Stage 8 (Grade 8)", "Stage 9 (Grade 9)"] },
  { id: "igcse", label: "Cambridge IGCSE", group: "Cambridge International", board: "igcse", grades: ["IGCSE Year 1 (Grade 9)", "IGCSE Year 2 (Grade 10)"] },
  { id: "cambridge-alevel", label: "Cambridge AS & A Level", group: "Cambridge International", board: "igcse", grades: ["AS Level (Grade 11)", "A Level (Grade 12)"] },

  // ---------- CBSE ----------
  { id: "cbse", label: "CBSE", group: "CBSE", board: "cbse", grades: range(1, 12, (g) => `Class ${g}`) },

  // ---------- CISCE ----------
  {
    id: "icse",
    label: "ICSE / ISC",
    group: "CISCE (ICSE / ISC)",
    board: "icse",
    grades: [...range(1, 10, (g) => `Class ${g} (ICSE)`), "Class 11 (ISC)", "Class 12 (ISC)"],
  },
];

/**
 * Programmes Setu used to list and no longer offers. Students who picked one
 * keep it on their profile, so its label and grade names must still resolve:
 * their grade label is how the app knows which year they are in. Nothing new is
 * ever created with these; such students are on General practice and are asked,
 * gently, to pick one of the four boards (board-readiness.ts).
 */
export const LEGACY_PROGRAMMES: CurriculumOption[] = [
  { id: "uk-primary", label: "UK National Curriculum (Primary)", group: "Legacy", board: "british", grades: range(1, 6, (y) => `Year ${y}`) },
  { id: "uk-ks3", label: "UK Key Stage 3", group: "Legacy", board: "british", grades: ["Year 7", "Year 8", "Year 9"] },
  { id: "gcse", label: "GCSE", group: "Legacy", board: "british", grades: ["Year 10 (GCSE)", "Year 11 (GCSE)"] },
  { id: "uk-alevel", label: "A Level (Sixth Form)", group: "Legacy", board: "british", grades: ["Year 12 (AS)", "Year 13 (A2)"] },
  { id: "american", label: "American (Common Core / AP)", group: "Legacy", board: "american", grades: range(1, 12, (g) => `Grade ${g}`) },
  { id: "australian", label: "Australian Curriculum", group: "Legacy", board: "other", grades: range(1, 12, (y) => `Year ${y}`) },
  {
    id: "singapore",
    label: "Singapore (MOE)",
    group: "Legacy",
    board: "other",
    grades: [...range(1, 6, (p) => `Primary ${p}`), ...range(1, 5, (s) => `Secondary ${s}`), "JC 1", "JC 2"],
  },
  { id: "other", label: "Other / homeschool", group: "Legacy", board: "other", grades: range(1, 12, (g) => `Grade ${g}`) },
];

/** Ordered group headings (one per board), for rendering the picker. */
export const CURRICULUM_GROUPS: string[] = [...new Set(CURRICULUM_OPTIONS.map((o) => o.group))];

/** The boards a programme can map to today. american/british/other are legacy only. */
export const OFFERED_BOARDS: CurriculumId[] = ["ib", "igcse", "cbse", "icse"];

/** Is this one of the programmes in the pickers (not a legacy one, not unset)? */
export function isOfferedProgramme(id: string | undefined | null): boolean {
  return !!id && CURRICULUM_OPTIONS.some((o) => o.id === id);
}

/** An offered OR legacy programme, so a stored legacy id still resolves its label and grades. */
export function curriculumOption(id: string | undefined | null): CurriculumOption | undefined {
  return CURRICULUM_OPTIONS.find((o) => o.id === id) ?? LEGACY_PROGRAMMES.find((o) => o.id === id);
}

/**
 * The student's own programme by its picker name ("IB PYP (Primary)", "CBSE"), for an
 * AI prompt. Null when none is on file, or for the legacy "Other / homeschool", which
 * names no curriculum. A prompt that used the board's broad name instead told the AI
 * an IB PYP child was on "International Baccalaureate (MYP)".
 */
export function programmeLabel(id: string | undefined | null): string | null {
  const o = curriculumOption(id);
  return o && o.id !== "other" ? o.label : null;
}

/** Grade/year names for a programme (empty if unknown). */
export function gradesForProgramme(id: string | undefined | null): string[] {
  return curriculumOption(id)?.grades ?? [];
}

/** Internal grading board for a programme (falls back to "other"). */
export function boardForProgramme(id: string | undefined | null): CurriculumId {
  return curriculumOption(id)?.board ?? "other";
}

/** Extract a numeric grade (1–12) from any grade/year label, for age-adaptivity & bands. */
export function gradeNumberFrom(gradeLabel: string | undefined): number | null {
  if (!gradeLabel) return null;
  const m = gradeLabel.match(/grade\s*(\d+)/i) || gradeLabel.match(/class\s*(\d+)/i) || gradeLabel.match(/year\s*(\d+)/i);
  if (m) return Math.min(12, Math.max(1, parseInt(m[1], 10)));
  // Singapore "Primary N" / "Secondary N", JC → approx. (legacy profiles)
  const p = gradeLabel.match(/primary\s*(\d+)/i);
  if (p) return parseInt(p[1], 10);
  const s = gradeLabel.match(/secondary\s*(\d+)/i);
  if (s) return 6 + parseInt(s[1], 10);
  if (/JC\s*1/i.test(gradeLabel)) return 11;
  if (/JC\s*2/i.test(gradeLabel)) return 12;
  if (/DP Year 1|AS/i.test(gradeLabel)) return 11;
  if (/DP Year 2|A2|A Level/i.test(gradeLabel)) return 12;
  return null;
}
