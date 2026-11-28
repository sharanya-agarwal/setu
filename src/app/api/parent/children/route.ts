import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { homeworkView, studentSummary } from "@/lib/progress";
import { requestParentLink } from "@/lib/parent-link";
import { LIMITS, TOO_MANY, take } from "@/lib/auth-rate-limit";
import { readJsonOrNull } from "@/lib/auth-body";

export const runtime = "nodejs";

/** GET — the parent's linked children with full progress snapshots. */
export async function GET(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (user.role !== "parent") return NextResponse.json({ error: "Parents only" }, { status: 403 });

  const db = await readDb();
  const children = (user.children ?? [])
    .map((id) => db.users.find((u) => u.id === id))
    .filter((u) => !!u)
    .map((child) => {
      const state = db.states[child.id];
      return {
        ...studentSummary(child, state),
        recentMistakes: (state?.mistakes ?? []).slice(0, 5).map((m) => ({
          at: m.at,
          subjectId: m.subjectId,
          skill: m.skill,
          prompt: m.prompt,
        })),
        examHistory: (state?.examHistory ?? []).slice(0, 6),
        homework: db.homework
          .filter((h) => h.studentId === child.id)
          .sort((a, b) => b.createdAt - a.createdAt)
          .map((h) => homeworkView(h, state)),
      };
    });

  // Requests still waiting for a student to accept: no names (the student hasn't agreed to share any).
  const pending = (db.parentLinkRequests ?? [])
    .filter((r) => r.parentId === user.id)
    .map((r) => ({ id: r.id, at: r.at }));

  return NextResponse.json({ children, pending });
}

/**
 * POST { identifier } — ASK to follow a student (by Setu ID or account email).
 *
 * Nothing is linked here: the student accepts from their own account first (see
 * src/lib/parent-link.ts). The reply is the same whether or not that student exists.
 */
export async function POST(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (user.role !== "parent") return NextResponse.json({ error: "Parents only" }, { status: 403 });
  const limited = take(`parent-link:${user.id}`, LIMITS.parentLinkPerUser);
  if (limited.limited) return NextResponse.json({ error: TOO_MANY }, { status: 429 });

  const body = await readJsonOrNull(req);
  const identifier = String(body?.identifier ?? body?.email ?? "").trim().slice(0, 254);
  if (!identifier) return NextResponse.json({ error: "Enter your child's Setu ID or account email." }, { status: 400 });

  return withDbLock(async () => {
    const db = await readDb();
    const result = requestParentLink(db, user, identifier);
    if (!result.ok) return NextResponse.json({ error: result.message }, { status: result.status });
    await writeDb(db);
    return NextResponse.json({ ok: true, requested: true, message: result.message });
  });
}
