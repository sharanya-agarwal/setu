/**
 * Reading comfort: supports any child can switch on. Bigger text, wider spacing, a
 * line-focus ruler, read-aloud with the word highlighted, and text in shorter chunks.
 *
 * These are offered to every child and are never presented as being for a condition.
 * Nothing here detects, scores or labels anything. The settings are saved per child
 * (in their profile, and cached on the device so they apply offline and at once).
 *
 * The one fact kept for the teacher-only note (src/lib/gentle-note.ts) is whether
 * read-aloud was used on a practice question when the child answered it. That is
 * only kept when a parent has said yes to it (the "readingNote" consent feature).
 */

export type ComfortSize = "normal" | "large" | "larger";
export type ComfortSpacing = "normal" | "wide" | "wider";

export interface ReadingComfort {
  size: ComfortSize;
  spacing: ComfortSpacing;
  /** A band that follows the finger or pointer and dims the lines around it. */
  lineFocus: boolean;
  /** Read each lesson card and practice question aloud as it appears. */
  autoRead: boolean;
  /** While reading aloud, highlight the word being spoken. */
  highlight: boolean;
  /** Show lesson text one sentence per line, with room between. */
  chunks: boolean;
}

export const DEFAULT_COMFORT: ReadingComfort = {
  size: "normal",
  spacing: "normal",
  lineFocus: false,
  autoRead: false,
  highlight: true,
  chunks: false,
};

const SIZES: ComfortSize[] = ["normal", "large", "larger"];
const SPACINGS: ComfortSpacing[] = ["normal", "wide", "wider"];

/** Anything stored or sent, made safe: unknown values fall back to the default. */
export function cleanComfort(raw: unknown): ReadingComfort {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const bool = (k: keyof ReadingComfort) => (typeof r[k] === "boolean" ? (r[k] as boolean) : (DEFAULT_COMFORT[k] as boolean));
  return {
    size: SIZES.includes(r.size as ComfortSize) ? (r.size as ComfortSize) : DEFAULT_COMFORT.size,
    spacing: SPACINGS.includes(r.spacing as ComfortSpacing) ? (r.spacing as ComfortSpacing) : DEFAULT_COMFORT.spacing,
    lineFocus: bool("lineFocus"),
    autoRead: bool("autoRead"),
    highlight: bool("highlight"),
    chunks: bool("chunks"),
  };
}

export function sameComfort(a: ReadingComfort, b: ReadingComfort): boolean {
  return (Object.keys(DEFAULT_COMFORT) as (keyof ReadingComfort)[]).every((k) => a[k] === b[k]);
}

/**
 * CSS variables the stylesheet reads (globals.css, "Reading comfort"). Size scales the
 * root font, so every rem-based size grows together, like the phone's own text size.
 * Letter spacing is skipped for Hindi in CSS: Devanagari conjuncts break when spaced.
 */
export function comfortVars(c: ReadingComfort): Record<string, string> {
  const scale = c.size === "larger" ? "1.3" : c.size === "large" ? "1.15" : "1";
  const letter = c.spacing === "wider" ? "0.08em" : c.spacing === "wide" ? "0.04em" : "0";
  const word = c.spacing === "wider" ? "0.3em" : c.spacing === "wide" ? "0.15em" : "0";
  const line = c.spacing === "wider" ? "2.1" : c.spacing === "wide" ? "1.9" : "1.65";
  return { "--rc-scale": scale, "--rc-letter": letter, "--rc-word": word, "--rc-line": line };
}

/** Device cache key: one per signed-in child, so a shared phone keeps each child's own settings. */
export function comfortStorageKey(userId: string | null | undefined): string {
  return `setu.comfort.${userId ?? "guest"}`;
}

export function readCachedComfort(userId: string | null | undefined): ReadingComfort | null {
  try {
    const raw = window.localStorage.getItem(comfortStorageKey(userId));
    return raw ? cleanComfort(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function writeCachedComfort(userId: string | null | undefined, c: ReadingComfort): void {
  try {
    window.localStorage.setItem(comfortStorageKey(userId), JSON.stringify(c));
  } catch {
    /* storage blocked: the profile copy still holds it */
  }
}

// ---------- was read-aloud used on this question? ----------

/**
 * Practice questions the child had read aloud on this visit (question id -> time).
 * Kept in memory only; the store reads it when the answer is recorded.
 */
const readAloudAt = new Map<string, number>();
/** How long after a question was read aloud the answer still counts as "with read-aloud". */
const READ_ALOUD_WINDOW_MS = 30 * 60_000;

export function noteReadAloud(questionId: string): void {
  if (!questionId) return;
  readAloudAt.set(questionId, Date.now());
  if (readAloudAt.size > 200) {
    const oldest = readAloudAt.keys().next().value;
    if (oldest !== undefined) readAloudAt.delete(oldest);
  }
}

export function wasReadAloud(questionId: string, now: number = Date.now()): boolean {
  const at = readAloudAt.get(questionId);
  return at !== undefined && now - at <= READ_ALOUD_WINDOW_MS;
}

/** Newest-last list of answer facts kept per child, capped so a profile stays small. */
export const READING_ATTEMPTS_CAP = 200;
