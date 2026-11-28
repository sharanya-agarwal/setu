// ---------- Content model ----------

export type SubjectId =
  | "math"
  | "science"
  | "english"
  | "societies"
  | "language"
  | "arts"
  | "phe"
  | "design"
  // Commerce: only where a board teaches them as subjects (subject-rules.ts).
  | "accountancy"
  | "business"
  | "economics";

export interface Question {
  id: string;
  type: "mcq" | "numeric" | "text";
  prompt: string;
  /** Only for mcq — 3 or 4 options. `answer` must exactly equal one of these. */
  choices?: string[];
  /** Canonical answer. mcq: exact choice text. numeric: the number as a string. text: expected phrase. */
  answer: string;
  /** Alternative accepted answers (compared case/space-insensitively). */
  acceptable?: string[];
  /** 3-tier hint ladder: [conceptual clue, step clue, near-solution guidance]. Never the answer itself. */
  hints: [string, string, string];
  /** Full worked explanation, shown after answering. Supports **bold** and line breaks. */
  explanation: string;
  /** Skill tag, e.g. "Simplifying ratios". Used for mastery tracking. */
  skill: string;
  difficulty: 1 | 2 | 3;
  /** What a wrong answer usually means, e.g. "Added instead of multiplied the scale factor." */
  misconception?: string;
}

export interface LessonSection {
  kind: "concept" | "example" | "tip" | "realworld";
  title: string;
  /** Markdown-lite: **bold**, *italic*, `code`, newlines become paragraph breaks. */
  body: string;
}

export interface VocabEntry {
  term: string;
  definition: string;
}

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  objectives: string[];
  sections: LessonSection[];
  /** Practice pool — at least 6 questions covering the lesson's skills. */
  questions: Question[];
  vocabulary?: VocabEntry[];
}

/** Grade band a unit belongs to (Grades 1–2 … 11–12). */
export type GradeBand = "g1-2" | "g3-5" | "g6-8" | "g9-10" | "g11-12";

export interface Unit {
  id: string;
  title: string;
  description: string;
  /** Hex accent used for this unit's cards/rings. */
  color: string;
  /** Which grade band this unit is for. Absent = shown to everyone (legacy MYP content). */
  band?: GradeBand;
  /** Restrict to these boards (e.g. board-specific units). Absent = shared across all boards.
   *  Only a single-board list is enforced today (unitInBoard in band.ts): the existing
   *  multi-board lists are "suits these boards" notes that would wrongly hide shared units.
   *  A new board-specific unit should name exactly one board. */
  boards?: CurriculumId[];
  /**
   * Which language this unit TEACHES. Only Language Acquisition units carry it.
   * Absent = not language-specific, so it shows whichever language the student picked.
   */
  language?: LanguageId;
  lessons: Lesson[];
}

/**
 * A language a student can learn in Language Acquisition.
 *
 * The subject shipped as Spanish-only with no way to choose, so a CBSE student
 * taking Hindi as their second language was taught Spanish greetings.
 */
export type LanguageId = "spanish" | "hindi" | "english" | "french";

export interface Subject {
  id: SubjectId;
  name: string;
  tagline: string;
  /** Emoji used as the subject icon. */
  icon: string;
  /** Hex accent color. */
  accent: string;
  units: Unit[];
}

/** A unit a student adds themselves (schools differ) — informational, no built-in lessons. */
export interface CustomUnit {
  id: string;
  title: string;
  description?: string;
  /**
   * An AI-written study pack for this topic, generated on demand.
   *
   * Lives on the student's own profile rather than in shared content, because a
   * custom unit is theirs — another student adding a unit with the same title gets
   * their own pack, pitched at their grade.
   */
  pack?: CustomUnitPack;
}

export interface CustomUnitPack {
  generatedAt: number;
  ideas: { title: string; body: string }[];
  questions: Question[];
}

/** Per-subject unit personalisation: a custom display order + student-added units. */
export interface UnitPref {
  /** Ordered unit ids (real + custom). Absent = the subject's default order. */
  order?: string[];
  /** Units the student added for their own school's syllabus. */
  added?: CustomUnit[];
}

// ---------- Progress / profile model ----------

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  /** Best practice score 0..100. */
  bestScore: number;
  attempts: number;
  lastAt: number;
  /** IB MYP achievement level 1-7 earned from the best practice score. */
  level?: number;
  /** When the lesson was first marked completed. */
  completedAt?: number;
  /** Completed by passing the unit's test-out on /catch-up, not by working through it. */
  testedOut?: boolean;
}

export interface MistakeEntry {
  id: string;
  at: number;
  subjectId: SubjectId;
  lessonId: string;
  questionId: string;
  skill: string;
  prompt: string;
  yourAnswer: string;
  correctAnswer: string;
  explanation: string;
  misconception?: string;
}

export interface ReviewItem {
  /** `${subjectId}/${lessonId}/${questionId}` */
  key: string;
  subjectId: SubjectId;
  lessonId: string;
  questionId: string;
  skill: string;
  /** Timestamp when this review is due. */
  due: number;
  /** Current interval index into SRS_INTERVALS. */
  step: number;
}

export type Plan = "free" | "scholar" | "family" | "educator";

export type Role = "student" | "parent" | "educator";

// ---------- Personalization (curriculum / learning journey) ----------

/**
 * The grading board. Setu offers four (ib, igcse = Cambridge, cbse, icse); american,
 * british and other stay in the union only so stored profiles from before still
 * type-check and resolve. Nothing new is created with them. Pickers list programmes
 * (CURRICULUM_OPTIONS in curricula.ts) through programmePickerGroups() in
 * board-readiness.ts; the old board-level CURRICULA list is gone.
 */
export type CurriculumId = "ib" | "igcse" | "cbse" | "icse" | "american" | "british" | "other";

export type LearningStyle = "visual" | "reading" | "practice" | "discussion";

export const LEARNING_STYLES: { id: LearningStyle; label: string; icon: string; blurb: string }[] = [
  { id: "visual", label: "Visual", icon: "", blurb: "Diagrams, pictures, colour" },
  { id: "reading", label: "Reading & notes", icon: "", blurb: "Written explanations first" },
  { id: "practice", label: "Learn by doing", icon: "", blurb: "Straight into questions" },
  { id: "discussion", label: "Talk it through", icon: "", blurb: "Ask the tutor lots" },
];

/** Self-declared + AI-refined personalization profile. All optional; defaults are sensible. */
export interface Personalization {
  /** Internal grading board (ib/igcse/cbse/icse/…). */
  curriculum?: CurriculumId;
  /** Specific programme picked at sign-up, e.g. "ib-myp", "cbse", "gcse" (see curricula.ts). */
  programme?: string;
  country?: string;
  /** IANA timezone the country guess came from, so a bad mapping is traceable. */
  timezone?: string;
  schoolName?: string;
  /** Student age, drives baseline difficulty (falls back to grade if unset). */
  age?: number;
  targetExam?: string;
  learningStyle?: LearningStyle;
  /** Free-text focus areas the student picked at onboarding. */
  focusAreas?: string[];
  /** Subjects the student opted into (a school may not offer every one). Empty/undefined
   *  = show all the subjects their board offers. Stores the raw SubjectId. */
  subjects?: SubjectId[];
  /** The board's REAL subjects the student picked (catalogue keys from
   *  board-catalogue.ts, e.g. "physics", "history-civics"). `subjects` above is
   *  derived from this through LIBRARY_FOR_KEY (librarySubjectsFromBoardPick), so
   *  General practice keeps working. Undefined = never picked (older profiles). */
  boardSubjects?: string[];
  /** Which language they are learning in Language Acquisition. Defaults to Spanish. */
  language?: LanguageId;
  /** Set once the student finishes the personalization step. */
  personalized?: boolean;
  /** "Tell me when my board's course is ready." Set by default when a student signs
   *  up on a coming-soon programme (board-readiness.ts); they can switch it off in
   *  the board banner. Nothing sends it yet: the readiness notice will read it. */
  notifyWhenBoardReady?: boolean;
  /** Setu Didi's voice, chosen in Settings (an Orpheus voice id, see voice-shared.ts). Unset = the server default. */
  setuDidiVoice?: string;
  /** How fast Setu Didi reads, 0.8-1.25 (1 = normal). Unset = normal. */
  voiceRate?: number;
  /** Reading comfort (src/lib/reading-comfort.ts): text size, spacing, line focus, read-aloud. Offered to every child. */
  readingComfort?: import("./reading-comfort").ReadingComfort;
}

// ---------- Games / rewards ----------

export interface GameResult {
  gameId: string;
  score: number;
  at: number;
}

export interface Badge {
  id: string;
  earnedAt: number;
}

// ---------- AI progress report (parent-facing) ----------

export interface ProgressReport {
  studentId: string;
  at: number;
  /** Markdown-lite narrative from the AI. */
  text: string;
  /** Snapshot the report was generated from. */
  xp: number;
  streak: number;
}

// ---------- Plan gating ----------

/**
 * Setu has no paid tiers. Every feature is open to every account, and no pricing
 * is shown anywhere. The plan field on an account is kept only so older code paths
 * that read it still type-check.
 */
export const SHOW_PRICING = false;

/** A parent account can follow up to this many children. */
export const FREE_CHILD_LIMIT = 5;
export const FAMILY_CHILD_LIMIT = 5;

export interface ExamRecord {
  id: string;
  subjectId: SubjectId;
  at: number;
  total: number;
  correct: number;
  scorePct: number;
  /** Estimated IB MYP achievement level 1-7. */
  level: number;
  durationSec: number;
  timeLimitSec: number;
  /** skill -> { right, total } */
  skills: Record<string, { right: number; total: number }>;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  plan: Plan;
  role: Role;
  /**
   * Parental consent for under-18 students (src/lib/consent-shared.ts): which optional
   * features are open. From /api/auth/me; absent means nothing is held back.
   */
  consent?: import("./consent-shared").ConsentView;
}

// ---------- Homework (assigned by a parent, completed by a student) ----------

export interface HomeworkAssignment {
  id: string;
  parentId: string;
  studentId: string;
  /** lesson: complete a specific lesson · exam: sit a mock for a subject · custom: free-form task */
  kind: "lesson" | "exam" | "custom";
  subjectId?: SubjectId;
  lessonId?: string;
  title: string;
  note?: string;
  dueAt: number;
  createdAt: number;
  /** Set for custom tasks when the student marks them done. lesson/exam are computed from progress. */
  completedAt?: number;
}

/** Homework as returned by the APIs — `done` is computed server-side from the student's progress. */
export interface HomeworkView extends HomeworkAssignment {
  done: boolean;
}

/**
 * Real usage telemetry for one user on one day. The client sends a heartbeat while a
 * tab is actually focused, so `minutes` measures ACTIVE time (not a tab left open).
 * `features` counts heartbeats per area, which is what "most/least used" is built from.
 */
export interface ActivityRecord {
  userId: string;
  /** yyyy-mm-dd */
  day: string;
  /** Active minutes on this day. */
  minutes: number;
  /** feature key -> active minutes spent there. */
  features: Record<string, number>;
  /** Last heartbeat, so we can show "last seen". */
  lastAt: number;
}

/** An in-app notification for a single user (reminders + things others did for them). */
export interface Notification {
  id: string;
  userId: string;
  at: number;
  kind:
    | "class-reminder"
    | "class-booked"
    | "class-approved"
    | "parent-linked"
    | "homework-set"
    | "homework-due"
    | "homework-done"
    | "info"
    | "nudge";
  title: string;
  body?: string;
  /** Where clicking the notification takes them. */
  href?: string;
  read: boolean;
  /** Stable key so the same reminder isn't created twice (e.g. one per class per day). */
  dedupe?: string;
}

/**
 * One answered question with the reading-comfort setting it was answered under. Kept so a
 * teacher (never the child) can see whether read-aloud seems to help; see docs/PLAN.md F10.
 * Facts only: no condition, label or score is stored here.
 */
export interface ReadingAttempt {
  at: number;
  lessonId: string;
  questionId: string;
  skill: string;
  /** Read-aloud was on when the child answered. */
  readAloud: boolean;
  correct: boolean;
}

/** Raw per-skill answer tally — the truth behind accuracy labels. */
export interface SkillStat {
  correct: number;
  attempts: number;
}

/** Result of an end-of-unit check ("did you actually understand it?"). */
export interface UnitTestResult {
  passed: boolean;
  scorePct: number;
  at: number;
  /** Lessons the student made mistakes on — recommended for revision before moving on. */
  reviseLessonIds: string[];
  /**
   * Passed on this or any earlier attempt. `passed` is the latest attempt only; the
   * unit lock chain reads this so a weaker retake never re-locks the units after it.
   */
  everPassed?: boolean;
}

export interface ProfileState {
  name: string;
  grade: string;
  onboarded: boolean;
  goals: string[];
  plan: Plan;
  xp: number;
  streak: number;
  /** yyyy-mm-dd of last study activity. */
  lastStudyDay: string;
  /** lessonId -> progress */
  lessonProgress: Record<string, LessonProgress>;
  /** skill -> 0..100 EMA of recent performance (used internally to pitch adaptive difficulty). */
  mastery: Record<string, number>;
  /** skill -> raw {correct, attempts} tally. The honest source for accuracy labels
   *  (Amazing / Developing / Needs work) and for "how much of this have I done". */
  skillStats?: Record<string, SkillStat>;
  /** `${subjectId}/${lessonId}/${questionId}` -> last-answered timestamp. Lets mock papers
   *  prefer questions the student hasn't already done in the units (no repeats). */
  seenQuestions?: Record<string, number>;
  /**
   * lessonId -> when the student first answered something inside that lesson (a check in
   * the interactive player, or a practice question on the lesson page). Set once, never
   * cleared. unit-sequence.ts counts it as work done in the unit, so a half-finished
   * lesson keeps its unit open after a reorder. Deliberately NOT derived from
   * seenQuestions: mock exams and reviews record answers across every unit.
   */
  lessonsStarted?: Record<string, number>;
  /** `${subjectId}/${unitId}` -> end-of-unit test result (pass = good to move on). */
  unitTests?: Record<string, UnitTestResult>;
  /**
   * When the learner finished (or skipped) the guided first run. Set once, so a brand-new
   * account gets taken straight to a quick win instead of landing on a full dashboard.
   */
  firstRunAt?: number;
  mistakes: MistakeEntry[];
  reviewQueue: ReviewItem[];
  examHistory: ExamRecord[];
  /** subjectId -> personal notebook text */
  notes: Record<string, string>;
  /** Curriculum / country / learning-style personalization. */
  personalization?: Personalization;
  /** subjectId → the student's custom unit order + added units. */
  unitPrefs?: Record<string, UnitPref>;
  /**
   * yyyy-mm-dd -> XP earned that day (engagement & consistency tracking).
   */
  dailyActivity?: Record<string, number>;
  /** Best score per mini-game. */
  gameHighScores?: Record<string, number>;
  /** Recent game plays (newest first, capped). */
  gameHistory?: GameResult[];
  /** Earned achievement badges. */
  badges?: Badge[];
  /** Answers tagged with whether read-aloud was on (newest last, capped by the writer). */
  readingAttempts?: ReadingAttempt[];
  settings: {
    apiKey?: string;
  };
}

/** Map a mock-exam percentage to an estimated IB MYP achievement level. */
export function ibLevelForPct(pct: number): number {
  if (pct >= 90) return 7;
  if (pct >= 80) return 6;
  if (pct >= 68) return 5;
  if (pct >= 55) return 4;
  if (pct >= 40) return 3;
  if (pct >= 25) return 2;
  return 1;
}

export const LEVELS = [
  { name: "Explorer", xp: 0 },
  { name: "Learner", xp: 120 },
  { name: "Thinker", xp: 300 },
  { name: "Scholar", xp: 600 },
  { name: "Researcher", xp: 1000 },
  { name: "Analyst", xp: 1600 },
  { name: "Innovator", xp: 2400 },
  { name: "Master", xp: 3500 },
] as const;

export function levelForXp(xp: number) {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].xp) idx = i;
  const cur = LEVELS[idx];
  const next = LEVELS[idx + 1] ?? null;
  const progress = next ? (xp - cur.xp) / (next.xp - cur.xp) : 1;
  return { index: idx, name: cur.name, next: next?.name ?? null, progress: Math.min(1, Math.max(0, progress)) };
}
