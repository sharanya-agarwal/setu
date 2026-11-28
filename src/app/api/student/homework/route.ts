import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { homeworkView } from "@/lib/progress";
import { push } from "@/lib/notify";
import { readJsonOrNull } from "@/lib/auth-body";

export const runtime = "nodejs";

/** GET — homework assigned to me, with completion computed from my progress. */
export async function GET(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  const db = await readDb();
  const parents = new Map(db.users.filter((u) => u.role === "parent").map((u) => [u.id, u.name]));
  const homework = db.homework
    .filter((h) => h.studentId === user.id)
    .sort((a, b) => a.dueAt - b.dueAt)
    .map((h) => ({ ...homeworkView(h, db.states[user.id]), parentName: parents.get(h.parentId) ?? "Parent" }));

  return NextResponse.json({ homework });
}

/** PATCH { id } — student marks a custom task as done. */
export async function PATCH(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  const body = await readJsonOrNull(req);
  const id = String(body?.id ?? "");
  return withDbLock(async () => {
    const db = await readDb();
    const hw = db.homework.find((h) => h.id === id && h.studentId === user.id);
    if (!hw) return NextResponse.json({ error: "Assignment not found." }, { status: 404 });
    if (hw.kind !== "custom")
      return NextResponse.json({ error: "This task completes automatically when you finish the work." }, { status: 400 });
    hw.completedAt = Date.now();

    push(db, hw.parentId, {
      kind: "homework-done",
      title: `${db.states[user.id]?.name || user.name || "Your child"} finished their homework`,
      body: hw.title,
      href: "/parent",
      dedupe: `hw-done:${hw.id}`,
    });

    await writeDb(db);
    return NextResponse.json({ homework: homeworkView(hw, db.states[user.id]) });
  });
}
