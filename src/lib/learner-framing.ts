import { curriculumFor } from "@/lib/curriculum";
import { curriculumOption, gradeNumberFrom } from "@/lib/curricula";
import type { Personalization } from "@/lib/types";

/**
 * Who an AI tutor is talking to, from the student's own board, programme and grade.
 * With no board on file it says so plainly instead of guessing one.
 */
export function learnerFraming(p: Personalization | undefined, grade: string | undefined): { who: string; style: string; age: number | null; gradeNum: number | null } {
  const option = curriculumOption(p?.programme);
  // curriculumFor() falls back to General practice for an unset board, so only name
  // a board the student actually picked.
  const board = p?.curriculum ? curriculumFor(p) : null;
  // The legacy "Other / homeschool" programme names no curriculum, so it is skipped too.
  const programme = (option && option.id !== "other" ? option.label : null) ?? (board && board.id !== "other" ? board.name : null);
  const gradeNum = gradeNumberFrom(grade);
  const age = p?.age && p.age >= 5 && p.age <= 20 ? p.age : gradeNum ? gradeNum + 5 : null;

  // "a student in Class 8", not "a Class 8 student": grade labels like "IGCSE Year 1
  // (Grade 9)" would otherwise read "a IGCSE...".
  const parts = [grade ? `a student in ${grade}` : "a school student"];
  if (programme) parts.push(`following ${programme}`);
  const who = `${parts.join(" ")}${age ? ` (about age ${age})` : ""}`;

  const style = programme
    ? `Use age-appropriate vocabulary, and the terms and methods ${programme} uses at this level — never another board's framework (no MYP criteria for a non-IB student, for example).`
    : "Use age-appropriate vocabulary. Don't assume any particular exam board's framework.";
  return { who, style, age, gradeNum };
}
