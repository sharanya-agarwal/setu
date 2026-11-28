import type { Subject } from "@/lib/types";

// Business Studies (Business on Cambridge, Business Management on IB DP,
// Commercial Studies or Commercial Applications on ICSE). A commerce subject:
// shown only where a board teaches it (subject-rules.ts), under that board's
// name. Its units arrive through generated-units.json, so the list starts empty.
export const business: Subject = {
  id: "business",
  name: "Business Studies",
  tagline: "Plan. Decide. Grow.",
  icon: "💼",
  accent: "#6366f1",
  units: [],
};
