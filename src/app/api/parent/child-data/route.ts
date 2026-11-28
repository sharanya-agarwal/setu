import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { readJsonOrNull } from "@/lib/auth-body";
import { MINUTE, TOO_MANY, take, type Limit } from "@/lib/auth-rate-limit";
import { afterStudentDeleted, consentStatusOf, deleteStudentAccount, exportChildData } from "@/lib/consent";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * A parent's rights over a linked child's data (src/lib/consent.ts).
 *
 *   GET  ?childId=          -> a JSON file of everything Setu keeps about the child
 *   POST { childId, confirmName }  -> delete the child's account for good
 *
 * Only for a parent account the child is linked to, and only while the student is not
 * an adult on record: a student who is 18 or older is their own data principal and
 * downloads or deletes their own data from Settings (/api/me/data). Deletion is real
 * (the account, its progress, homework and notifications).
 */

const EXPORTS_PER_PARENT: Limit = { max: 20, windowMs: 60 * MINUTE };
const DELETES_PER_PARENT: Limit = { max: 5, windowMs: 60 * MINUTE };

const ADULT = { error: "This student is 18 or older and manages their own data from their own account.", code: "adult" } as const;

export async function GET(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (user.role !== "parent") return NextResponse.json({ error: "Parents only" }, { status: 403 });
  if (take(`parent:export:${user.id}`, EXPORTS_PER_PARENT).limited) return NextResponse.json({ error: TOO_MANY, code: "too-many" }, { status: 429 });
  const childId = (new URL(req.url).searchParams.get("childId") ?? "").slice(0, 64);
  const db = await readDb();
  if (!(user.children ?? []).includes(childId))
    return NextResponse.json({ error: "That child isn't linked to your account.", code: "not-linked" }, { status: 404 });
  const child = db.users.find((u) => u.id === childId);
  if (!child) return NextResponse.json({ error: "That account is not here any more.", code: "gone" }, { status: 404 });
  if (consentStatusOf(child) === "not-needed") return NextResponse.json(ADULT, { status: 403 });
  const data = await exportChildData(db, child);
  const first = (child.name.split(/\s+/)[0] || "child").replace(/[^a-z0-9-]/gi, "").slice(0, 30) || "child";
  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="setu-data-${first}-${new Date().toISOString().slice(0, 10)}.json"`,
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (user.role !== "parent") return NextResponse.json({ error: "Parents only" }, { status: 403 });
  if (take(`parent:delete:${user.id}`, DELETES_PER_PARENT).limited) return NextResponse.json({ error: TOO_MANY, code: "too-many" }, { status: 429 });
  const body = await readJsonOrNull(req);
  const childId = String(body?.childId ?? "").slice(0, 64);
  const confirmName = String(body?.confirmName ?? "").trim().toLowerCase();

  const out = await withDbLock(async () => {
    const db = await readDb();
    const me = db.users.find((u) => u.id === user.id);
    if (!me || !(me.children ?? []).includes(childId))
      return { status: 404, body: { error: "That child isn't linked to your account.", code: "not-linked" } } as const;
    const child = db.users.find((u) => u.id === childId);
    if (!child) return { status: 404, body: { error: "That account is not here any more.", code: "gone" } } as const;
    if (consentStatusOf(child) === "not-needed") return { status: 403, body: ADULT } as const;
    const first = (child.name.split(/\s+/)[0] || "").toLowerCase();
    if (!first || confirmName !== first)
      return { status: 400, body: { error: `Type ${child.name.split(/\s+/)[0]} to confirm.`, code: "confirm-name" } } as const;
    const done = deleteStudentAccount(db, childId, me.id);
    if (!done) return { status: 404, body: { error: "That account can't be deleted here.", code: "gone" } } as const;
    await writeDb(db);
    return { status: 200, body: { ok: true }, notesKey: done.notesKey } as const;
  });
  if ("notesKey" in out && out.notesKey) {
    await afterStudentDeleted(out.notesKey);
  }
  return NextResponse.json(out.body, { status: out.status });
}
