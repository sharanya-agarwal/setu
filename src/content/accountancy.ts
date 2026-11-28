import type { Subject } from "@/lib/types";

// Accountancy (Accounting on Cambridge). A commerce subject: shown only where a
// board teaches it (subject-rules.ts), under that board's name. Its units are
// authored as data and arrive through generated-units.json (index.ts merges
// them in), so the hand-written list starts empty.
export const accountancy: Subject = {
  id: "accountancy",
  name: "Accountancy",
  tagline: "Record. Balance. Explain.",
  icon: "📒",
  accent: "#14b8a6",
  units: [],
};
