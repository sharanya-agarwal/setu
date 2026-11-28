import { NextResponse } from "next/server";
import { newId, readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { homeworkView } from "@/lib/progress";
import { dueLabel, push } from "@/lib/notify";
import type { HomeworkAssignment, SubjectId } from "@/lib/types";
import { readJsonOrNull } from "@/lib/auth-body";

export const runtime = "nodejs";

/** GET ?studentId= — assignments this parent has set (optionally for one child). */
export async function GET(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (user.role !== "parent") return NextResponse.json({ error: "Parents only" }, { status: 403 });

  const studentId = new URL(req.url).searchParams.get("studentId") ?? undefined;
  const db = await readDb();
  const homework = db.homework
    .filter((h) => h.parentId === user.id && (!studentId || h.studentId === studentId))
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((h) => homeworkView(h, db.states[h.studentId]));

  return NextResponse.json({ homework });
}

/** POST — assign homework to a linked child. */
export async function POST(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (user.role !== "parent") return NextResponse.json({ error: "Parents only" }, { status: 403 });

  const body = await readJsonOrNull(req);
  if (!body) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const studentId = String(body.studentId ?? "");
  if (!(user.children ?? []).includes(studentId))
    return NextResponse.json({ error: "That student isn't linked to your account." }, { status: 403 });

  const kind = body.kind === "lesson" || body.kind === "exam" || body.kind === "custom" ? body.kind : null;
  const title = String(body.title ?? "").trim().slice(0, 120);
  if (!kind || !title) return NextResponse.json({ error: "Homework needs a type and a title." }, { status: 400 });
  if (kind === "lesson" && !body.lessonId) return NextResponse.json({ error: "Pick a lesson to assign." }, { status: 400 });
  if (kind === "exam" && !body.subjectId) return NextResponse.json({ error: "Pick a subject for the mock exam." }, { status: 400 });

  const hw: HomeworkAssignment = {
    id: newId(),
    parentId: user.id,
    studentId,
    kind,
    subjectId: body.subjectId ? (String(body.subjectId).slice(0, 60) as SubjectId) : undefined,
    lessonId: body.lessonId ? String(body.lessonId).slice(0, 200) : undefined,
    title,
    note: body.note ? String(body.note).slice(0, 1000) : undefined,
    dueAt: Number(body.dueAt) || Date.now() + 7 * 86400_000,
    createdAt: Date.now(),
  };

  return withDbLock(async () => {
    const db = await readDb();
    db.homework.push(hw);

    // The student is the whole point of the assignment and was never told about it.
    push(db, studentId, {
      kind: "homework-set",
      title: `${user.name || "Your parent"} set you homework`,
      body: `${title} — due ${dueLabel(hw.dueAt)}.`,
      href: "/",
      dedupe: `hw-set:${hw.id}`,
    });

    await writeDb(db);
    return NextResponse.json({ homework: homeworkView(hw, db.states[studentId]) });
  });
}

/** DELETE { id } — remove an assignment this parent created. */
export async function DELETE(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (user.role !== "parent") return NextResponse.json({ error: "Parents only" }, { status: 403 });

  const body = await readJsonOrNull(req);
  const id = String(body?.id ?? "");
  return withDbLock(async () => {
    const db = await readDb();
    const before = db.homework.length;
    db.homework = db.homework.filter((h) => !(h.id === id && h.parentId === user.id));
    if (db.homework.length === before) return NextResponse.json({ error: "Assignment not found." }, { status: 404 });
    await writeDb(db);
    return NextResponse.json({ ok: true });
  });
}
