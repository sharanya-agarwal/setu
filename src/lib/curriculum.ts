import type { CurriculumId, Personalization } from "./types";
import { ibLevelForPct } from "./types";
import { mypCriteria } from "./ib";
import { profileStatus, type ProfileStatus } from "./board-readiness";

/**
 * Curriculum engine. Grading labels, paper naming, assessment criteria and
 * resource links switch by board.
 *
 * What does NOT switch is the content: there is one library, written MYP-first.
 * Only IB MYP has it as a course (in beta, see board-readiness.ts); every other
 * programme's students are on General practice until their own course is ready,
 * and so are students on a programme Setu no longer offers (american, british,
 * other: kept only so stored profiles still resolve). So a
 * board's name goes next to a GRADE (converting a score is honest) but never next
 * to a lesson or a paper as if Setu had written it for that board. Content
 * surfaces use practiceFrameFor(), which drops the board's name and keeps its
 * grade conversion.
 */

export interface AssessmentCriterion {
  code: string;
  name: string;
}

export interface CurriculumResource {
  name: string;
  url: string;
  note: string;
}

export interface CurriculumConfig {
  id: CurriculumId;
  name: string;
  short: string;
  /** e.g. "IB MYP achievement level", "IGCSE grade". */
  gradeLabel: string;
  /** e.g. "1–7", "9–1", "A1–E". */
  gradeScale: string;
  /** Convert a 0–100 score into this board's grade token, e.g. "6/7", "Grade 7", "A1". */
  gradeForPct: (pct: number) => string;
  /** What a timed paper is called here. */
  paperName: string;
  /** Assessment objectives / criteria, when the board uses them. */
  criteriaLabel?: string;
  criteria?: AssessmentCriterion[];
  /** One-line framing shown on curriculum-aware surfaces. */
  tagline: string;
  /** Honest note about content coverage for this board. Written per readiness
   *  status (board-readiness.ts): when a programme's status changes, its board's
   *  note changes in the same commit, and so does landing-plainly.tsx. */
  coverageNote: string;
  /** Set on the General-practice frame (practiceFrame): the board's name is
   *  dropped from content and its criteria hidden; its grade conversion stays. */
  general?: boolean;
  /** Set alongside `general` for a programme Setu no longer offers (american,
   *  british): no course for it is coming, so the copy must not say "yet". */
  legacy?: boolean;
  /** Board-specific external resources. */
  resources: CurriculumResource[];
  /** Official (or reputable free) specimen/sample/past-paper sources. */
  pastPapers?: CurriculumResource[];
}

// ---------- grade mappers ----------

/** 9–1 scale of the British National Curriculum / GCSE (kept for legacy profiles). */
function nineOneForPct(pct: number): number {
  if (pct >= 90) return 9;
  if (pct >= 80) return 8;
  if (pct >= 70) return 7;
  if (pct >= 60) return 6;
  if (pct >= 50) return 5;
  if (pct >= 40) return 4;
  if (pct >= 30) return 3;
  if (pct >= 20) return 2;
  return 1;
}

/**
 * IGCSE letter grade (A*–G, U below G). Candidates in India sit the A*–G
 * version of Cambridge IGCSE, not 9–1, so this is the scale Indian schools
 * report in. Real boundaries move every session; these even steps are an
 * indication of where a percentage would usually land, not a predicted grade.
 */
function igcseLetterForPct(pct: number): string {
  if (pct >= 90) return "A*";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B";
  if (pct >= 60) return "C";
  if (pct >= 50) return "D";
  if (pct >= 40) return "E";
  if (pct >= 30) return "F";
  if (pct >= 20) return "G";
  return "U";
}

/** CBSE/ICSE-style grade band from a percentage. */
function indianGradeForPct(pct: number): string {
  if (pct >= 91) return "A1";
  if (pct >= 81) return "A2";
  if (pct >= 71) return "B1";
  if (pct >= 61) return "B2";
  if (pct >= 51) return "C1";
  if (pct >= 41) return "C2";
  if (pct >= 33) return "D";
  return "E";
}

/** US letter grade. */
function letterForPct(pct: number): string {
  if (pct >= 90) return "A";
  if (pct >= 80) return "B";
  if (pct >= 70) return "C";
  if (pct >= 60) return "D";
  return "F";
}

// ---------- configs ----------

const IB_CRITERIA: AssessmentCriterion[] = [
  { code: "A", name: "Knowing & understanding" },
  { code: "B", name: "Investigating patterns / Inquiring" },
  { code: "C", name: "Communicating" },
  { code: "D", name: "Applying to real-world contexts" },
];

const CONFIGS: Record<CurriculumId, CurriculumConfig> = {
  ib: {
    id: "ib",
    name: "International Baccalaureate (MYP)",
    short: "IB",
    gradeLabel: "IB MYP achievement level",
    gradeScale: "1–7",
    gradeForPct: (pct) => `${ibLevelForPct(pct)}/7`,
    paperName: "mock paper",
    criteriaLabel: "MYP assessment criteria",
    criteria: IB_CRITERIA,
    tagline: "Written with the MYP framework in mind (beta). Marks show as achievement levels 1–7.",
    coverageNote:
      "IB MYP is in beta: Setu's lessons were written with the MYP framework in mind, but MYP has no fixed syllabus to check them against. IB PYP and Diploma courses are coming soon; until then those students use General practice.",
    resources: [
      { name: "IB — Middle Years Programme", url: "https://www.ibo.org/programmes/middle-years-programme/", note: "Official MYP overview & subject-group guides" },
      { name: "IB — MYP assessment & exams", url: "https://www.ibo.org/programmes/middle-years-programme/assessment-and-exams/", note: "How criteria A–D and eAssessment work" },
      { name: "Haese Mathematics", url: "https://www.haesemathematics.com/", note: "The standard MYP & DP maths textbooks" },
      { name: "Kognity", url: "https://kognity.com/", note: "Interactive IB-aligned textbooks (via your school)" },
      { name: "Khan Academy", url: "https://www.khanacademy.org/", note: "Free lessons that map well to MYP topics" },
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", note: "Interactive science for MYP inquiry" },
    ],
    pastPapers: [
      { name: "IB — MYP on-screen examinations", url: "https://www.ibo.org/programmes/middle-years-programme/assessment-and-exams/onscreen-examinations/", note: "Official eAssessment format — specimen papers sit on the IB Programme Resource Centre (via your school)" },
      { name: "IB Store (Follett)", url: "https://www.follettibstore.com/", note: "The IB sells official exam papers here — paid, IB copyright" },
      { name: "IB — DP sample exam papers", url: "https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/sample-exam-papers/", note: "Free official Diploma Programme samples for students heading to DP" },
    ],
  },
  igcse: {
    id: "igcse",
    name: "Cambridge IGCSE",
    short: "IGCSE",
    gradeLabel: "IGCSE grade",
    gradeScale: "A*–G",
    gradeForPct: (pct) => `Grade ${igcseLetterForPct(pct)}`,
    paperName: "exam paper",
    criteriaLabel: "Assessment objectives",
    criteria: [
      { code: "AO1", name: "Knowledge & understanding" },
      { code: "AO2", name: "Application & analysis" },
      { code: "AO3", name: "Evaluation & reasoning" },
    ],
    tagline: "Graded A*–G, aligned to Cambridge assessment objectives.",
    coverageNote:
      "No Cambridge course on Setu is ready yet: Primary, Lower Secondary, IGCSE and A Level are all coming soon. Until then Cambridge students use General practice, which isn't written for Cambridge, and their marks still show as Cambridge-style grades.",
    resources: [
      { name: "Cambridge IGCSE", url: "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/", note: "Official programme page — 70+ syllabuses" },
      { name: "Save My Exams", url: "https://www.savemyexams.com/igcse/", note: "IGCSE revision notes & exam-style questions" },
      { name: "Physics & Maths Tutor", url: "https://www.physicsandmathstutor.com/", note: "Free past papers & topic questions" },
      { name: "Khan Academy", url: "https://www.khanacademy.org/", note: "Free topic lessons" },
    ],
    pastPapers: [
      { name: "Cambridge IGCSE Mathematics (0580) — past papers", url: "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-mathematics-0580/past-papers/", note: "Free official specimen & past papers with mark schemes" },
      { name: "Cambridge IGCSE First Language English (0500) — past papers", url: "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-english-first-language-0500/past-papers/", note: "Free official specimen & past papers — every syllabus page has a past-papers tab" },
      { name: "Physics & Maths Tutor", url: "https://www.physicsandmathstutor.com/", note: "Large free past-paper archive — pick your board and subject" },
    ],
  },
  cbse: {
    id: "cbse",
    name: "CBSE (India)",
    short: "CBSE",
    gradeLabel: "CBSE grade",
    gradeScale: "A1–E / %",
    gradeForPct: (pct) => `${Math.round(pct)}% (${indianGradeForPct(pct)})`,
    paperName: "board paper",
    tagline: "Marks & grades in the CBSE pattern (A1–E).",
    coverageNote:
      "The CBSE course on Setu is coming soon. Until then CBSE students use General practice, which isn't written for CBSE, and their marks still show in CBSE grade bands (A1–E).",
    resources: [
      { name: "NCERT", url: "https://ncert.nic.in/textbook.php", note: "Official free textbooks (all classes)" },
      { name: "CBSE Academic", url: "https://cbseacademic.nic.in/", note: "Syllabus & sample question papers" },
      // The link is Khan Academy's main site, not an India edition, so it's labelled as such.
      { name: "Khan Academy", url: "https://www.khanacademy.org/", note: "Free topic lessons" },
      { name: "Physics Wallah", url: "https://www.pw.live/", note: "Popular, affordable CBSE exam prep" },
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", note: "Interactive science labs" },
    ],
    pastPapers: [
      { name: "CBSE Academic — sample question papers", url: "https://cbseacademic.nic.in/SQP_CLASSX.html", note: "Free official sample papers with marking schemes (Class X)" },
      { name: "CBSE Academic — Class XII sample papers", url: "https://cbseacademic.nic.in/SQP_CLASSXII.html", note: "Free official sample papers with marking schemes (Class XII)" },
      { name: "NCERT exemplar problems", url: "https://ncert.nic.in/exemplar-problems.php", note: "Official free practice problem books per subject" },
    ],
  },
  icse: {
    id: "icse",
    name: "ICSE / ISC (India)",
    short: "ICSE",
    gradeLabel: "ICSE grade",
    gradeScale: "1–9 / %",
    gradeForPct: (pct) => `${Math.round(pct)}% (${indianGradeForPct(pct)})`,
    paperName: "board paper",
    tagline: "Percentage & grade in the ICSE pattern.",
    coverageNote:
      "The ICSE and ISC course on Setu is coming soon. Until then ICSE students use General practice, which isn't written for ICSE, and their marks still show as a percentage and grade.",
    resources: [
      { name: "CISCE", url: "https://cisce.org/", note: "Official council — syllabus & specimen papers" },
      // Every link's label must name the site it opens. A "Selina / Concise solutions"
      // entry pointed at khanacademy.org; it went rather than guessing a publisher URL.
      { name: "Khan Academy", url: "https://www.khanacademy.org/", note: "Free topic lessons" },
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", note: "Interactive science" },
    ],
    pastPapers: [
      { name: "CISCE — ICSE specimen papers", url: "https://cisce.org/publications/", note: "Free official specimen question papers from the council" },
      { name: "CISCE — official site", url: "https://cisce.org/", note: "Syllabus, circulars and exam updates" },
    ],
  },
  american: {
    id: "american",
    name: "American (Common Core)",
    short: "US",
    gradeLabel: "letter grade",
    gradeScale: "A–F",
    gradeForPct: (pct) => `${letterForPct(pct)} (${Math.round(pct)}%)`,
    paperName: "practice test",
    tagline: "Letter grades aligned to Common Core standards.",
    coverageNote:
      "Setu no longer offers a US course. Students who chose it use General practice, which isn't written for any one board. Pick IB, Cambridge, CBSE or ICSE in My Journey.",
    resources: [
      { name: "Common Core State Standards", url: "https://www.thecorestandards.org/", note: "Official grade-level standards" },
      { name: "Khan Academy", url: "https://www.khanacademy.org/", note: "Free, Common Core aligned" },
      { name: "CK-12", url: "https://www.ck12.org/", note: "Free interactive textbooks" },
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", note: "Interactive STEM" },
    ],
    pastPapers: [
      { name: "NAEP released questions", url: "https://www.nationsreportcard.gov/nqt/", note: "Free official US assessment questions by grade & subject" },
      { name: "Khan Academy — course challenges", url: "https://www.khanacademy.org/", note: "Free Common Core-aligned unit tests & course challenges" },
    ],
  },
  british: {
    id: "british",
    name: "British (National Curriculum)",
    short: "UK",
    gradeLabel: "GCSE grade",
    gradeScale: "9–1",
    gradeForPct: (pct) => `Grade ${nineOneForPct(pct)}`,
    paperName: "exam paper",
    criteriaLabel: "Assessment objectives",
    criteria: [
      { code: "AO1", name: "Recall & understanding" },
      { code: "AO2", name: "Apply knowledge" },
      { code: "AO3", name: "Analyse & evaluate" },
    ],
    tagline: "Graded 9–1, aligned to the National Curriculum.",
    coverageNote:
      "Setu no longer offers a UK course. Students who chose it use General practice, which isn't written for any one board. Pick IB, Cambridge, CBSE or ICSE in My Journey.",
    resources: [
      { name: "BBC Bitesize", url: "https://www.bbc.co.uk/bitesize", note: "Free revision for KS3 & GCSE" },
      { name: "GOV.UK — National Curriculum", url: "https://www.gov.uk/government/collections/national-curriculum", note: "Official programmes of study" },
      { name: "Physics & Maths Tutor", url: "https://www.physicsandmathstutor.com/", note: "Past papers & notes" },
      { name: "Save My Exams", url: "https://www.savemyexams.com/", note: "GCSE revision" },
    ],
    pastPapers: [
      { name: "AQA — past papers & mark schemes", url: "https://www.aqa.org.uk/find-past-papers-and-mark-schemes", note: "Free official GCSE past papers from the largest UK board" },
      { name: "Pearson Edexcel — past papers", url: "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html", note: "Free official Edexcel GCSE papers" },
      { name: "Physics & Maths Tutor", url: "https://www.physicsandmathstutor.com/", note: "All boards in one place, sorted by topic" },
    ],
  },
  other: {
    id: "other",
    name: "General practice",
    short: "General practice",
    gradeLabel: "score",
    gradeScale: "0–100%",
    gradeForPct: (pct) => `${Math.round(pct)}%`,
    // "paper", so "General practice paper" reads as one phrase wherever short + paperName meet.
    paperName: "paper",
    tagline: "Not written for any one board. Scores show as plain percentages.",
    coverageNote:
      "General practice: lessons that aren't written for any one board, pitched to your grade and marked in plain percentages. Pick IB, Cambridge, CBSE or ICSE in My Journey.",
    resources: [
      { name: "Khan Academy", url: "https://www.khanacademy.org/", note: "Free lessons across subjects" },
      { name: "CK-12", url: "https://www.ck12.org/", note: "Free interactive textbooks" },
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", note: "Interactive STEM" },
    ],
  },
};

/** No board on file means General practice, never a guessed board (it used to be IB). */
export const DEFAULT_CURRICULUM: CurriculumId = "other";

export function getCurriculum(id: CurriculumId | undefined | null): CurriculumConfig {
  return CONFIGS[id ?? DEFAULT_CURRICULUM] ?? CONFIGS[DEFAULT_CURRICULUM];
}

/** Resolve a student's curriculum config from their personalization. */
export function curriculumFor(p: Personalization | undefined | null): CurriculumConfig {
  return getCurriculum(p?.curriculum);
}

/**
 * The framing to put around Setu CONTENT (lessons, papers, worksheets) for a
 * board at a readiness status. A coming-soon or legacy board keeps its grade
 * conversion (gradeLabel, gradeScale, gradeForPct) but loses its name, paper name
 * and criteria, because the content under them was not written for it.
 *
 * The "other" board is General practice already, so it comes back unchanged.
 */
export function practiceFrame(cfg: CurriculumConfig, status: ProfileStatus): CurriculumConfig {
  if (status === "ready" || status === "beta" || cfg.id === "other") return cfg;
  const legacy = status === "legacy";
  return {
    ...cfg,
    general: true,
    legacy,
    short: "General practice",
    name: "General practice",
    // "paper", so "General practice paper" reads as one phrase wherever short + paperName meet.
    paperName: "paper",
    // A legacy programme has no course coming, so "yet" would promise one.
    tagline: legacy
      ? "Not written for any one board. Your marks still show in your board's grades."
      : "Not written for your board yet. Your marks still show in your board's grades.",
    criteriaLabel: undefined,
    criteria: undefined,
  };
}

/** practiceFrame for a student. Use it wherever a board name would sit next to content. */
export function practiceFrameFor(p: Personalization | undefined | null): CurriculumConfig {
  return practiceFrame(curriculumFor(p), profileStatus(p));
}

/** Grade token for a score under a curriculum, e.g. "6/7", "Grade 7", "A1", "82%". */
export function gradeDisplay(cfg: CurriculumConfig, pct: number): string {
  return cfg.gradeForPct(pct);
}

/**
 * The assessment criteria/objectives for a subject under a curriculum. For IB these
 * are SUBJECT-SPECIFIC MYP criteria (Sciences ≠ Maths ≠ Language & Literature). For
 * IGCSE/British these are the board's generic assessment objectives. Null otherwise.
 */
export function criteriaFor(cfg: CurriculumConfig, subjectId?: string): AssessmentCriterion[] | null {
  // General practice isn't written for the board, so it has no board criteria to show.
  if (cfg.general) return null;
  if (cfg.id === "ib" && subjectId) return mypCriteria(subjectId);
  return cfg.criteria && cfg.criteria.length ? cfg.criteria : null;
}

/**
 * GUESS which assessment criterion a question exercises, from its type and difficulty.
 * No question carries a real criterion tag yet, so this is an estimate and every
 * surface that shows it must say so.
 *
 * IB only. For IGCSE/British assessment objectives the same guess would be presented
 * as that board's breakdown, which nothing in the content supports — so other boards
 * get null and show no breakdown at all.
 */
export function criterionForQuestion(
  cfg: CurriculumConfig,
  subjectId: string,
  q: { type: string; difficulty: number }
): AssessmentCriterion | null {
  if (cfg.id !== "ib" || cfg.general) return null;
  const c = criteriaFor(cfg, subjectId);
  if (!c || c.length === 0) return null;
  // Written/explanation questions lean on communicating; else scale by difficulty.
  if (q.type === "text" && c.length >= 3) return c[2];
  return c[Math.min(Math.max(q.difficulty - 1, 0), c.length - 1)];
}

/** Full title for a timed paper, e.g. "IB Mock Paper — Mathematics". */
export function paperTitle(cfg: CurriculumConfig, subjectName: string): string {
  return `${cfg.short} ${cfg.paperName} — ${subjectName}`;
}
