/**
 * The interactive-lesson ("checks") format.
 *
 * A lesson's checks live OUTSIDE the lesson files, one file per lesson:
 * src/content/checks/<subjectId>/<lessonId>.json holds that lesson's LessonChecks
 * object (loaded on demand, one chunk per lesson, by src/content/checks/index.ts;
 * manifest.json lists them). The lesson content itself is never edited: a read card is a
 * slice of one of the lesson's own sections, and scripts/validate-checks.mjs proves
 * it (the read cards plus the worked-example reveals of a section must add up to
 * that section's whole body, in order, cut only between words).
 *
 * A lesson without an entry simply renders the classic full-text page.
 *
 * Check answers are LEARNING checks, not assessment: they never touch mastery,
 * skillStats, the mistake notebook or the review queue. Only the end-of-lesson
 * practice questions do that.
 *
 * AUTHORING RULES (the rollout prompt must carry these; the validator enforces
 * what it can mechanically):
 *  - At least 2 of every 3 checks need a NEW number, a NEW context or a real
 *    decision — something that cannot be lifted from the card just read. Copy-back
 *    recall ("type the phrase you just read") is what makes a lesson feel like a
 *    reading test. The validator warns when a gap's answer is in the card before it.
 *  - Open a section that tackles a misconception with a `predict` BEFORE its read
 *    card (the validator allows this for predict only, and requires the read card
 *    to follow straight after).
 *  - Wrong options must be believable mistakes, each with its own feedback.
 *  - Vary which option is right; the validator warns when every choice check in a
 *    lesson has the same answer index.
 *  - Don't define a term after a check that needs it; the Key words drawer is not
 *    a substitute for teaching it on a card first.
 *  - Avoid reusing a practice question's exact numbers/context in a check: the
 *    practice set is what counts towards mastery.
 *
 * Saved progress (resume position, answered checks, XP already paid) is keyed by
 * a hash of each step's content (storage.ts), so editing a lesson never needs a
 * version bump: unchanged steps keep their state, edited steps start fresh.
 */

export interface ReadStep {
  kind: "read";
  /** Index into lesson.sections. */
  sectionIndex: number;
  /** 0-based chunk number within that section. */
  part: number;
  /** Optional heading override; defaults to the section title. */
  title?: string;
  /** Markdown-lite, a ~40-80 word slice of the section body (never new facts). */
  body: string;
  /** Optional hand-authored Hindi for exactly this chunk. Display only. */
  hi?: string;
  /** Optional picture drawn under the text (it illustrates the text; it adds no facts). */
  figure?: BarFigure;
}

/** A bar model: one row of equal boxes per named part, all boxes the same size. */
export interface BarFigure {
  kind: "bar";
  parts: { label: string; count: number }[];
}

interface CheckBase {
  /** The section the check is about (drives the label and the read-aloud context). */
  sectionIndex: number;
  /** Shown after the check is answered (right, or revealed after two tries). */
  explain: string;
}

export interface McqStep extends CheckBase {
  kind: "mcq";
  prompt: string;
  /** 3-4 options, in authored order (shuffled for display). */
  options: string[];
  /** Index into `options`. */
  answer: number;
  /** Parallel to `options`: what to say when that option is picked. null = generic nudge. */
  perOptionFeedback?: (string | null)[];
}

export interface GapStep extends CheckBase {
  kind: "gap";
  /** Contains "___" where the answer goes. */
  prompt: string;
  /**
   * Lower-case accepted answers. A numeric entry is matched numerically. A unit
   * typed with the answer ("8 boxes", "18 pounds") is accepted: the words around
   * the ___ in the prompt and common units are ignored (text.ts gapCorrect).
   */
  accepted: string[];
  /** Absolute tolerance for numeric answers (default: exact). */
  tolerance?: number;
}

export interface TrueFalseStep extends CheckBase {
  kind: "truefalse";
  statement: string;
  answer: boolean;
  why: string;
}

export interface OrderStep extends CheckBase {
  kind: "order";
  prompt: string;
  /** In the CORRECT order; shuffled for display. At least 3. */
  items: string[];
}

export interface PredictStep extends CheckBase {
  kind: "predict";
  prompt: string;
  options: string[];
  answer: number;
  /** What actually happens, shown after the guess. */
  reveal: string;
}

export interface RevealStep extends CheckBase {
  kind: "reveal";
  prompt: string;
  answer: string;
}

export interface StepStep extends CheckBase {
  kind: "step";
  /** Usually "What's the next step?" plus the working so far. */
  prompt: string;
  options: string[];
  answer: number;
  /** Parallel to `options`: why that move is not the next step. null = generic nudge. */
  perOptionFeedback?: (string | null)[];
  /** The worked example's actual next step (text from the section), revealed after answering. */
  reveal: string;
}

export type CheckStep = McqStep | GapStep | TrueFalseStep | OrderStep | PredictStep | RevealStep | StepStep;
export type ChoiceStep = McqStep | PredictStep | StepStep;

/* ===================================================================== format 2
 *
 * Format 2 adds the "teach it several ways" cards around the read cards:
 * a trick, a picture, a short video and a hands-on widget. A lesson that uses any
 * of them declares `format: 2`; a lesson without `format` is format 1 (read cards
 * and checks only) and plays exactly as before.
 *
 * None of these cards are lesson text: they never count towards a section's
 * read-card coverage (validate-checks.mjs), and they never touch mastery.
 *
 * MEDIA RULES (enforced by validate-checks.mjs; online facts by verify-lesson-media.mjs):
 *  - Images come ONLY from (a) Wikimedia Commons files under CC0 / public domain /
 *    CC BY / CC BY-SA, checked on the file page, credited (title, author, licence,
 *    file-page URL) and stored as a copy under public/lesson-media/<lessonId>/
 *    (<= 1000px wide, <= 200 KB; never hotlinked), or (b) Setu-made SVG diagrams
 *    (inline `svg` markup or a .svg file under public/lesson-media/<lessonId>/),
 *    shown as "Setu diagram". Nothing else, ever.
 *  - Videos are YouTube, from a channel on the validator's reputable-education list,
 *    and carry `verified`, which is written ONLY by `npm run verify:media -- --write`
 *    after the oEmbed title and channel matched. Never type a video id from memory:
 *    find it, then verify it.
 *  - A check may refer to the media before it ("Look at the picture…", "In the
 *    video…"), but must still be answerable without it: school networks block
 *    YouTube, and a screen-reader user hears the alt text, not the picture.
 */

/** A short highlighted shortcut, memory trick or common-mistake warning. Authored text, not a lesson slice. */
export interface TrickStep {
  kind: "trick";
  sectionIndex: number;
  /** "shortcut" = a quicker way; "memory" = a way to remember; "mistake" = a trap to avoid. */
  style: "shortcut" | "memory" | "mistake";
  /** Optional heading; defaults to the style's label. */
  title?: string;
  /** Markdown-lite, at most ~60 words. */
  body: string;
  /** Optional Hindi for exactly this card. Display only. */
  hi?: string;
}

export interface MediaCredit {
  /** The Commons file title, e.g. "File:Paint mixing.jpg". */
  title: string;
  author: string;
  /** e.g. "CC BY-SA 4.0", "CC BY 2.0", "CC0", "Public domain". */
  licence: string;
  /** The Commons FILE PAGE (https://commons.wikimedia.org/wiki/File:…), not the image URL. */
  sourceUrl: string;
}

export interface LessonImage {
  /** "photo" / "diagram" = a Wikimedia Commons file; "setu-diagram" = drawn by Setu. */
  kind: "photo" | "diagram" | "setu-diagram";
  /** A local copy: /lesson-media/<lessonId>/<file>. Either `src` or `svg`. */
  src?: string;
  /** Setu diagrams only: inline SVG markup (validated allow-list; themed through .setu-svg classes). */
  svg?: string;
  /** Pixel size of a raster `src` (checked against the file), so the card reserves its space. */
  width?: number;
  height?: number;
  /** What the picture shows, for screen readers. */
  alt: string;
  caption: string;
  /** Required for Commons images; Setu diagrams have none. */
  credit?: MediaCredit;
}

export interface ImageStep {
  kind: "image";
  sectionIndex: number;
  image: LessonImage;
  /** What Setu Didi says on this card (default: the caption). */
  say?: string;
}

export interface YouTubeVideo {
  provider: "youtube";
  /** The 11-character YouTube id. */
  id: string;
  /** Optional clip, in whole seconds. */
  start?: number;
  end?: number;
  /** Length of the whole video, in seconds. */
  duration: number;
  /** Exactly the oEmbed title and author_name. */
  title: string;
  channel: string;
  /**
   * Written by verify-lesson-media.mjs when the oEmbed lookup matched. It records the
   * id, title and channel it checked; the validator rejects it if any of them changes.
   */
  verified: { at: string; method: "oembed"; id: string; title: string; channel: string };
}

export interface VideoStep {
  kind: "video";
  sectionIndex: number;
  video: YouTubeVideo;
  /** A "watch for…" line shown above the player. */
  caption?: string;
  /** What Setu Didi says on this card (default: a short intro naming the video). */
  say?: string;
}

/* ---- widgets: interactive figures ---- */

/** Share a total in a ratio and watch the boxes (the library's ratio explainer). */
export interface RatioBarWidget {
  type: "ratio-bar";
  a: number;
  b: number;
  total: number;
  /** Names for the two parts (default "A" and "B"). */
  labels?: [string, string];
  /** Written before amounts, e.g. "£". */
  unit?: string;
}
export interface FractionBarsWidget {
  type: "fraction-bars";
  numerator: number;
  denominator: number;
}
export interface StatesOfMatterWidget {
  type: "states-of-matter";
  /** 0-100; under 33 is solid, under 66 liquid. */
  temperature?: number;
}
export interface DesignCycleWidget {
  type: "design-cycle";
  /** 0-3: the stage selected at the start. */
  stage?: number;
}
/** Drag one quantity and watch bars (value = per × x + plus) and a sentence update. */
export interface SliderCompareWidget {
  type: "slider-compare";
  slider: { label: string; min: number; max: number; step?: number; start: number };
  bars: { label: string; per: number; plus?: number }[];
  /** Written after each bar's value, e.g. "parts", "ml". */
  unit?: string;
  /** Sentence under the bars: {x} = the slider, {0} {1}… = each bar's value. */
  readout?: string;
}
/** TASK: place a value on a number line (tick positions 0…divisions). */
export interface NumberLineWidget {
  type: "number-line";
  min: number;
  max: number;
  /** Number of equal steps between min and max (2-24). */
  divisions: number;
  /** The tick the student must place the marker on (0…divisions). */
  target: number;
  /** How tick values are written: "fraction" shows k/divisions for 0…1 lines. */
  format?: "integer" | "decimal" | "fraction";
  /** Label every n-th tick (default: every tick when divisions <= 12, else every 5th). */
  labelEvery?: number;
}
/** TASK: tap each item into one of 2-3 groups. */
export interface SortGroupsWidget {
  type: "sort-groups";
  groups: { id: string; label: string }[];
  items: { text: string; group: string }[];
}
/** TASK: tap labels onto numbered hotspots of a picture. */
export interface LabelDiagramWidget {
  type: "label-diagram";
  image: LessonImage;
  /** Hotspot centres as percentages of the picture's width / height. */
  hotspots: { x: number; y: number; label: string }[];
  /** Extra labels that belong nowhere (believable mistakes). */
  distractors?: string[];
}

export type WidgetSpec =
  | RatioBarWidget
  | FractionBarsWidget
  | StatesOfMatterWidget
  | DesignCycleWidget
  | SliderCompareWidget
  | NumberLineWidget
  | SortGroupsWidget
  | LabelDiagramWidget;
export type TaskWidget = NumberLineWidget | SortGroupsWidget | LabelDiagramWidget;

/** A multiple-choice question asked under an explore widget, about what the student saw. */
export interface WidgetQuestion {
  prompt: string;
  options: string[];
  answer: number;
  perOptionFeedback?: (string | null)[];
  explain: string;
}

/* ---- challenges: a real-world problem solved BY USING an explore widget ----
 *
 * Free play stays; the challenge adds a short scenario ("The coach has 12 girls…")
 * that the student solves by moving the widget to the right setting and reading
 * the answer off it. The flow (media.tsx ChallengePanel):
 *  - the scenario, then the ask, open from the start (a student who works it out
 *    in her head is never blocked; a screen-reader user can still answer);
 *  - when the widget reaches `target` it shows a quiet "That's the setting" cue,
 *    but only once the challenge is settled or every hint is open (in many
 *    challenges the answer IS the target value, so an early cue would give it away);
 *  - Check -> right: praise + explain; wrong: a nudge, another go; wrong again: the
 *    worked explanation (and a "Show it on the widget" button);
 *  - "Hint" reveals the hints one at a time.
 * With a challenge AND a question on one card, the challenge comes first and the
 * question opens once it is settled; Continue needs both.
 * Recorded like every other lesson check (lesson-player.tsx): XP once ever
 * (2 = first try with no hint, 1 = otherwise right), never mastery / skillStats,
 * which only the end-of-lesson practice moves.
 *
 * AUTHORING: numbers the widget can actually reach; the answer is exactly what the
 * widget shows at `target` (the validator recomputes it from `reads`); 2-3 hints,
 * each a bit more help, the first never the answer; roles, never a child's name.
 */

/**
 * The setting that solves a challenge. Use only the fields of the widget's type;
 * an omitted field matches any value:
 *  - slider-compare: `x` (a slider value, on its step grid)
 *  - ratio-bar: `a`, `b` (1-9) and / or `total`
 *  - fraction-bars: `numerator` and / or `denominator` (1-12)
 *  - states-of-matter: `phase`
 *  - design-cycle: `stage` (0-3 = A-D)
 */
export interface ChallengeTarget {
  x?: number;
  a?: number;
  b?: number;
  total?: number;
  numerator?: number;
  denominator?: number;
  phase?: "solid" | "liquid" | "gas";
  stage?: number;
}

/**
 * Which number on the widget the answer is, so the validator can recompute it at
 * the target: slider-compare "x" | "bar:<i>" (bar i = per × x + plus);
 * ratio-bar "a" | "b" | "total" | "box" (one box) | "share:a" | "share:b";
 * fraction-bars "numerator" | "denominator" | "decimal" | "percent".
 */
export type ChallengeReads = string;

/** Type a number (a unit typed with it is fine). */
export interface ChallengeNumberAsk {
  prompt: string;
  answer: number;
  /** Shown after the answer box, e.g. "boys", "ml". */
  unit?: string;
  /** Absolute tolerance (default: exact). */
  tolerance?: number;
  /** Required on slider-compare / ratio-bar / fraction-bars. */
  reads?: ChallengeReads;
}

/** Pick one (states-of-matter and design-cycle challenges always ask this way). */
export interface ChallengeChoiceAsk {
  prompt: string;
  /** 3-4 options, shuffled for display (unless keepOrder). */
  options: string[];
  answer: number;
  perOptionFeedback?: (string | null)[];
  /** Show the options as authored, e.g. lettered stages "A: …" to "D: …" that match the widget. */
  keepOrder?: boolean;
}

export type ChallengeAsk = ChallengeNumberAsk | ChallengeChoiceAsk;

export interface WidgetChallenge {
  /** The real-world situation, 1-3 sentences. Setu Didi reads it with the card. */
  scenario: string;
  target: ChallengeTarget;
  ask: ChallengeAsk;
  /** 2-3, progressively more help; the first never gives the answer. */
  hints: string[];
  /** The worked solution, shown once it is settled. */
  explain: string;
  /**
   * Optional Hindi, DISPLAY ONLY (the English answer stays canonical; options are
   * compared by index). Any field left out, or a hints / options list of the wrong
   * length, falls back to the English.
   */
  hi?: { scenario?: string; prompt?: string; unit?: string; options?: string[]; hints?: string[]; explain?: string };
}

export const isChoiceAsk = (a: ChallengeAsk): a is ChallengeChoiceAsk => Array.isArray((a as ChallengeChoiceAsk).options);

export interface WidgetStep {
  kind: "widget";
  sectionIndex: number;
  title: string;
  /** One or two sentences: what to do with it. Also what Setu Didi says (unless `say`). */
  instructions: string;
  widget: WidgetSpec;
  /** Explore widgets only: a real-world problem solved with the widget (gates Continue; comes before `question`). */
  challenge?: WidgetChallenge;
  /** Explore widgets only: the question that gates Continue. */
  question?: WidgetQuestion;
  /** Task widgets only (they ARE the check): shown once it is settled. */
  explain?: string;
  say?: string;
}

export type MediaStep = ImageStep | VideoStep | WidgetStep;
export type LessonStep = ReadStep | CheckStep | TrickStep | MediaStep;

export interface LessonChecks {
  /** Informational (bump it when you rework a lesson); progress does not depend on it. */
  version: number;
  /** 1 (default): read cards + checks. 2: also trick / image / video / widget cards. */
  format?: 1 | 2;
  steps: LessonStep[];
}

export type SubjectChecks = Record<string, LessonChecks>;

const CHECK_KINDS = new Set<LessonStep["kind"]>(["mcq", "gap", "truefalse", "order", "predict", "reveal", "step"]);
const TASK_TYPES = new Set<WidgetSpec["type"]>(["number-line", "sort-groups", "label-diagram"]);

export const isCheck = (s: LessonStep): s is CheckStep => CHECK_KINDS.has(s.kind);
export const isChoice = (s: LessonStep): s is ChoiceStep => s.kind === "mcq" || s.kind === "predict" || s.kind === "step";
export const isTaskWidget = (w: WidgetSpec): w is TaskWidget => TASK_TYPES.has(w.type);
/** An explore widget card that carries a challenge (its outcome is saved under challengeKey). */
export const hasChallenge = (s: LessonStep | undefined): s is WidgetStep & { challenge: WidgetChallenge } =>
  !!s && s.kind === "widget" && !!s.challenge && !isTaskWidget(s.widget);
/** The step's own outcome (a check, a task widget, a widget's question) gates Continue. */
export const needsOutcome = (s: LessonStep): boolean =>
  isCheck(s) || (s.kind === "widget" && (isTaskWidget(s.widget) || !!s.question));
/** Blocks Continue until settled: every check, a task widget, and a widget that asks a question or sets a challenge. */
export const isGated = (s: LessonStep): boolean => needsOutcome(s) || hasChallenge(s);
/** Saved-progress key of a step's challenge (its own slot, next to the step's question). */
export const challengeKey = (stepKey: string): string => `${stepKey}:challenge`;
