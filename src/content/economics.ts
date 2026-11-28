import type { Subject } from "@/lib/types";

// Economics. A commerce subject: shown only where a board teaches it as a
// subject of its own (subject-rules.ts). Inside IB MYP and CBSE Classes 9-10 it
// is part of Individuals & Societies / Social Science instead. Its units arrive
// through generated-units.json, so the hand-written list starts empty.
export const economics: Subject = {
  id: "economics",
  name: "Economics",
  tagline: "Scarcity. Choice. Trade-offs.",
  icon: "📈",
  accent: "#f43f5e",
  units: [],
};
