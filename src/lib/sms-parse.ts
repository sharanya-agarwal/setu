/**
 * Reading a parent's SMS reply such as "1 B".
 *
 * Kept free of imports so scripts/test-sms.mjs can load it directly with Node.
 *
 * Accepted (case and spacing do not matter):
 *   "1 B"   "1b"   "1-B"   "1.b"   "Q1 B"   "१ B" (Devanagari digit)
 *   "1 B ASHA"  (a name after the answer: for a phone shared by two children)
 * Anything else is "format": the sender gets a help reply and nothing is recorded.
 */

export type SmsParse =
  | { ok: true; question: number; option: string; name: string | null }
  | { ok: false; reason: "empty" | "help" | "format" };

const DEVANAGARI_DIGITS = "०१२३४५६७८९";

export function normaliseSms(body: string): string {
  let s = String(body ?? "").normalize("NFC");
  s = s.replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)));
  return s.trim().replace(/\s+/g, " ").toUpperCase();
}

export function parseSmsReply(body: string): SmsParse {
  const s = normaliseSms(body);
  if (!s) return { ok: false, reason: "empty" };
  if (/^(HELP|MADAD|मदद|\?)$/.test(s)) return { ok: false, reason: "help" };
  const m = /^(?:Q\s*)?(\d{1,2})\s*[-.,:)]?\s*([A-D])(?![A-Z])(?:[\s.,:-]+([A-Zऀ-ॿ]{2,30}))?[\s.!]*$/.exec(s);
  if (!m) return { ok: false, reason: "format" };
  const question = Number(m[1]);
  if (!Number.isInteger(question) || question < 1) return { ok: false, reason: "format" };
  return { ok: true, question, option: m[2], name: m[3] ?? null };
}

/** The child's first name for matching "1 B ASHA": the name before any space or "(". */
export function firstNameKey(name: string): string {
  return String(name ?? "")
    .split(/[\s(]/)[0]
    .normalize("NFC")
    .toUpperCase();
}
