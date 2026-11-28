/**
 * Types for "When school stops": the offline answer queue, shared-phone profiles, the
 * teacher's contact log and the SMS log. Kept apart from db.ts so it can import them
 * as types only.
 */

/** One answer a child gave on a device, received through POST /api/sync. */
export interface AnswerLogEntry {
  /** The client's uuid for this answer. A second copy with the same id is ignored. */
  id: string;
  childId: string;
  subjectId: string;
  lessonId: string;
  questionId: string;
  skill: string;
  correct: boolean;
  /** When the child answered (device clock). */
  at: number;
  /** When the server received it. */
  syncedAt: number;
  /** The device said it was offline when the child answered. */
  answeredOffline: boolean;
}

/** A teacher's phone call to a family, logged by hand. */
export interface ContactEntry {
  id: string;
  childId: string;
  teacherId: string;
  at: number;
  kind: "call";
  outcome: "reached" | "not_reached";
  /** Optional short note (kept under 200 characters). */
  note?: string;
}

/**
 * One SMS. Nothing is ever sent to a real phone: there is no gateway. "out" rows are
 * what the closure kit would have sent; "in" rows are replies posted to /api/sms
 * (today only from the on-screen simulator).
 */
export interface SmsEntry {
  id: string;
  dir: "out" | "in";
  /** The family's number (demo numbers are visibly fake: "+91 00000 ..."). */
  phone: string;
  text: string;
  at: number;
  /** The children this message was about (out) or was recorded for (in). */
  childIds: string[];
  simulated: true;
  /** in: what the parser understood. */
  parsed?: { question: number; option: string; correct: boolean } | null;
  /** in: the reply Setu sent back (also simulated). */
  reply?: string;
  /** Gateway message id, when given: a retried webhook with the same id is ignored. */
  gatewayId?: string;
}

/**
 * A shared phone. The device holds a random token in an httpOnly cookie; the database
 * keeps only its sha256. The profiles listed can be opened on that device without a
 * password, by the parent or teacher who set it up.
 */
export interface DeviceLink {
  key: string;
  ownerId: string;
  childIds: string[];
  createdAt: number;
  lastUsedAt: number;
}
