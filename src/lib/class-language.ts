/**
 * The two languages of a classroom: the one lessons are taught in, and the one most
 * children speak at home. Setu works for any classroom where these differ, anywhere.
 * Both are free text; the lists below are only examples to tap, from several continents.
 */
export const HOME_LANGUAGE_EXAMPLES = [
  "Gondi",
  "Halbi",
  "Bengali",
  "Santali",
  "Swahili",
  "Hausa",
  "Quechua",
  "Aymara",
  "Tagalog",
  "Cebuano",
  "Arabic",
  "Spanish",
] as const;

export const TEACHING_LANGUAGE_EXAMPLES = ["Hindi", "English", "French", "Spanish", "Portuguese", "Arabic"] as const;

/** The lesson texts in this build have a Hindi version, so Hindi is the default teaching language. */
export const DEFAULT_TEACHING_LANGUAGE = "Hindi";

export const LANGUAGE_MAX = 30;

export function cleanLanguage(value: unknown): string {
  if (typeof value !== "string") return "";
  // Letters (any script), spaces, hyphens and apostrophes only: it ends up in an AI prompt.
  return value
    .replace(/[^\p{L}\p{M}\s'-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, LANGUAGE_MAX);
}
