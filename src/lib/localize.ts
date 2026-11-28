import type { Lesson, Question, Unit, VocabEntry } from "./types";

/**
 * Hindi lesson content.
 *
 * The i18n layer in i18n.tsx translates the INTERFACE — buttons, nav, headings.
 * Lesson content is a different problem: it lives in src/content as data, it is
 * three million characters long, and it has to stay in lockstep with the English
 * original because the English original is what gets marked.
 *
 * THE RULE THAT MATTERS: translation is display-only.
 *
 * A question's `answer` is the canonical value. marking.ts marks assigned papers
 * and live-class answers SERVER-side by comparing what the student submitted
 * against that English `answer`. So if a Hindi student picked a Hindi option and
 * we submitted the Hindi string, every answer they ever gave would be marked
 * wrong — silently, and only for Hindi users.
 *
 * So `choices` always stays English and is what gets submitted; the Hindi labels
 * ride alongside in `choicesDisplay`, and the option list renders those. Nothing
 * downstream of the click ever sees Hindi, and the marking path is byte-identical
 * in both languages.
 *
 * The one place Hindi does reach the marker is `acceptable`, for free-text
 * questions, where a student typing the Hindi word genuinely should be right.
 * Appending to `acceptable` only ever widens what is accepted, so English keeps
 * working untouched.
 */

// ---------------------------------------------------------------- pack shape

export interface HiQuestion {
  prompt?: string;
  /** Positional, parallel to the English `choices`. Display only — never submitted. */
  choices?: string[];
  /**
   * Three, in the same ladder order as the English. Typed as a plain array
   * rather than a 3-tuple because these are loaded from JSON, and TypeScript
   * infers a JSON array as string[] — a tuple here makes every pack fail to
   * type-check. The length is enforced at runtime in localizeQuestion and
   * mechanically by scripts/hi-validate.mjs.
   */
  hints?: string[];
  explanation?: string;
  misconception?: string;
  /** Extra answers to accept from a student typing in Hindi. Widens, never replaces. */
  acceptable?: string[];
}

export interface HiLesson {
  title?: string;
  objectives?: string[];
  /** Positional, parallel to the English `sections`. */
  sections?: { title?: string; body?: string }[];
  /** Positional, parallel to the English `vocabulary`. */
  vocabulary?: { term?: string; definition?: string }[];
  /** Keyed by question id ("q1"…), which is unique within a lesson. */
  questions?: Record<string, HiQuestion>;
}

export interface HiUnit {
  title?: string;
  description?: string;
}

export interface HiPack {
  units?: Record<string, HiUnit>;
  lessons?: Record<string, HiLesson>;
  /**
   * Display labels for skill tags, keyed by the canonical English tag.
   *
   * `skill` is a key: mastery, the mistake notebook and the revision queue are
   * all stored against it, so translating the value itself would give a student
   * two separate mastery records for one skill depending on the language their
   * interface happened to be in. This maps the key to something readable instead,
   * and only where it is shown.
   */
  skills?: Record<string, string>;
}

// ------------------------------------------------------------ localized view

export type LocalizedQuestion = Question & {
  /** Hindi option labels, positional with `choices`. Render these; submit `choices`. */
  choicesDisplay?: string[];
};

export type LocalizedLesson = Omit<Lesson, "questions"> & { questions: LocalizedQuestion[] };

/**
 * Only take the translation when there is one. A half-translated pack should
 * show Hindi where it exists and English everywhere else, rather than blanks —
 * a missing string is a gap in the translation, not a gap in the lesson.
 */
const pick = (hi: string | undefined, en: string): string => (hi && hi.trim() ? hi : en);

/**
 * One question, for display.
 *
 * Exported because the practice flow shuffles and orders the ENGLISH questions
 * once, when the lesson opens, and keeps that order for the whole session. If it
 * localized the array instead, the pack arriving mid-lesson would produce a new
 * array, re-run the shuffle, and move the questions under the student's hands.
 * So the order is fixed in English and each question is translated as it is
 * rendered.
 */
export function localizeQuestionFor(
  q: Question,
  lessonId: string,
  pack: HiPack | null | undefined
): LocalizedQuestion {
  return localizeQuestion(q, pack?.lessons?.[lessonId]?.questions?.[q.id]);
}

function localizeQuestion(q: Question, hi: HiQuestion | undefined): LocalizedQuestion {
  if (!hi) return q;

  const out: LocalizedQuestion = {
    ...q,
    prompt: pick(hi.prompt, q.prompt),
    explanation: pick(hi.explanation, q.explanation),
    // id, type, skill, difficulty and answer are deliberately untouched: they are
    // keys and canonical values, not prose. Translating `skill` would fork every
    // student's mastery record by interface language.
  };

  if (hi.hints && hi.hints.length === 3) {
    out.hints = [pick(hi.hints[0], q.hints[0]), pick(hi.hints[1], q.hints[1]), pick(hi.hints[2], q.hints[2])];
  }

  if (q.misconception && hi.misconception) out.misconception = hi.misconception;

  // Display labels only, and only when the count matches — a mismatched list
  // would pair option 2's label with option 3's value.
  if (q.choices && hi.choices && hi.choices.length === q.choices.length) {
    out.choicesDisplay = q.choices.map((en, i) => pick(hi.choices?.[i], en));
  }

  // Widen what a free-text answer will accept. Never narrows it.
  if (hi.acceptable?.length) {
    out.acceptable = [...(q.acceptable ?? []), ...hi.acceptable];
  }

  return out;
}

export function localizeLesson(lesson: Lesson, pack: HiPack | null | undefined): LocalizedLesson {
  const hi = pack?.lessons?.[lesson.id];
  if (!hi) return lesson;

  const sections = hi.sections
    ? lesson.sections.map((sec, i) => ({
        ...sec,
        title: pick(hi.sections?.[i]?.title, sec.title),
        body: pick(hi.sections?.[i]?.body, sec.body),
      }))
    : lesson.sections;

  const vocabulary: VocabEntry[] | undefined =
    lesson.vocabulary && hi.vocabulary
      ? lesson.vocabulary.map((v, i) => ({
          term: pick(hi.vocabulary?.[i]?.term, v.term),
          definition: pick(hi.vocabulary?.[i]?.definition, v.definition),
        }))
      : lesson.vocabulary;

  return {
    ...lesson,
    title: pick(hi.title, lesson.title),
    objectives:
      hi.objectives && hi.objectives.length === lesson.objectives.length
        ? lesson.objectives.map((o, i) => pick(hi.objectives?.[i], o))
        : lesson.objectives,
    sections,
    vocabulary,
    questions: lesson.questions.map((q) => localizeQuestion(q, hi.questions?.[q.id])),
  };
}

export function localizeUnit(unit: Unit, pack: HiPack | null | undefined): Unit {
  const hi = pack?.units?.[unit.id];
  if (!hi) return unit;
  return { ...unit, title: pick(hi.title, unit.title), description: pick(hi.description, unit.description) };
}

/**
 * A unit plus its lessons' TITLES, for browse and listing screens.
 *
 * Deliberately shallow. A subject page shows a dozen units and fifty lesson
 * names; running the full localizeLesson over every one of them would translate
 * hundreds of section bodies and question explanations that are never rendered.
 * The titles are all a listing needs, and the lesson view does the deep work
 * when the student actually opens something.
 */
export function localizeUnitTitles(unit: Unit, pack: HiPack | null | undefined): Unit {
  if (!pack) return unit;
  const out = localizeUnit(unit, pack);
  const lessons = unit.lessons.map((l) => {
    const t = pack.lessons?.[l.id]?.title;
    return t && t.trim() ? { ...l, title: t } : l;
  });
  return { ...out, lessons };
}

/** How much of a subject actually has Hindi — used to decide whether to offer it. */
export function packCoverage(pack: HiPack | null | undefined): { units: number; lessons: number } {
  return {
    units: Object.keys(pack?.units ?? {}).length,
    lessons: Object.keys(pack?.lessons ?? {}).length,
  };
}

/** The Hindi label for a skill tag, falling back to the English tag itself. */
export function skillLabel(skill: string, pack: HiPack | null | undefined): string {
  return pack?.skills?.[skill] ?? skill;
}
