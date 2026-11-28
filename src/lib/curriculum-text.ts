import type { CurriculumConfig } from "@/lib/curriculum";

/**
 * The translatable parts of a curriculum config.
 *
 * Board NAMES are deliberately not in here. "CBSE", "IGCSE" and "IB MYP" are proper
 * nouns — a Hindi-speaking student studying CBSE calls it CBSE, and translating an
 * exam board's name would make it harder to recognise, not easier. What does
 * translate is the descriptive text around them: what the grade scale is called,
 * what a practice paper is called, and the one-line tagline.
 *
 * Keys are `curriculum.<id>.<field>`, and the English value in the config is the
 * fallback, so a curriculum added later still reads correctly before anyone
 * translates it.
 */
export type CurriculumField = "tagline" | "gradeLabel" | "paperName" | "criteriaLabel";

export function curriculumText(
  t: (key: string, fallback?: string) => string,
  cfg: CurriculumConfig,
  field: CurriculumField
): string {
  const english =
    field === "tagline"
      ? cfg.tagline
      : field === "gradeLabel"
        ? cfg.gradeLabel
        : field === "paperName"
          ? cfg.paperName
          : (cfg.criteriaLabel ?? "");
  if (!english) return "";
  // The General-practice frame keeps the board's id (so its grade label still
  // translates) but carries General practice's paper name and tagline.
  // A legacy programme's tagline has its own key: no course is coming for it.
  const scope =
    cfg.general && field !== "gradeLabel" ? (cfg.legacy && field === "tagline" ? "generalLegacy" : "general") : cfg.id;
  return t(`curriculum.${scope}.${field}`, english);
}
