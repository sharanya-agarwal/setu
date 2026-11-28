import { SUBJECTS } from "@/content";
import { loadHiPack } from "@/content/hi";
import { askAI, aiConfigured, salvageArray } from "./ai";
import type { Db, DbUser, SchoolClass } from "./db";
import type { HiLesson } from "./localize";
import type { Lesson, SubjectId } from "./types";
import { DEVANAGARI, FIELD_LIMITS, clean, cleanForms, stripBrackets } from "./word-bridge";

/** Find a lesson by id alone (lesson ids are unique across subjects). */
export function findLessonById(lessonId: string): { subjectId: SubjectId; lesson: Lesson } | null {
  for (const subject of SUBJECTS)
    for (const unit of subject.units)
      for (const lesson of unit.lessons) if (lesson.id === lessonId) return { subjectId: subject.id, lesson };
  return null;
}

export async function hiLessonFor(subjectId: SubjectId, lessonId: string): Promise<HiLesson | null> {
  try {
    const pack = await loadHiPack(subjectId);
    return pack.lessons?.[lessonId] ?? null;
  } catch {
    return null;
  }
}

/** The classes whose word cards this account may see, and whether it may edit them. */
export function classesFor(db: Db, me: DbUser): { classes: SchoolClass[]; canEdit: boolean } {
  const all = db.schoolClasses ?? [];
  if (me.role === "educator") return { classes: all.filter((k) => k.teacherId === me.id), canEdit: true };
  if (me.role === "parent") {
    const kids = new Set(me.children ?? []);
    return { classes: all.filter((k) => k.studentIds.some((id) => kids.has(id))), canEdit: false };
  }
  return { classes: all.filter((k) => k.studentIds.includes(me.id) || k.id === me.classId), canEdit: false };
}

export interface VocabSource {
  index: number;
  enTerm: string;
  enDefinition: string;
  hiTerm: string;
  hiDefinition: string;
}

export function vocabSources(lesson: Lesson, hi: HiLesson | null): VocabSource[] {
  return (lesson.vocabulary ?? []).map((v, i) => ({
    index: i,
    enTerm: v.term,
    enDefinition: v.definition,
    hiTerm: stripBrackets(hi?.vocabulary?.[i]?.term ?? ""),
    hiDefinition: hi?.vocabulary?.[i]?.definition ?? "",
  }));
}

export interface DraftFields {
  hiTerm: string;
  enTerm: string;
  simpleHi: string;
  exampleHi: string;
  forms: string[];
  /** The AI's guess at the word in the home language; often wrong for small languages. */
  homeTerm: string;
}

export type DraftResult =
  | { status: "ok"; drafts: Map<number, DraftFields> }
  | { status: "unavailable" | "failed"; reason: string };

/**
 * Ask the AI for first drafts. Returns only drafts that pass basic checks: the index
 * must be one we asked about and the explanation must actually be in Hindi. Anything
 * else is dropped and the teacher writes that card by hand.
 */
export async function draftWithAI(lesson: Lesson, hi: HiLesson | null, wanted: VocabSource[], homeLanguage = ""): Promise<DraftResult> {
  if (!aiConfigured()) return { status: "unavailable", reason: "No AI key is set on this server." };
  if (wanted.length === 0) return { status: "ok", drafts: new Map() };

  const hiText = (hi?.sections ?? [])
    .map((s) => `${s.title ?? ""}\n${s.body ?? ""}`)
    .join("\n\n")
    .slice(0, 2400);

  const system = [
    "You help a primary-school teacher explain textbook words to children aged about 8-11 whose home language is not the language of the textbook.",
    homeLanguage
      ? `The class is taught in Hindi; most children speak ${homeLanguage} at home and find textbook Hindi hard.`
      : "The class is taught in Hindi; many children speak another language at home and find textbook Hindi hard.",
    "For each word, write a plain-Hindi explanation using very common spoken words, one or two short sentences, and one everyday example from village or small-town life in India (well, hand pump, field, kitchen, market).",
    "Do not use English words inside the Hindi unless there is no common Hindi word. Never mention any child, caste, religion or region by name.",
    homeLanguage
      ? `Also give homeTerm: the everyday word for it in ${homeLanguage}, in the script ${homeLanguage} is usually written in (or Latin letters if it is mostly spoken). If you are not sure of the ${homeLanguage} word, leave homeTerm empty; never guess. The teacher will check every word.`
      : "Leave homeTerm empty.",
    "Also list up to 4 other forms of the Hindi word that appear in the lesson text given (plural or oblique forms, for example कुओं for कुआँ). Only list forms that really appear in the text.",
    'Reply with JSON only: {"cards":[{"i":0,"hiTerm":"","enTerm":"","simpleHi":"","exampleHi":"","homeTerm":"","forms":[]}]}',
  ].join(" ");

  const prompt = [
    `Lesson: ${lesson.title}`,
    "Words (i, English term, English definition, Hindi textbook term, Hindi definition):",
    ...wanted.map((w) => `${w.index} | ${w.enTerm} | ${w.enDefinition} | ${w.hiTerm || "(none)"} | ${w.hiDefinition || "(none)"}`),
    "",
    hiText ? `Hindi lesson text:\n${hiText}` : "There is no Hindi lesson text.",
  ].join("\n");

  let text: string;
  try {
    text = await askAI(system, [{ role: "user", content: prompt }], 1800, { json: true });
  } catch (err) {
    return { status: "failed", reason: err instanceof Error ? err.message : "AI error" };
  }

  let rows: unknown[] = [];
  try {
    const parsed = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, ""));
    rows = Array.isArray(parsed?.cards) ? parsed.cards : [];
  } catch {
    rows = salvageArray(text, "cards");
  }

  const byIndex = new Map(wanted.map((w) => [w.index, w]));
  const drafts = new Map<number, DraftFields>();
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const r = row as Record<string, unknown>;
    const i = Number(r.i);
    const src = byIndex.get(i);
    if (!src || drafts.has(i)) continue;
    const simpleHi = clean(r.simpleHi, FIELD_LIMITS.simpleHi);
    const exampleHi = clean(r.exampleHi, FIELD_LIMITS.exampleHi);
    if (!DEVANAGARI.test(simpleHi)) continue;
    const aiHi = clean(r.hiTerm, FIELD_LIMITS.hiTerm);
    drafts.set(i, {
      // The textbook word comes from the lesson when we have it; the AI's only fills a gap.
      hiTerm: src.hiTerm || (DEVANAGARI.test(aiHi) ? aiHi : ""),
      enTerm: src.enTerm,
      simpleHi,
      exampleHi: DEVANAGARI.test(exampleHi) ? exampleHi : "",
      // Keep only forms that really occur in the Hindi text, so a made-up form can't
      // turn an unrelated word into a tap target.
      forms: cleanForms(r.forms).filter((f) => f !== src.hiTerm && hiText.includes(f)),
      homeTerm: homeLanguage ? clean(r.homeTerm, FIELD_LIMITS.homeTerm) : "",
    });
  }
  if (drafts.size === 0) return { status: "failed", reason: "The AI reply had no usable cards." };
  return { status: "ok", drafts };
}
