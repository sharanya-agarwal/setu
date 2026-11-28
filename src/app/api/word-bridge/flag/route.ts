import { NextResponse } from "next/server";
import { newId, readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { readJsonOrNull } from "@/lib/auth-body";
import { classesFor, findLessonById } from "@/lib/word-bridge-server";
import { FIELD_LIMITS, clean } from "@/lib/word-bridge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Teacher translation flags: "this part of the Hindi version reads wrong or is too
 * hard". A flag is a note for whoever maintains the Hindi lesson text; it changes no
 * lesson content by itself.
 *
 * POST { lesson, section, note } (teacher) -> creates a flag for the teacher's class.
 * DELETE ?id=<flag> (teacher) -> marks it resolved.
 */
export async function POST(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Only a teacher can flag a translation." }, { status: 403 });
  const body = await readJsonOrNull(req);
  const lessonId = String(body?.lesson ?? "");
  const found = findLessonById(lessonId);
  if (!found) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });
  const section = Number(body?.section);
  if (!Number.isInteger(section) || section < -1 || section >= found.lesson.sections.length)
    return NextResponse.json({ error: "Unknown section." }, { status: 400 });
  const note = clean(body?.note, FIELD_LIMITS.note);
  if (!note) return NextResponse.json({ error: "Write what reads wrong." }, { status: 400 });

  return withDbLock(async () => {
    const db = await readDb();
    const k = classesFor(db, me).classes[0];
    if (!k) return NextResponse.json({ error: "You don't have a class yet." }, { status: 400 });
    db.translationFlags ??= [];
    const flag = { id: newId(), classId: k.id, subjectId: found.subjectId, lessonId, sectionIndex: section, note, by: me.id, at: Date.now() };
    db.translationFlags.push(flag);
    await writeDb(db);
    return NextResponse.json({ flag });
  });
}

export async function DELETE(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Only a teacher can resolve a flag." }, { status: 403 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  return withDbLock(async () => {
    const db = await readDb();
    const mine = new Set(classesFor(db, me).classes.map((c) => c.id));
    const flag = (db.translationFlags ?? []).find((f) => f.id === id && mine.has(f.classId));
    if (!flag) return NextResponse.json({ error: "Flag not found." }, { status: 404 });
    flag.resolvedAt = Date.now();
    await writeDb(db);
    return NextResponse.json({ ok: true });
  });
}
