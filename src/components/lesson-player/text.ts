import { isCheck, type CheckStep, type GapStep, type LessonStep, type ReadStep, type TrickStep } from "./types";

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

/**
 * A stable key for a step: a hash of its content. Saved progress (position,
 * answered checks, XP already paid) is keyed on this, not on the step's index,
 * so inserting or editing a step never shifts another step's saved state.
 * Duplicate steps are rejected by the validator, so keys are unique per lesson.
 *
 * A widget card's `challenge` is left OUT of the hash. Challenges were added to
 * cards that were already live; hashing them would give those cards new keys, so a
 * returning student would lose the card's saved answer and resume position, and its
 * question would pay XP a second time. The challenge keeps its own saved slot under
 * challengeKey(stepKey), so nothing collides; editing a challenge keeps its outcome.
 * (scripts/validate-checks.mjs uses the same signature for its duplicate check.)
 */
export function stepKey(step: LessonStep): string {
  let keyed: unknown = step;
  if (step.kind === "widget" && "challenge" in step) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { challenge: _challenge, ...rest } = step;
    keyed = rest;
  }
  const s = JSON.stringify(keyed);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

/**
 * Hindi text for a read card, or null to show the English chunk.
 *
 * Read cards are slices of the ENGLISH section, and Hindi packs translate whole
 * sections, so there is no chunk-level Hindi to look up. Two ways a match exists:
 *  1. the card carries its own hand-authored `hi`; or
 *  2. the card is made of whole English paragraphs, and the Hindi section has
 *     the same number of paragraphs — then the same paragraphs are the match.
 * Anything else (a card that splits a paragraph, a pack with a different
 * paragraph count) shows the English chunk rather than a mismatched translation.
 */
export function hindiForRead(step: ReadStep, enSectionBody: string, hiSectionBody: string | undefined): string | null {
  if (step.hi && step.hi.trim()) return step.hi;
  if (!hiSectionBody || !hiSectionBody.trim() || hiSectionBody === enSectionBody) return null;
  const enParas = enSectionBody.split(/\n\n+/).map(norm);
  const hiParas = hiSectionBody.split(/\n\n+/);
  if (enParas.length !== hiParas.length) return null;
  const parts = step.body.split(/\n\n+/).map(norm);
  const start = enParas.indexOf(parts[0]);
  if (start < 0) return null;
  for (let k = 0; k < parts.length; k++) if (enParas[start + k] !== parts[k]) return null;
  return hiParas.slice(start, start + parts.length).join("\n\n");
}

/** Strip markdown-lite so answers compare and speech reads cleanly. */
export function plain(s: string): string {
  return s
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Lower-case, collapse spaces, drop spaces around : and /, drop a trailing full stop
 * and currency signs, and read a bare "3 to 5" as the ratio "3:5" (so every ratio gap
 * accepts both forms without listing them).
 */
function normAnswer(s: string): string {
  return plain(s)
    .toLowerCase()
    .replace(/[£$€₹]/g, "")
    .replace(/\s*([:/])\s*/g, "$1")
    .replace(/[.!]+$/, "")
    .replace(/^["'“”]+|["'“”]+$/g, "")
    .trim()
    .replace(/^(\d+)\s+to\s+(\d+)$/, "$1:$2");
}

function asNumber(s: string): number | null {
  const t = normAnswer(s).replace(/,/g, "");
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  return parseFloat(t);
}

/**
 * Unit words a student may type along with the answer. Kept to units and
 * currency names: stripping arbitrary words would let "not 8" pass as 8.
 */
const UNIT_WORDS = new Set([
  "pound", "pounds", "p", "pence", "penny", "rupee", "rupees", "rs", "inr", "dollar", "dollars", "euro", "euros", "cent", "cents",
  "mm", "cm", "m", "km", "metre", "metres", "meter", "meters", "centimetre", "centimetres", "kilometre", "kilometres",
  "g", "kg", "gram", "grams", "kilogram", "kilograms", "ml", "l", "litre", "litres", "liter", "liters",
  "s", "sec", "secs", "second", "seconds", "min", "mins", "minute", "minutes", "h", "hr", "hrs", "hour", "hours",
  "day", "days", "degree", "degrees", "percent", "%",
]);

/** The words written right around the ___ in the prompt ("___ boxes", "£___"): typing them too is fine. */
function promptUnitWords(prompt: string): Set<string> {
  const out = new Set<string>();
  const m = prompt.match(/^([\s\S]*?)_{3,}([\s\S]*)$/);
  if (!m) return out;
  const before = normAnswer(m[1]).split(" ").filter(Boolean).slice(-1);
  const after = normAnswer(m[2]).split(" ").filter(Boolean).slice(0, 2);
  for (const w of [...before, ...after]) {
    const clean = w.replace(/[^a-z%]/g, "");
    if (clean) out.add(clean);
  }
  return out;
}

/** "8 boxes" -> "8", "rs 18" -> "18": peel unit words off either end. */
function stripUnits(given: string, allowed: Set<string>): string {
  const words = normAnswer(given).split(" ").filter(Boolean);
  const isUnit = (w: string) => {
    const clean = w.replace(/[^a-z%]/g, "");
    return !!clean && clean === w.replace(/[.,]$/, "") && (UNIT_WORDS.has(clean) || allowed.has(clean));
  };
  while (words.length > 1 && isUnit(words[words.length - 1])) words.pop();
  while (words.length > 1 && isUnit(words[0])) words.shift();
  return words.join(" ");
}

function matches(step: GapStep, given: string): boolean {
  const g = normAnswer(given);
  if (!g) return false;
  const gn = asNumber(given);
  const tol = step.tolerance ?? 1e-9;
  return step.accepted.some((a) => {
    const an = asNumber(a);
    if (an !== null && gn !== null) return Math.abs(an - gn) <= tol;
    return normAnswer(a) === g;
  });
}

export function gapCorrect(step: GapStep, given: string): boolean {
  if (matches(step, given)) return true;
  // Second pass: the right answer with its unit typed in is still the right answer.
  const stripped = stripUnits(given, promptUnitWords(step.prompt));
  return stripped !== normAnswer(given) && matches(step, stripped);
}

/** Read-aloud phrases that must follow the interface language. */
export interface SpeechLabels {
  trueOrFalse: string;
  /** Said between the parts of a ratio, so "7:5" is not read out as a clock time. */
  ratioTo: string;
  /** Heading said for a trick card without its own title. */
  trick: Record<TrickStep["style"], string>;
  /** Spoken intro for a video card: {title} and {channel} are filled in. */
  videoIntro: string;
  /** Said before a widget challenge's scenario. */
  challenge?: string;
}

/** "Intro to ratios | Ratios | Khan Academy" -> "Intro to ratios": the part before the first separator. */
export function shortVideoTitle(title: string): string {
  return title.split(/\s[|–—-]\s/)[0].trim() || title;
}

/**
 * What Setu Didi reads for the current card. `order` is the on-screen order of a
 * choice check's options: speech follows the screen, never the authored order
 * (the authored order would give away which option the author wrote first).
 */
export function speakable(
  step: LessonStep | undefined,
  title: string | undefined,
  readBody: string | undefined,
  order: number[] | undefined,
  labels: SpeechLabels
): string[] {
  if (!step) return [];
  const say = (s: string) => s.replace(/(\d)\s*:\s*(\d)/g, `$1 ${labels.ratioTo} $2`);
  switch (step.kind) {
    case "read": {
      const out: string[] = [];
      if (title) out.push(title);
      out.push(readBody ?? step.body);
      return out.map(say);
    }
    // Trick, picture, video and widget cards: a short spoken caption, never the
    // whole card (a widget's question waits, like any check).
    case "trick":
      return [title ?? step.title ?? labels.trick[step.style], readBody ?? step.body].map(say);
    case "image":
      return [step.say ?? step.image.caption].map(say);
    case "video": {
      const intro = labels.videoIntro
        .replace("{title}", shortVideoTitle(step.video.title))
        .replace("{channel}", step.video.channel);
      return (step.say ? [step.say] : step.caption ? [intro, step.caption] : [intro]).map(say);
    }
    case "widget": {
      // A challenge's scenario is read with the card (readBody carries it in the display
      // language); its question waits for the student, like any check.
      const out = [step.title, step.say ?? step.instructions];
      if (step.challenge) {
        if (labels.challenge) out.push(labels.challenge);
        out.push(readBody ?? step.challenge.scenario);
      }
      return out.map(say);
    }
  }
  if (!isCheck(step)) return [];
  return checkSpeech(step, order, labels).map(say);
}

/** End each option with a full stop so the voice pauses between them (and "7:5" is not run into the next one). */
const asItem = (s: string) => (/[.!?]$/.test(s.trim()) ? s : `${s}.`);

function checkSpeech(step: CheckStep, order: number[] | undefined, labels: SpeechLabels): string[] {
  switch (step.kind) {
    case "mcq":
    case "predict":
    case "step": {
      const idx = order && order.length === step.options.length ? order : step.options.map((_, i) => i);
      return [step.prompt.replace(/_{3,}/g, "blank"), ...idx.map((i) => asItem(step.options[i]))];
    }
    case "gap":
      return [step.prompt.replace(/_{3,}/g, "blank")];
    case "truefalse":
      return [labels.trueOrFalse, step.statement];
    case "order":
      return [step.prompt];
    case "reveal":
      return [step.prompt];
  }
}
