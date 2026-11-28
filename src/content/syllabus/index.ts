import type { Board, BandId, SubjectSyllabus } from "@/lib/syllabus";
import { mathSyllabus } from "./math";
import { scienceSyllabus } from "./science";
import { englishSyllabus } from "./english";
import { societiesSyllabus } from "./societies";
import { languageSyllabus } from "./language";
import { artsSyllabus } from "./arts";
import { pheSyllabus } from "./phe";
import { designSyllabus } from "./design";

export const SYLLABUS: SubjectSyllabus[] = [
  mathSyllabus,
  scienceSyllabus,
  englishSyllabus,
  societiesSyllabus,
  languageSyllabus,
  artsSyllabus,
  pheSyllabus,
  designSyllabus,
];

/** Subjects that actually have topics mapped for this board + band. */
export function syllabusForBoardBand(board: Board, band: BandId): { subject: SubjectSyllabus; topics: string[] }[] {
  return SYLLABUS
    .map((subject) => ({ subject, topics: subject.map[board]?.[band] ?? [] }))
    .filter((r) => r.topics.length > 0);
}
