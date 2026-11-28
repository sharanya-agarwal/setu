import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";
import type { AnswerLogEntry } from "@/lib/reach-types";

export const runtime = "nodejs";

/**
 * POST { answers: [{ id, childId, subjectId, lessonId, questionId, skill, correct, at, offline }] }
 *
 * The device's answer queue (src/lib/offline.ts) arriving after the phone was offline.
 * Idempotent on `id`, the uuid the device gave each answer: an id already in the log
 * comes back in `duplicates` and is not stored again, so a retried send never counts
 * twice. Answers are only accepted for the signed-in child; an answer for another
 * profile on a shared phone comes back in `otherChild` and stays queued on the device.
 *
 * The child's progress itself (skill accuracy, lesson position) travels in their saved
 * state (/api/state). This log is what tells the teacher an offline child is still
 * learning ("last synced").
 *
 * Answer: { accepted: string[], duplicates: string[], otherChild: string[], rejected: string[] }
 */

const MAX_BATCH = 100;
const ID_RE = /^[A-Za-z0-9-]{8,64}$/;
const DAY_MS = 86_400_000;

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export async function POST(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "student") return NextResponse.json({ error: "Only a child's own answers are synced." }, { status: 403 });

  let body: { answers?: unknown } | null;
  try {
    body = (await readJsonLimited(req, 64 * 1024)) as typeof body;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    throw e;
  }
  const raw = Array.isArray(body?.answers) ? body.answers.slice(0, MAX_BATCH) : null;
  if (!raw) return NextResponse.json({ error: "answers must be a list." }, { status: 400 });

  const now = Date.now();
  const rejected: string[] = [];
  const otherChild: string[] = [];
  const clean: AnswerLogEntry[] = [];
  for (const r of raw as Record<string, unknown>[]) {
    const id = str(r?.id, 64);
    if (!ID_RE.test(id)) continue;
    if (str(r.childId, 64) !== me.id) {
      otherChild.push(id);
      continue;
    }
    const at = typeof r.at === "number" && Number.isFinite(r.at) ? r.at : NaN;
    const lessonId = str(r.lessonId, 120);
    const questionId = str(r.questionId, 120);
    if (!lessonId || !questionId || typeof r.correct !== "boolean" || !(at > now - 365 * DAY_MS)) {
      rejected.push(id);
      continue;
    }
    clean.push({
      id,
      childId: me.id,
      subjectId: str(r.subjectId, 60),
      lessonId,
      questionId,
      skill: str(r.skill, 120),
      correct: r.correct,
      // A device clock ahead of the server is clamped to "now".
      at: Math.min(at, now),
      syncedAt: now,
      answeredOffline: r.offline === true,
    });
  }

  const result = await withDbLock(async () => {
    const db = await readDb();
    const log = db.answerLog ?? [];
    const seen = new Set(log.map((a) => a.id));
    const accepted: string[] = [];
    const duplicates: string[] = [];
    for (const a of clean) {
      if (seen.has(a.id)) {
        duplicates.push(a.id);
        continue;
      }
      seen.add(a.id);
      log.push(a);
      accepted.push(a.id);
    }
    if (accepted.length) {
      db.answerLog = log.slice(-20000);
      await writeDb(db);
    }
    return { accepted, duplicates };
  });

  return NextResponse.json({ ...result, otherChild, rejected });
}
