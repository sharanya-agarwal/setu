/**
 * Setu Didi's voice: the parts the server (/api/tts) and the browser (voice.ts)
 * both need. No Node or DOM APIs here.
 */

/** Every voice the Orpheus model on Groq offers. The server refuses anything else. */
export const TTS_VOICES = ["hannah", "diana", "autumn", "austin", "daniel", "troy"] as const;
export type TtsVoice = (typeof TTS_VOICES)[number];

/** The voices offered for Setu Didi in Settings: she is a woman, so the three female ones. */
export const SETU_DIDI_VOICES: { id: TtsVoice; label: string; labelHi: string; note: string; noteHi: string }[] = [
  { id: "hannah", label: "Hannah", labelHi: "हैना", note: "Warm and calm", noteHi: "गर्मजोशी भरी और शांत" },
  { id: "diana", label: "Diana", labelHi: "डायना", note: "Bright and clear", noteHi: "साफ़ और चहकती" },
  { id: "autumn", label: "Autumn", labelHi: "ऑटम", note: "Soft and gentle", noteHi: "धीमी और कोमल" },
];

/** What the picker shows as chosen when the student has not picked (the server default is SETU_DIDI_VOICE, "hannah"). */
export const DEFAULT_SETU_DIDI_VOICE: TtsVoice = "hannah";

export function isTtsVoice(v: unknown): v is TtsVoice {
  return typeof v === "string" && (TTS_VOICES as readonly string[]).includes(v);
}

/** Longest text one /api/tts call accepts. */
export const TTS_MAX_CHARS = 600;
/** Longest text Orpheus accepts in one request (Groq's documented limit is 200 characters). */
export const ORPHEUS_MAX_CHARS = 200;

/** Speed a student can choose in Settings. 1 is normal. */
export const VOICE_RATE_MIN = 0.8;
export const VOICE_RATE_MAX = 1.25;
export const VOICE_RATES: { value: number; label: string; labelHi: string }[] = [
  { value: 0.85, label: "Slower", labelHi: "धीमी" },
  { value: 1, label: "Normal", labelHi: "सामान्य" },
  { value: 1.15, label: "Faster", labelHi: "तेज़" },
];

export function clampRate(r: unknown): number {
  const n = typeof r === "number" && Number.isFinite(r) ? r : 1;
  return Math.min(VOICE_RATE_MAX, Math.max(VOICE_RATE_MIN, n));
}

/**
 * Text as it should be spoken: markdown-lite markers gone, control characters gone,
 * whitespace collapsed. Square brackets are removed too, because Orpheus reads
 * "[whisper]" as a stage direction, and lesson text should never steer the voice.
 */
export function speakableText(s: string): string {
  return s
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    // Comparisons are maths, so say them rather than dropping them with the brackets below.
    .replace(/\s*<=\s*/g, " less than or equal to ")
    .replace(/\s*>=\s*/g, " greater than or equal to ")
    .replace(/\s+<\s+/g, " less than ")
    .replace(/\s+>\s+/g, " greater than ")
    .replace(/[[\]{}<>]/g, " ")
    // eslint-disable-next-line no-control-regex -- stripping control characters on purpose
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Break text into sentences (the unit सेतु दीदी reads and highlights). */
export function splitSentences(s: string): string[] {
  return speakableText(s)
    .split(/(?<=[.!?।])\s+/)
    .map((x) => x.trim())
    .filter(Boolean);
}

/**
 * Cut text into pieces no longer than `max`, breaking at the most natural place
 * available: sentence ends, then clause marks, then spaces, and only as a last resort
 * mid-word. Used by the server (Orpheus takes 200 characters a request) and by the
 * browser (Chrome stops reading very long utterances).
 */
export function chunkText(text: string, max: number = ORPHEUS_MAX_CHARS): string[] {
  const out: string[] = [];
  const push = (s: string) => {
    const t = s.trim();
    if (t) out.push(t);
  };
  const cut = (s: string, seps: RegExp[]): void => {
    if (s.length <= max) return push(s);
    const [sep, ...rest] = seps;
    if (!sep) {
      for (let i = 0; i < s.length; i += max) push(s.slice(i, i + max));
      return;
    }
    const parts = s.split(sep).filter((p) => p.trim());
    if (parts.length <= 1) return cut(s, rest);
    let cur = "";
    for (const p of parts) {
      const next = cur ? `${cur} ${p.trim()}` : p.trim();
      if (next.length <= max) cur = next;
      else {
        if (cur) push(cur);
        if (p.trim().length > max) {
          cut(p.trim(), rest);
          cur = "";
        } else cur = p.trim();
      }
    }
    if (cur) cut(cur, rest);
  };
  cut(text.trim(), [/(?<=[.!?।])\s+/, /(?<=[,;:])\s+|\s+(?=[-–—]\s)/, /\s+/]);
  return out;
}
