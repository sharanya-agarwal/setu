import { NextResponse } from "next/server";
import { newId, readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";
import { teacherClasses } from "@/lib/reach";
import type { ContactEntry } from "@/lib/reach-types";

export const runtime = "nodejs";

/**
 * POST { childId, outcome: "reached" | "not_reached", note? }: the teacher logs a phone
 * call to a child's family. Only for children in the teacher's own classes.
 */
export async function POST(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Teachers only." }, { status: 403 });
  let body: { childId?: unknown; outcome?: unknown; note?: unknown } | null;
  try {
    body = (await readJsonLimited(req, 4 * 1024)) as typeof body;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    throw e;
  }
  const childId = typeof body?.childId === "string" ? body.childId : "";
  const outcome: ContactEntry["outcome"] | null =
    body?.outcome === "reached" || body?.outcome === "not_reached" ? body.outcome : null;
  const note = typeof body?.note === "string" ? body.note.replace(/\s+/g, " ").trim().slice(0, 200) : "";
  if (!childId || !outcome) return NextResponse.json({ error: "childId and outcome are needed." }, { status: 400 });

  const result = await withDbLock(async () => {
    const db = await readDb();
    const mine = teacherClasses(db, me.id).some((k) => k.studentIds.includes(childId));
    if (!mine) return null;
    const entry: ContactEntry = { id: newId(), childId, teacherId: me.id, at: Date.now(), kind: "call" as const, outcome, ...(note ? { note } : {}) };
    db.contactLog = [...(db.contactLog ?? []), entry].slice(-5000);
    await writeDb(db);
    return entry;
  });
  if (!result) return NextResponse.json({ error: "That child is not in your class." }, { status: 404 });
  return NextResponse.json({ ok: true, entry: result });
}
