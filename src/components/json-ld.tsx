/**
 * Structured data for search engines, as a JSON-LD script. Built from Setu's own
 * content only, with honest fields: no ratings, reviews, user counts or results.
 *
 * "<", ">" and "&" are written as JSON unicode escapes (backslash, "u", four hex digits),
 * which the parser reads back as the same character, so no string in it can close the
 * script tag or open a comment. The line and paragraph separators (code points 2028 and
 * 2029) are escaped too: older JavaScript parsers treat them as line breaks in a string.
 */
const ESCAPED = new Set([0x3c, 0x3e, 0x26, 0x2028, 0x2029]);

export function jsonLdText(data: unknown): string {
  let out = "";
  for (const ch of JSON.stringify(data) ?? "null") {
    const code = ch.charCodeAt(0);
    out += ESCAPED.has(code) ? `\\u${code.toString(16).padStart(4, "0")}` : ch;
  }
  return out;
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(data) }} />;
}
