import type { Lang } from "@/lib/i18n";
import { gapCorrect } from "./text";
import { isChoiceAsk, type ChallengeNumberAsk, type ChallengeTarget, type WidgetChallenge, type WidgetSpec } from "./types";

/**
 * Challenge logic (types.ts has the format, media.tsx the card): what an explore
 * widget is currently set to, whether that is the challenge's target, the widget
 * spec that starts AT the target ("Show it on the widget"), the display text in
 * the student's language, and marking a typed answer.
 *
 * scripts/validate-checks.mjs (challengeValue) recomputes `ask.reads` at the
 * target with the same formulas as the widgets; change them together.
 */

/** What an explore widget reports as it moves (only its own fields are set). */
export interface WidgetSetting {
  x?: number;
  a?: number;
  b?: number;
  total?: number;
  numerator?: number;
  denominator?: number;
  temperature?: number;
  phase?: "solid" | "liquid" | "gas";
  stage?: number;
}

const TARGET_FIELDS: (keyof ChallengeTarget)[] = ["x", "a", "b", "total", "numerator", "denominator", "phase", "stage"];

/** True when every field the target names matches the widget (an omitted field matches anything). */
export function atTarget(setting: WidgetSetting | null, target: ChallengeTarget): boolean {
  if (!setting) return false;
  let named = 0;
  for (const f of TARGET_FIELDS) {
    const want = target[f];
    if (want === undefined) continue;
    named++;
    const have = setting[f];
    if (typeof want === "number") {
      if (typeof have !== "number" || Math.abs(have - want) > 1e-9) return false;
    } else if (have !== want) return false;
  }
  return named > 0;
}

/** Middle of each state's band on the states-of-matter slider (solid < 33 <= liquid < 66 <= gas). */
const PHASE_TEMP = { solid: 15, liquid: 50, gas: 85 } as const;

/** The same widget, starting at the target (fields the target leaves out keep the authored start). */
export function specAtTarget(spec: WidgetSpec, target: ChallengeTarget): WidgetSpec {
  switch (spec.type) {
    case "slider-compare":
      return target.x === undefined ? spec : { ...spec, slider: { ...spec.slider, start: target.x } };
    case "ratio-bar": {
      const a = target.a ?? spec.a;
      const b = target.b ?? spec.b;
      return { ...spec, a, b, total: Math.max(target.total ?? spec.total, a + b) };
    }
    case "fraction-bars": {
      const denominator = target.denominator ?? spec.denominator;
      return { ...spec, denominator, numerator: Math.min(target.numerator ?? spec.numerator, denominator) };
    }
    case "states-of-matter":
      return target.phase ? { ...spec, temperature: PHASE_TEMP[target.phase] } : spec;
    case "design-cycle":
      return target.stage === undefined ? spec : { ...spec, stage: target.stage };
    default:
      return spec;
  }
}

/** The challenge as shown: Hindi where the card has it, field by field, else the English. */
export interface ChallengeView {
  scenario: string;
  prompt: string;
  unit?: string;
  options?: string[];
  hints: string[];
  explain: string;
}

export function challengeView(ch: WidgetChallenge, lang: Lang): ChallengeView {
  const choice = isChoiceAsk(ch.ask) ? ch.ask : null;
  const en: ChallengeView = {
    scenario: ch.scenario,
    prompt: ch.ask.prompt,
    unit: choice ? undefined : (ch.ask as ChallengeNumberAsk).unit,
    options: choice?.options,
    hints: ch.hints,
    explain: ch.explain,
  };
  const hi = lang === "hi" ? ch.hi : undefined;
  if (!hi) return en;
  const text = (v: string | undefined, fallback: string) => (typeof v === "string" && v.trim() ? v : fallback);
  const list = (v: string[] | undefined, fallback: string[] | undefined) =>
    fallback && Array.isArray(v) && v.length === fallback.length && v.every((s) => typeof s === "string" && s.trim()) ? v : fallback;
  return {
    scenario: text(hi.scenario, en.scenario),
    prompt: text(hi.prompt, en.prompt),
    unit: en.unit === undefined ? undefined : text(hi.unit, en.unit),
    options: list(hi.options, en.options),
    hints: list(hi.hints, en.hints) ?? en.hints,
    explain: text(hi.explain, en.explain),
  };
}

/**
 * Other ways to type a unit, by the unit's lower-case form: symbols as words, and
 * the everyday word for a compound unit ("t CO2e" -> "tonnes").
 */
const UNIT_ALIASES: Record<string, string[]> = {
  "ω": ["ohms", "ohm"],
  "°c": ["degrees c", "degree c", "deg c", "degrees", "degree", "c"],
  "°f": ["degrees f", "degree f", "deg f", "degrees", "degree", "f"],
  "°": ["degrees", "degree", "deg"],
  "t co2e": ["tonnes co2e", "tonnes", "tonne", "tons", "ton", "t"],
};

/** cm³ and cm3, m² and m2 are the same thing typed two ways. */
const plainPowers = (s: string) => s.replace(/³/g, "3").replace(/²/g, "2");

/** A typed answer: numeric, with the ask's tolerance; the unit (English or Hindi) may be typed with it. */
export function numberAnswerCorrect(ask: ChallengeNumberAsk, given: string, shownUnit?: string): boolean {
  const unitWords = [ask.unit, shownUnit].filter(Boolean).join(" ");
  // Devanagari digits read as digits; "8 400" (a space, no-break or thin space between
  // digit groups, the way the scenarios write big numbers) reads as 8400.
  // NFC on both sides: Devanagari nukta letters (ड़) can be typed composed or not.
  let text = plainPowers(given.normalize("NFC").replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966)))
    .trim()
    .replace(/(\d)[\s\u00a0\u2009\u202f](?=\d{3}(?!\d))/g, "$1");
  // A unit shown on screen (English or Hindi), or a common way of writing it, typed after
  // the number is dropped (gapCorrect only knows Latin unit words). Longest first, once.
  const units = new Set<string>();
  for (const raw of [shownUnit, ask.unit]) {
    const lower = raw?.normalize("NFC").toLowerCase().trim();
    if (!lower) continue;
    units.add(plainPowers(lower));
    for (const alias of UNIT_ALIASES[lower] ?? []) units.add(alias);
  }
  for (const u of [...units].sort((p, q) => q.length - p.length)) {
    if (text.length > u.length && text.toLowerCase().endsWith(u)) {
      text = text.slice(0, -u.length).trim();
      break;
    }
  }
  // ".11" is 0.11.
  text = text.replace(/^(-?)\.(?=\d)/, (_m, sign: string) => `${sign}0.`);
  return gapCorrect(
    { kind: "gap", sectionIndex: 0, explain: "", prompt: `___ ${unitWords}`.trim(), accepted: [String(ask.answer)], tolerance: ask.tolerance },
    text
  );
}
