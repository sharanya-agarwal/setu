import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import type { GradeBand } from "@/lib/types";
import { readJsonOrNull } from "@/lib/auth-body";

export const runtime = "nodejs";

const BAND_IDS: string[] = ["g1-2", "g3-5", "g6-8", "g9-10", "g11-12"];

/** GET — the signed-in educator's teaching profile. */
export async function GET(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (user.role !== "educator") return NextResponse.json({ error: "Educators only" }, { status: 403 });
  return NextResponse.json({ grades: user.educator?.grades ?? [], subjects: user.educator?.subjects ?? [] });
}

/** POST { grades } — set which grade bands this educator teaches (changeable anytime). */
export async function POST(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (user.role !== "educator") return NextResponse.json({ error: "Educators only" }, { status: 403 });

  const body = await readJsonOrNull(req);
  const grades = (Array.isArray(body?.grades) ? body.grades : [])
    .map((g: unknown) => String(g))
    .filter((g: string) => BAND_IDS.includes(g)) as GradeBand[];

  return withDbLock(async () => {
    const db = await readDb();
    const me = db.users.find((u) => u.id === user.id);
    if (!me) return NextResponse.json({ error: "Account not found" }, { status: 404 });
    me.educator ??= { subjects: [], rate: 500 };
    me.educator.grades = grades;
    await writeDb(db);

    return NextResponse.json({ ok: true, grades });
  });
}
