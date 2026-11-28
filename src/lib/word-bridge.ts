/**
 * Word bridge: teacher-checked word cards for a lesson's technical words.
 *
 * A card explains one textbook word in plain Hindi with an everyday example. The AI
 * may write the first draft, but a card reaches children only after their teacher
 * approves it. A teacher can also attach a short home-language clip (adult voice only).
 *
 * This file is shared by the server routes and the client, so it holds types and pure
 * helpers only.
 */

export type WordCardStatus = "draft" | "approved" | "rejected";

/** Who wrote the first version of a card. */
export type WordCardOrigin = "ai" | "lesson" | "teacher";

export interface WordCardAudio {
  /** File name under data/word-audio/<classId>/. */
  file: string;
  mime: string;
  seconds: number;
  /** The home language the teacher says this is in, e.g. "Halbi". Free text. */
  language: string;
  at: number;
}

export interface WordCard {
  id: string;
  classId: string;
  subjectId: string;
  lessonId: string;
  /** Position of the word in the lesson's vocabulary list. */
  termIndex: number;
  /** The word as the Hindi textbook writes it. */
  hiTerm: string;
  enTerm: string;
  /** A plain-Hindi explanation a child of about 8-11 can follow. */
  simpleHi: string;
  /** An everyday example, in Hindi. */
  exampleHi: string;
  /** Other spellings or word forms that appear in the lesson text (e.g. कुओं for कुआँ). */
  forms: string[];
  /** The word (or a short phrase) in the class's home language, if the teacher has one. */
  homeTerm?: string;
  /** The home language this card was drafted for, e.g. "Halbi" or "Quechua". */
  homeLanguage?: string;
  status: WordCardStatus;
  origin: WordCardOrigin;
  /** True once the teacher has changed any field. */
  editedByTeacher: boolean;
  audio?: WordCardAudio;
  createdAt: number;
  updatedAt: number;
  reviewedAt?: number;
  reviewedBy?: string;
}

/** A teacher's note that part of a lesson's Hindi version reads wrong or unclear. */
export interface TranslationFlag {
  id: string;
  classId: string;
  subjectId: string;
  lessonId: string;
  /** Index into the lesson's sections, or -1 for the vocabulary list. */
  sectionIndex: number;
  note: string;
  by: string;
  at: number;
  resolvedAt?: number;
}

/** What a child's device receives: approved cards only, without review metadata. */
export interface StudentWordCard {
  id: string;
  termIndex: number;
  hiTerm: string;
  enTerm: string;
  simpleHi: string;
  exampleHi: string;
  forms: string[];
  homeTerm?: string;
  homeLanguage?: string;
  origin: WordCardOrigin;
  editedByTeacher: boolean;
  audio?: { url: string; seconds: number; language: string };
}

/** The worked-example lesson (it has a Hindi version and an 8-word list). */
export const EXAMPLE_LESSON = "gen-science-g12-food-water-and-air-l3";

export const MAX_CLIP_SECONDS = 10;
/** 10 s of browser-recorded audio is well under this; it only stops abuse. */
export const MAX_CLIP_BYTES = 400_000;

export const FIELD_LIMITS = { hiTerm: 60, enTerm: 60, simpleHi: 280, exampleHi: 280, form: 40, forms: 8, homeTerm: 60, language: 30, note: 300 } as const;

export const DEVANAGARI = /[ऀ-ॿ]/;

export function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

export function cleanForms(value: unknown): string[] {
  const list = Array.isArray(value) ? value : typeof value === "string" ? value.split(/[,،]/) : [];
  const out: string[] = [];
  for (const v of list) {
    const f = clean(v, FIELD_LIMITS.form);
    if (f && !out.includes(f)) out.push(f);
    if (out.length >= FIELD_LIMITS.forms) break;
  }
  return out;
}

/** "जलवाष्प (water vapour)" -> "जलवाष्प". */
export function stripBrackets(term: string): string {
  return term.replace(/\s*\([^)]*\)\s*/g, " ").trim();
}

/** The label shown on every card, so nobody mistakes an AI draft for a checked one. */
export function cardTagKey(card: Pick<WordCard, "status" | "origin" | "editedByTeacher">): { key: string; en: string } {
  if (card.status !== "approved") {
    if (card.origin === "ai") return { key: "wb.tag.aiUnchecked", en: "AI draft, not yet checked" };
    return { key: "wb.tag.unchecked", en: "Not yet checked" };
  }
  if (card.origin === "ai")
    return card.editedByTeacher
      ? { key: "wb.tag.aiEdited", en: "AI draft, edited and checked by teacher" }
      : { key: "wb.tag.aiChecked", en: "AI draft, checked by teacher" };
  if (card.origin === "lesson")
    return card.editedByTeacher
      ? { key: "wb.tag.lessonEdited", en: "From the lesson glossary, edited and checked by teacher" }
      : { key: "wb.tag.lessonChecked", en: "From the lesson glossary, checked by teacher" };
  return { key: "wb.tag.teacher", en: "Written and checked by teacher" };
}

export function toStudentCard(card: WordCard): StudentWordCard {
  return {
    id: card.id,
    termIndex: card.termIndex,
    hiTerm: card.hiTerm,
    enTerm: card.enTerm,
    simpleHi: card.simpleHi,
    exampleHi: card.exampleHi,
    forms: card.forms ?? [],
    homeTerm: card.homeTerm || undefined,
    homeLanguage: card.homeTerm ? card.homeLanguage : undefined,
    origin: card.origin,
    editedByTeacher: card.editedByTeacher,
    audio: card.audio
      ? { url: `/api/word-bridge/audio?id=${encodeURIComponent(card.id)}&v=${card.audio.at}`, seconds: card.audio.seconds, language: card.audio.language }
      : undefined,
  };
}
