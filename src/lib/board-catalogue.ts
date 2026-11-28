import type { SubjectId } from "./types";
import { programmeStatus } from "./board-readiness";
import { gradeNumberFrom } from "./curricula";
import { SUBJECT_IDS } from "./subject-rules";

/**
 * What each of the four boards REALLY teaches, by grade. The curriculum roadmap
 * (/syllabus), the landing locator, the coming-soon screens and every subject
 * picker (sign-up, Settings, My Journey) read it.
 *
 * Two tables, two jobs, and neither replaces the other:
 *   - subject-rules.ts says how Setu's EXISTING eight-subject library is named
 *     and hidden per board. It drives the app.
 *   - this file says what the board teaches, whether or not Setu has it. ICSE
 *     Class 8 has Physics, Chemistry and Biology as separate subjects; the
 *     library has one Science. Showing the library's names as if they were the
 *     board's was the problem this file exists to stop.
 *
 * A student's picks from here are stored by `key` (Personalization.boardSubjects)
 * and turned into the library subjects they practise through LIBRARY_FOR_KEY
 * below, so General practice keeps working until each board has its own course.
 *
 * Content-free (no @/content import) so the landing page can use it.
 *
 * Only what can be stated with confidence is here. Senior years are kept brief
 * on purpose: they are stream- and choice-based, and a long list would read as a
 * promise. An empty roadmap is honest, an invented one is not.
 */

export interface CatalogueSubject {
  /** Stable id stored on the profile (Personalization.boardSubjects). The same
   *  key means the same subject on every board ("physics" is Physics anywhere), so
   *  one mapping table serves them all. Never rename a key: stored picks use it. */
  key: string;
  name: string;
  /** Counts toward the grade being ready: a grade is ready only when all its core
   *  subjects are (curriculum plan, section 3.1). Second languages and options sit
   *  outside that bar, as the plan sets it, though nearly everyone takes one. */
  core: boolean;
  /** Papers, groups or options, in the board's own terms. */
  note?: string;
  /** The library subject that serves this on Setu, where the programme has a
   *  course at all. Only IB MYP today (beta); everything else is coming soon. */
  course?: SubjectId;
}

export interface CatalogueStage {
  /** Inclusive grade range, as gradeNumberFrom() reads the programme's year names. */
  grades: [number, number];
  /** What the board calls this stage. */
  stage: string;
  subjects: CatalogueSubject[];
  /** Anything that applies to the whole stage. */
  stageNote?: string;
  /** The document the list comes from, so it can be re-checked. */
  source: string;
}

const core = (key: string, name: string, note?: string, course?: SubjectId): CatalogueSubject => ({ key, name, core: true, note, course });
const extra = (key: string, name: string, note?: string): CatalogueSubject => ({ key, name, core: false, note });

const MYP_GROUPS = (years: "1-3" | "4-5"): CatalogueSubject[] => [
  core("language-literature", "Language and literature", undefined, "english"),
  core("language-acquisition", "Language acquisition", undefined, "language"),
  core(
    "individuals-societies",
    "Individuals and societies",
    years === "1-3" ? "One integrated subject: history, geography, economics and civics together" : undefined,
    "societies"
  ),
  core("sciences", "Sciences", years === "4-5" ? "Often taught as biology, chemistry and physics" : undefined, "science"),
  core("math", "Mathematics", undefined, "math"),
  core("arts", "Arts", undefined, "arts"),
  core("phe", "Physical and health education", undefined, "phe"),
  core("design", "Design", undefined, "design"),
];

/** Keyed by programme id (CurriculumOption.id in curricula.ts). */
export const BOARD_CATALOGUE: Partial<Record<string, CatalogueStage[]>> = {
  // ---------- International Baccalaureate ----------
  "ib-pyp": [
    {
      grades: [1, 5],
      stage: "Primary Years Programme",
      stageNote: "Subjects are taught through transdisciplinary units of inquiry rather than as separate courses.",
      subjects: [
        core("pyp-language", "Language"),
        core("math", "Mathematics"),
        core("science", "Science"),
        core("social-studies", "Social studies"),
        core("arts", "Arts"),
        core("pspe", "Personal, social and physical education"),
      ],
      source: "IB Primary Years Programme framework",
    },
  ],
  "ib-myp": [
    { grades: [6, 8], stage: "MYP Years 1-3", subjects: MYP_GROUPS("1-3"), source: "IB MYP subject groups" },
    {
      grades: [9, 10],
      stage: "MYP Years 4-5",
      stageNote: "Schools may let students take six of the eight groups in MYP 4-5.",
      subjects: MYP_GROUPS("4-5"),
      source: "IB MYP subject groups",
    },
  ],
  "ib-dp": [
    {
      grades: [11, 12],
      stage: "Diploma Programme",
      stageNote: "Six subjects, one from each of groups 1 to 5, and a sixth from the arts or another group, plus the DP core.",
      subjects: [
        core("language-literature", "Studies in language and literature"),
        core("language-acquisition", "Language acquisition"),
        core("individuals-societies", "Individuals and societies"),
        extra("business", "Business Management", "Group 3 (individuals and societies), SL or HL"),
        extra("economics", "Economics", "Group 3 (individuals and societies), SL or HL"),
        core("sciences", "Sciences"),
        core("math", "Mathematics"),
        extra("arts", "The arts", "Or a second subject from another group"),
        core("tok", "Theory of Knowledge", "DP core"),
        core("extended-essay", "Extended Essay", "DP core"),
        core("cas", "Creativity, activity, service", "DP core"),
      ],
      source: "IB Diploma Programme curriculum",
    },
  ],

  // ---------- Cambridge International ----------
  "cambridge-primary": [
    {
      grades: [1, 6],
      stage: "Cambridge Primary",
      stageNote: "Schools choose which optional subjects they teach.",
      subjects: [
        core("english", "English", "Checkpoint test at Stage 6"),
        core("math", "Mathematics", "Checkpoint test at Stage 6"),
        core("science", "Science", "Checkpoint test at Stage 6"),
        extra("global-perspectives", "Global Perspectives"),
        extra("computing", "Computing"),
        extra("art", "Art & Design"),
        extra("music", "Music"),
        extra("pe", "Physical Education"),
      ],
      source: "Cambridge Primary programme",
    },
  ],
  "cambridge-lower": [
    {
      grades: [7, 9],
      stage: "Cambridge Lower Secondary",
      stageNote:
        "Cambridge sets one Science curriculum (biology, chemistry and physics strands) with one Checkpoint test; most schools teach the three as separate subjects. History and geography are set by the school.",
      subjects: [
        core("english", "English", "Checkpoint test at Stage 9"),
        core("math", "Mathematics", "Checkpoint test at Stage 9"),
        core("physics", "Physics", "Physics strand of Cambridge Lower Secondary Science"),
        core("chemistry", "Chemistry", "Chemistry strand of Cambridge Lower Secondary Science"),
        core("biology", "Biology", "Biology strand of Cambridge Lower Secondary Science"),
        extra("history", "History", "Set by the school"),
        extra("geography", "Geography", "Set by the school"),
        extra("global-perspectives", "Global Perspectives"),
        extra("second-language", "Second language", "Often Hindi, set by the school"),
        extra("computing", "Computing"),
        extra("art", "Art & Design"),
        extra("music", "Music"),
        extra("pe", "Physical Education"),
      ],
      source: "Cambridge Lower Secondary programme",
    },
  ],
  igcse: [
    {
      grades: [9, 10],
      stage: "Cambridge IGCSE",
      stageNote: "Cambridge makes no subject compulsory; this is the usual set in Indian schools.",
      subjects: [
        core("english", "English", "First Language (0500) or as a Second Language"),
        core("math", "Mathematics", "0580, Core or Extended"),
        core("physics", "Physics", "0625"),
        core("chemistry", "Chemistry", "0620"),
        core("biology", "Biology", "0610"),
        extra("history", "History", "0470"),
        extra("geography", "Geography", "0460"),
        extra("second-language", "Second language", "For example Hindi"),
        extra("computer-science", "ICT or Computer Science", "0417 or 0478"),
        extra("accountancy", "Accounting", "0452"),
        extra("business", "Business", "0264, which replaces Business Studies 0450 from the 2027 exams"),
        extra("economics", "Economics", "0455"),
        extra("art", "Art & Design", "0400"),
        extra("pe", "Physical Education", "0413"),
      ],
      source: "Cambridge IGCSE syllabuses",
    },
  ],
  "cambridge-alevel": [
    {
      grades: [11, 12],
      stage: "Cambridge AS & A Level",
      stageNote: "Students choose their own subjects; these are common choices.",
      subjects: [
        extra("math", "Mathematics", "9709"),
        extra("physics", "Physics", "9702"),
        extra("chemistry", "Chemistry", "9701"),
        extra("biology", "Biology", "9700"),
        extra("economics", "Economics", "9708"),
        extra("business", "Business", "9609"),
        extra("accountancy", "Accounting", "9706"),
        extra("computer-science", "Computer Science", "9618"),
      ],
      source: "Cambridge International AS & A Level syllabuses",
    },
  ],

  // ---------- CBSE ----------
  cbse: [
    {
      grades: [1, 5],
      stage: "Foundational and Preparatory (Classes 1-5)",
      subjects: [
        core("english", "English"),
        core("hindi", "Hindi"),
        core("math", "Mathematics"),
        core("evs", "Environmental Studies (EVS)", "From Class 3"),
        extra("art", "Art"),
        extra("pe", "Physical education and well-being", "From Class 3"),
      ],
      source: "NCERT textbooks for Classes 1-5",
    },
    {
      grades: [6, 8],
      stage: "Middle Stage (Classes 6-8)",
      subjects: [
        core("english", "English"),
        core("hindi", "Hindi", "Or another Indian language"),
        extra("third-language", "Third language"),
        core("math", "Mathematics", "NCERT Ganita Prakash"),
        core("science", "Science", "NCERT Curiosity"),
        core("social-science", "Social Science", "One integrated subject: NCERT Exploring Society: India and Beyond"),
        extra("art", "Art"),
        extra("pe", "Physical education and well-being"),
        extra("vocational", "Vocational education"),
      ],
      source: "NCERT textbooks for the Middle Stage (NCF-SE 2023)",
    },
    {
      grades: [9, 10],
      stage: "Secondary (Classes 9-10)",
      subjects: [
        core("english", "English"),
        core("hindi", "Hindi", "Or another language"),
        core("math", "Mathematics"),
        core("science", "Science"),
        core("social-science", "Social Science", "History, Geography, Political Science and Economics"),
        extra("skill-subject", "Skill subject", "For example Information Technology or Artificial Intelligence"),
        extra("elements-of-business", "Elements of Business", "Optional subject, 154"),
        extra("book-keeping-accountancy", "Elements of Book-Keeping and Accountancy", "Optional subject, 254"),
        extra("art", "Art Education", "Assessed by the school"),
        extra("pe", "Health and Physical Education", "Assessed by the school"),
      ],
      source: "CBSE Secondary curriculum",
    },
    {
      grades: [11, 12],
      stage: "Senior Secondary (Classes 11-12)",
      stageNote: "Students choose a stream and their electives.",
      subjects: [
        core("senior-language", "A language", "English or Hindi"),
        extra("science-stream", "Science stream", "Physics, Chemistry, and Mathematics or Biology"),
        extra("commerce-stream", "Commerce stream", "Accountancy 055, Business Studies 054, Economics 030"),
        extra("humanities-stream", "Humanities stream", "For example History, Political Science, Geography"),
        extra("economics", "Economics", "030, also taken outside the Commerce stream"),
      ],
      source: "CBSE Senior Secondary curriculum",
    },
  ],

  // ---------- CISCE (ICSE / ISC) ----------
  icse: [
    {
      grades: [1, 5],
      stage: "Primary (Classes 1-5)",
      subjects: [
        core("english", "English"),
        extra("second-language", "Hindi or a second language"),
        core("math", "Mathematics"),
        core("evs", "Environmental Studies (EVS)"),
        extra("computer-studies", "Computer Studies"),
        extra("art", "Art"),
        extra("pe", "Physical Education"),
      ],
      source: "CISCE (schools choose their own textbooks up to Class 8)",
    },
    {
      grades: [6, 8],
      stage: "Upper Primary (Classes 6-8)",
      subjects: [
        core("english", "English"),
        extra("second-language", "Hindi or a second language"),
        extra("third-language", "Third language"),
        core("math", "Mathematics"),
        core("physics", "Physics"),
        core("chemistry", "Chemistry"),
        core("biology", "Biology"),
        core("history-civics", "History & Civics"),
        core("geography", "Geography"),
        extra("computer-studies", "Computer Studies"),
        extra("art", "Art"),
        extra("pe", "Physical Education"),
      ],
      source: "CISCE Upper Primary curriculum (2016)",
    },
    {
      grades: [9, 10],
      stage: "ICSE (Classes 9-10)",
      stageNote: "Group II: Mathematics and Science, plus electives such as Economics or Commercial Studies. Group III: students take one elective.",
      subjects: [
        core("english", "English", "Group I"),
        extra("second-language", "Second language", "Group I, for example Hindi"),
        core("history-civics", "History & Civics", "Group I, H.C.G. Paper 1"),
        core("geography", "Geography", "Group I, H.C.G. Paper 2"),
        core("math", "Mathematics", "Group II"),
        core("physics", "Physics", "Group II, Science Paper 1"),
        core("chemistry", "Chemistry", "Group II, Science Paper 2"),
        core("biology", "Biology", "Group II, Science Paper 3"),
        extra("economics", "Economics", "Group II elective, 64; not with Economic Applications"),
        extra("commercial-studies", "Commercial Studies", "Group II elective, 63; not with Commercial Applications"),
        extra("computer-applications", "Computer Applications", "Group III elective"),
        extra("economic-applications", "Economic Applications", "Group III elective, 87; not with Economics"),
        extra("commercial-applications", "Commercial Applications", "Group III elective, 88; not with Commercial Studies"),
        extra("art", "Art", "Group III elective"),
        extra("pe", "Physical Education", "Group III elective"),
      ],
      source: "CISCE ICSE regulations and syllabuses",
    },
    {
      grades: [11, 12],
      stage: "ISC (Classes 11-12)",
      stageNote: "English is compulsory; students choose their other subjects.",
      subjects: [
        core("english", "English", "Compulsory"),
        extra("science-stream", "Science subjects", "For example Physics, Chemistry, Biology, Mathematics, Computer Science"),
        extra("commerce-stream", "Commerce subjects", "Accountancy 858, Business Studies 857 (previously Commerce), Economics 856"),
        extra("humanities-stream", "Humanities subjects", "For example History, Political Science, Geography, Psychology"),
        extra("economics", "Economics", "856, also taken outside the commerce subjects"),
      ],
      source: "CISCE ISC regulations",
    },
  ],
};

/** The stage a programme's grade sits in, or null where nothing is catalogued. */
export function catalogueFor(programme: string | null | undefined, grade: number | null): CatalogueStage | null {
  if (!programme || grade === null) return null;
  return BOARD_CATALOGUE[programme]?.find((s) => grade >= s.grades[0] && grade <= s.grades[1]) ?? null;
}

/** catalogueFor, from a grade label ("Class 8 (ICSE)", "Stage 8 (Grade 8)"). */
export function catalogueForLabel(programme: string | null | undefined, gradeLabel: string | null | undefined): CatalogueStage | null {
  return catalogueFor(programme, gradeNumberFrom(gradeLabel ?? undefined));
}

/**
 * Whether Setu has this subject for this programme: the programme's own status
 * when the subject has a course behind it, otherwise coming soon.
 */
export function subjectAvailability(programme: string, s: CatalogueSubject): "ready" | "beta" | "coming-soon" {
  const status = programmeStatus(programme);
  if (s.course && (status === "ready" || status === "beta")) return status;
  return "coming-soon";
}

/**
 * Board subject (catalogue key) -> the General-practice library subject(s) a
 * student practises it in until their board has its own course. Explicit on
 * purpose: every key above must appear here, and a key with no honest library
 * equivalent maps to [] rather than to the nearest-sounding subject.
 *
 *   sciences       physics, chemistry, biology, science, sciences, evs -> science
 *                  (the library has one combined Science; EVS is primary science
 *                  on the Indian boards, where subject-rules names it EVS)
 *   humanities     history, geography, history-civics, social-science,
 *                  social-studies, individuals-societies -> societies
 *   languages      second-language, hindi, third-language, language-acquisition
 *                  -> language (Language Acquisition; Hindi is one of its languages)
 *   first language english, language-literature, pyp-language, senior-language
 *                  -> english
 *   arts           art, arts, music -> arts
 *   PE             pe, phe, pspe -> phe
 *   design         IB design -> design (subject-rules hides it off IB MYP anyway)
 *   commerce       accountancy, book-keeping-accountancy -> accountancy;
 *                  business, elements-of-business, commercial-studies,
 *                  commercial-applications -> business; economics,
 *                  economic-applications -> economics (subject-rules shows each
 *                  only where the board teaches it, electives only when picked)
 *   streams        a senior stream maps to what the library has of it: science
 *                  -> science + maths, humanities -> societies, commerce ->
 *                  accountancy + business + economics
 *   nothing yet    computing, computer studies/applications/science, Global
 *                  Perspectives, vocational and skill subjects, and the DP core.
 */
const LIBRARY_FOR_KEY: Record<string, SubjectId[]> = {
  // Sciences
  physics: ["science"],
  chemistry: ["science"],
  biology: ["science"],
  science: ["science"],
  sciences: ["science"],
  evs: ["science"],
  // Humanities
  history: ["societies"],
  geography: ["societies"],
  "history-civics": ["societies"],
  "social-science": ["societies"],
  "social-studies": ["societies"],
  "individuals-societies": ["societies"],
  // Second and third languages
  "second-language": ["language"],
  hindi: ["language"],
  "third-language": ["language"],
  "language-acquisition": ["language"],
  // First language
  english: ["english"],
  "language-literature": ["english"],
  "pyp-language": ["english"],
  "senior-language": ["english"],
  // Maths
  math: ["math"],
  // Arts
  art: ["arts"],
  arts: ["arts"],
  music: ["arts"],
  // Physical education
  pe: ["phe"],
  phe: ["phe"],
  pspe: ["phe"],
  // IB MYP Design
  design: ["design"],
  // Senior streams
  "science-stream": ["science", "math"],
  "humanities-stream": ["societies"],
  "commerce-stream": ["accountancy", "business", "economics"],
  // Commerce
  accountancy: ["accountancy"],
  "book-keeping-accountancy": ["accountancy"],
  business: ["business"],
  "elements-of-business": ["business"],
  "commercial-studies": ["business"],
  "commercial-applications": ["business"],
  economics: ["economics"],
  "economic-applications": ["economics"],
  // The retired IGCSE chip "Business Studies or Economics": it never said which,
  // so it maps to neither. The stage now lists the two (and Accounting) apart.
  "business-economics": [],
  // No library equivalent yet
  computing: [],
  "computer-studies": [],
  "computer-applications": [],
  "computer-science": [],
  "global-perspectives": [],
  vocational: [],
  "skill-subject": [],
  tok: [],
  "extended-essay": [],
  cas: [],
};

/** The library subjects a set of board-subject keys is practised in, in library order. Unknown keys add nothing. */
export function librarySubjectsForKeys(keys: readonly string[]): SubjectId[] {
  const set = new Set<SubjectId>();
  for (const k of keys) for (const id of LIBRARY_FOR_KEY[k] ?? []) set.add(id);
  return SUBJECT_IDS.filter((id) => set.has(id));
}

/** The keys from `keys` that have no library subject at all (Computer Studies, Global Perspectives…). */
export function keysWithoutLibrary(keys: readonly string[]): string[] {
  return keys.filter((k) => (LIBRARY_FOR_KEY[k] ?? []).length === 0);
}

/**
 * The pick a picker starts from when the student hasn't made one.
 *  - At sign-up (no `taking`): the stage's core subjects. Options, second and
 *    third languages are left for the student to tick.
 *  - Later (`taking` = the library subjects their dashboard shows today): every
 *    board subject that is practised in one of those, plus core subjects with no
 *    library equivalent, so the picker opens on what they already see.
 */
export function defaultBoardPick(stage: CatalogueStage, taking?: readonly SubjectId[]): string[] {
  return stage.subjects
    .filter((s) => {
      if (!taking) return s.core;
      const lib = LIBRARY_FOR_KEY[s.key] ?? [];
      return lib.length ? lib.some((id) => taking.includes(id)) : s.core;
    })
    .map((s) => s.key);
}

/**
 * A stored pick kept to the subjects this stage lists, in catalogue order. `null`
 * means no usable pick (none stored, or only another stage's keys after a board
 * or grade change): treat it as "every subject listed".
 */
export function chosenBoardSubjects(stage: CatalogueStage, stored: readonly string[] | null | undefined): CatalogueSubject[] | null {
  if (!stored?.length) return null;
  const kept = stage.subjects.filter((s) => stored.includes(s.key));
  return kept.length ? kept : null;
}
