import type { ReactElement } from "react";
import { EnglishIcon, GlobeIcon, LightbulbIcon, StarIcon, type IconProps } from "@/components/icons";

// `k` is the i18n key; `label` is the English fallback. The kind of a section is
// as much a part of the lesson as its body, so it translates with everything else.
// Shared by the classic lesson page and the interactive player. Accents are theme
// variables, not hex, so they keep their contrast in light mode as well as dark.
export const SECTION_META: Record<string, { Icon: (p: IconProps) => ReactElement; label: string; k: string; accent: string }> = {
  concept: { Icon: LightbulbIcon, label: "Concept", k: "learn.sectionConcept", accent: "var(--c-electric-400)" },
  example: { Icon: EnglishIcon, label: "Worked example", k: "learn.sectionExample", accent: "var(--c-royal-300)" },
  tip: { Icon: StarIcon, label: "Tip", k: "learn.sectionTip", accent: "var(--c-gold-300)" },
  realworld: { Icon: GlobeIcon, label: "Real world", k: "learn.sectionRealWorld", accent: "var(--c-mint-300)" },
};
