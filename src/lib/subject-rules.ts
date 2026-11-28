import type { CurriculumId, Personalization, SubjectId } from "@/lib/types";
import { gradeNumberFrom } from "@/lib/curricula";

/**
 * Which of the content subjects a board shows at a grade, and under what name.
 * (The eight below plus the three commerce subjects, which follow their own rule.)
 *
 * This lives apart from subject-view.ts for one reason: subject-view imports
 * SUBJECTS from @/content, which drags the whole lesson library (several MB) into
 * any bundle that touches it. The landing page needs to tell a visitor "CBSE,
 * Class 9 shows you seven subjects" without shipping the library to find out, so
 * the rule itself is kept content-free here and subject-view imports it. One
 * table, two consumers — never a copy that drifts.
 *
 * The eight library subjects are shaped like the IB MYP subject groups, so their
 * stored names ("Individuals & Societies", "Design", "Language Acquisition",
 * "Physical and Health Education") are IB terms. Every surface that shows a
 * subject's name goes through subjectName() so a student only ever sees those
 * terms on IB. A raw `subject.name` anywhere in the UI is a bug.
 */

export const SUBJECT_IDS: SubjectId[] = [
  "math",
  "science",
  "english",
  "societies",
  "language",
  "arts",
  "phe",
  "design",
  "accountancy",
  "business",
  "economics",
];

/** The commerce subjects. Unlike the other eight they are not shaped like an IB MYP group:
 *  each shows only on a board and grade that teaches it as a subject (commerceStage). */
export const COMMERCE_IDS: readonly SubjectId[] = ["accountancy", "business", "economics"];

/** The library's own names (the IB names). Mirrors `name` in src/content, kept here so this stays content-free. */
const LIBRARY_NAMES: Record<SubjectId, string> = {
  math: "Mathematics",
  science: "Science",
  english: "English",
  societies: "Individuals & Societies",
  language: "Language Acquisition",
  arts: "Arts",
  phe: "Physical & Health Education",
  design: "Design",
  accountancy: "Accountancy",
  business: "Business Studies",
  economics: "Economics",
};

/**
 * What the board+grade alone cannot say. Optional everywhere: without it the
 * rules read as before, and an elective (below) stays hidden.
 */
export interface SubjectContext {
  /** Programme id (curricula.ts). Cambridge Lower Secondary Stage 9 and IGCSE Year 1
   *  are both Grade 9, and only IGCSE has commerce subjects. */
  programme?: string | null;
  /** The board subjects the student ticked (Personalization.boardSubjects, catalogue
   *  keys from board-catalogue.ts). A subject that is an ELECTIVE at this stage shows
   *  only when it is here. */
  picks?: readonly string[] | null;
}

/** The SubjectContext a student's profile carries. */
export function contextOf(p: Personalization | null | undefined): SubjectContext {
  return { programme: p?.programme ?? null, picks: p?.boardSubjects ?? null };
}

/**
 * Where a board teaches commerce subjects, as checked against the official
 * syllabuses (data/specs/accountancy.json, business.json, economics.json):
 *   cbse-secondary  CBSE Classes 9-10: optional Elements of Business (154) and
 *                   Elements of Book-Keeping and Accountancy (254). Economics is a
 *                   strand of Social Science there, not a subject.
 *   cbse-senior     CBSE Classes 11-12: Accountancy 055, Business Studies 054, Economics 030
 *   icse            ICSE Classes 9-10: Group II Commercial Studies / Economics, Group III
 *                   Commercial Applications / Economic Applications. No separate accounting.
 *   isc             ISC Classes 11-12: Accountancy 858, Business Studies 857, Economics 856
 *   igcse           Cambridge IGCSE: Accounting 0452, Business 0264 (was 0450), Economics 0455
 *   alevel          Cambridge AS & A Level: Accounting 9706, Business 9609, Economics 9708
 *   dp              IB Diploma: Business Management and Economics. No accounting subject.
 * Nowhere else: not IB PYP/MYP (economics sits inside Individuals & Societies), not
 * Cambridge Primary or Lower Secondary, not primary or middle grades, and not legacy
 * General-practice boards.
 */
type CommerceStage = "cbse-secondary" | "cbse-senior" | "icse" | "isc" | "igcse" | "alevel" | "dp";

function commerceStage(board: CurriculumId | null | undefined, grade: number, programme?: string | null): CommerceStage | null {
  switch (board) {
    case "cbse":
      return grade >= 11 ? "cbse-senior" : grade >= 9 ? "cbse-secondary" : null;
    case "icse":
      return grade >= 11 ? "isc" : grade >= 9 ? "icse" : null;
    case "igcse":
      if (grade >= 11) return "alevel";
      // Grade 9 is also Cambridge Lower Secondary Stage 9; without a programme on
      // file, Grades 9-10 read as IGCSE, the programme most Cambridge students in
      // those grades are on.
      return grade >= 9 && programme !== "cambridge-lower" && programme !== "cambridge-primary" ? "igcse" : null;
    case "ib":
      return grade >= 11 ? "dp" : null;
    default:
      return null;
  }
}

/** The rename/hide answer for a commerce subject (see subjectOverride). */
function commerceOverride(id: SubjectId, stage: CommerceStage | null, picks: readonly string[]): string | null | undefined {
  if (!stage) return null;
  const picked = (key: string) => picks.includes(key);
  switch (id) {
    case "accountancy":
      if (stage === "cbse-senior" || stage === "isc") return undefined; // "Accountancy"
      if (stage === "igcse" || stage === "alevel") return "Accounting";
      // CBSE 9-10's optional subject 254; only when they take it.
      if (stage === "cbse-secondary") return picked("book-keeping-accountancy") ? "Book-Keeping & Accountancy" : null;
      return null; // ICSE 9-10 (inside Commercial Studies) and IB DP (inside Business Management)
    case "business":
      if (stage === "cbse-senior" || stage === "isc") return undefined; // "Business Studies"
      if (stage === "igcse" || stage === "alevel") return "Business";
      if (stage === "dp") return "Business Management";
      if (stage === "cbse-secondary") return picked("elements-of-business") ? "Elements of Business" : null;
      // ICSE: one or the other (CISCE does not allow both), named for the one they take.
      if (picked("commercial-studies")) return "Commercial Studies";
      if (picked("commercial-applications")) return "Commercial Applications";
      return null;
    case "economics":
      if (stage === "cbse-secondary") return null; // part of Social Science
      if (stage === "icse") {
        if (picked("economics")) return undefined;
        if (picked("economic-applications")) return "Economic Applications";
        return null;
      }
      return undefined; // "Economics" everywhere else it shows
    default:
      return null;
  }
}

/** The board a student's personalization maps to. No board is the legacy/General-practice naming, never IB. */
export function boardOf(p: Personalization | null | undefined): CurriculumId {
  return (p?.curriculum as CurriculumId) ?? "other";
}

/** Numeric grade (1–12) for a student, from their grade label or age. */
export function gradeOf(p: Personalization | null | undefined, gradeLabel?: string | null): number {
  const n = gradeNumberFrom(gradeLabel ?? undefined) ?? (p?.age ? p.age - 5 : 8);
  return Math.min(12, Math.max(1, n));
}

/**
 * The tap-to-colour Art studio (/studio: flower, fish, house) is a Grades 1-2
 * activity. Everyone else gets artwork feedback on their own drawing on the Arts
 * subject page instead. (The /studio page also lets admins in, to check it.)
 */
export function artStudioAllowed(p: Personalization | null | undefined, gradeLabel?: string | null): boolean {
  return gradeOf(p, gradeLabel) <= 2;
}

/**
 * A string to rename, `null` to hide, or `undefined` to keep the library's (IB) name.
 *
 * Only the four offered boards get board-specific names. american, british,
 * other and no board at all are legacy profiles on General practice: they get
 * plain, board-neutral names.
 *
 * `ctx` matters only for the commerce subjects: which Cambridge programme a Grade 9
 * student is on, and which electives they ticked. Without it an elective is hidden.
 */
export function subjectOverride(
  board: CurriculumId | null | undefined,
  id: SubjectId,
  grade: number,
  ctx?: SubjectContext
): string | null | undefined {
  const primary = grade <= 5;
  if (COMMERCE_IDS.includes(id)) return commerceOverride(id, commerceStage(board, grade, ctx?.programme), ctx?.picks ?? []);
  switch (id) {
    case "science":
      // ICSE (from Class 6) and Cambridge (from Lower Secondary, Grade 7) teach
      // Physics, Chemistry and Biology as separate subjects; the library's one
      // Science covers all three, so it is named for them there, the way ICSE's
      // History, Civics & Geography is. CBSE really does have one Science (6-10).
      if ((board === "icse" && grade >= 6) || (board === "igcse" && grade >= 7)) return "Physics, Chemistry & Biology";
      // EVS is what the Indian boards call primary science. IB PYP and Cambridge
      // Primary both call it Science.
      if (!primary || board === "ib" || board === "igcse") return undefined;
      return board === "cbse" || board === "icse" ? "Environmental Studies (EVS)" : "Environmental Studies";
    case "societies":
      // "Individuals & Societies" is an IB MYP/DP subject group and exists nowhere
      // else. PYP calls the same area social studies.
      if (board === "ib") return primary ? "Social Studies" : undefined;
      if (board === "cbse") return primary ? null : "Social Science"; // primary: folded into EVS
      if (board === "icse") return primary ? null : "History, Civics & Geography"; // primary: folded into EVS
      // Cambridge has no "Humanities" subject: History and Geography are separate.
      if (board === "igcse") return "History & Geography";
      return "Social Studies";
    case "language":
      return board === "ib" ? undefined : "Second Language"; // keep "Language Acquisition" on IB only
    case "phe":
      return board === "ib" ? undefined : "Physical Education";
    case "design":
      // Design is an IB MYP subject group (MYP 1-5, Grades 6-10) and no other board has it.
      return board === "ib" && grade >= 6 && grade <= 10 ? undefined : null;
    default:
      return undefined; // math, english, arts: unchanged
  }
}

/**
 * The name to show for a library subject, for this board and grade. Use it for
 * EVERY subject name the UI renders, including records of something the board
 * now hides (an old exam in a subject a student's board doesn't have still needs
 * a name, and it must not be an IB term off IB).
 *
 * Accepts any string id so callers holding a stored subject id don't have to
 * cast; an unknown id falls back to `fallback` or the id itself.
 */
export function subjectName(
  board: CurriculumId | null | undefined,
  id: string,
  grade: number,
  fallback?: string,
  ctx?: SubjectContext
): string {
  if (!(SUBJECT_IDS as string[]).includes(id)) return fallback ?? id;
  const sid = id as SubjectId;
  const o = subjectOverride(board, sid, grade, ctx);
  if (typeof o === "string") return o;
  if (o === undefined) return LIBRARY_NAMES[sid];
  // Hidden at this board and grade. Name it as the board would at secondary
  // level (senior level for commerce, where every board that has it teaches it),
  // or neutrally where the board has no such subject at all.
  const secondary = COMMERCE_IDS.includes(sid) ? subjectOverride(board, sid, 11) : subjectOverride(board, sid, 9);
  if (typeof secondary === "string") return secondary;
  if (secondary === undefined) return LIBRARY_NAMES[sid];
  return sid === "design" ? "Design & Technology" : LIBRARY_NAMES[sid];
}

/** subjectName for a student's profile and grade label (state.grade). */
export function subjectNameFor(
  p: Personalization | null | undefined,
  id: string,
  gradeLabel?: string | null,
  fallback?: string
): string {
  return subjectName(boardOf(p), id, gradeOf(p, gradeLabel), fallback, contextOf(p));
}

/**
 * Board-neutral names for a visitor who hasn't picked a board (the landing page).
 * The IB terms only appear in brackets, attributed to IB.
 */
export function neutralSubjectName(id: string, fallback?: string): string {
  switch (id) {
    case "societies":
      return "Social studies (Individuals & Societies on IB)";
    case "language":
      return "Second language";
    case "phe":
      return "Physical education";
    case "design":
      return "Design (IB MYP only)";
    case "accountancy":
      return "Accountancy (Accounting on Cambridge)";
    case "business":
      return "Business studies";
    default:
      return (SUBJECT_IDS as string[]).includes(id) ? LIBRARY_NAMES[id as SubjectId] : (fallback ?? id);
  }
}

/** Does this student's board show this library subject at their grade? (Content-free twin of isSubjectVisible.) */
export function isSubjectShown(p: Personalization | null | undefined, id: SubjectId, gradeLabel?: string | null): boolean {
  return subjectOverride(boardOf(p), id, gradeOf(p, gradeLabel), contextOf(p)) !== null;
}

/** How many subjects a board shows at a grade (electives, which need a pick, not counted). */
export function visibleSubjectCount(board: CurriculumId, grade: number): number {
  return SUBJECT_IDS.filter((id) => subjectOverride(board, id, grade) !== null).length;
}
