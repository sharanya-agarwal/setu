import { NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";
import { readDb, userFromRequest, withDbLock, writeDb, type Db } from "@/lib/db";
import { createSession, setSessionCookie, tokenFromRequest } from "@/lib/auth-session";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";
import { teacherClasses } from "@/lib/reach";
import { findLessonById } from "@/lib/word-bridge-server";
import type { DeviceLink } from "@/lib/reach-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Shared phones: "Who is learning?" with no password.
 *
 * A parent (their own children) or a teacher (children of her class) turns THIS device
 * into a shared phone. The device gets a random token in an httpOnly cookie; the
 * database keeps only its sha256. Afterwards anyone holding the phone can open one of
 * the listed profiles by tapping it. That is the trade-off of a family phone: it is
 * as private as the phone itself, so it is only offered for profiles the adult chose,
 * and the adult can remove it at any time.
 *
 * GET               -> { profiles: [{ id, name, resume }], canSetUp, active }
 * POST {action:"setup", childIds?}  (parent or teacher, signed in)
 * POST {action:"switch", childId}   (any holder of the device cookie)
 * DELETE            -> forget this device
 */

const DEVICE_COOKIE = "setu_device";
const TOKEN_RE = /^[a-f0-9]{64}$/;
const MAX_AGE_S = 180 * 24 * 60 * 60;

function hash(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function deviceToken(req: Request): string | null {
  for (const part of (req.headers.get("cookie") ?? "").split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0 || part.slice(0, eq).trim() !== DEVICE_COOKIE) continue;
    const v = part.slice(eq + 1).trim();
    if (TOKEN_RE.test(v)) return v;
  }
  return null;
}

function linkFor(db: Db, req: Request): DeviceLink | null {
  const t = deviceToken(req);
  if (!t) return null;
  const k = hash(t);
  return (db.deviceLinks ?? []).find((l) => l.key === k) ?? null;
}

/** The lesson a child last started and has not finished, to resume. */
function resumeFor(db: Db, childId: string): { subjectId: string; lessonId: string; title: string } | null {
  const st = db.states[childId];
  // Lessons opened in the lesson player, and lessons the child answered questions in
  // (seenQuestions keys are "subject/lesson/question"), newest first.
  const when = new Map<string, number>(Object.entries(st?.lessonsStarted ?? {}));
  for (const [key, at] of Object.entries(st?.seenQuestions ?? {})) {
    const lessonId = key.split("/")[1];
    if (lessonId && at > (when.get(lessonId) ?? 0)) when.set(lessonId, at);
  }
  const started = [...when.entries()]
    // A finished lesson counts again if the child went back to it after finishing.
    .filter(([id, at]) => {
      const p = st?.lessonProgress?.[id];
      return !p?.completed || at > (p.completedAt ?? p.lastAt ?? 0);
    })
    .sort((a, b) => b[1] - a[1]);
  for (const [lessonId] of started) {
    const hit = findLessonById(lessonId);
    if (hit) return { subjectId: hit.subjectId, lessonId, title: hit.lesson.title };
  }
  return null;
}

export async function GET(req: Request) {
  const [db, me] = await Promise.all([readDb(), userFromRequest(req)]);
  const link = linkFor(db, req);
  const profiles = (link?.childIds ?? [])
    .map((id) => db.users.find((u) => u.id === id && u.role === "student" && !u.blocked))
    .filter((u): u is NonNullable<typeof u> => !!u)
    .map((u) => ({ id: u.id, name: (db.states[u.id]?.name || u.name).trim(), resume: resumeFor(db, u.id) }));
  return NextResponse.json(
    { profiles, canSetUp: me?.role === "parent" || me?.role === "educator", active: me?.id ?? null, linked: !!link },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: Request) {
  let body: { action?: unknown; childId?: unknown; childIds?: unknown } | null;
  try {
    body = (await readJsonLimited(req, 4 * 1024)) as typeof body;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    throw e;
  }

  if (body?.action === "setup") {
    const me = await userFromRequest(req);
    if (!me || (me.role !== "parent" && me.role !== "educator"))
      return NextResponse.json({ error: "A parent or teacher sets up a shared phone." }, { status: 403 });
    const token = deviceToken(req) ?? randomBytes(32).toString("hex");
    const out = await withDbLock(async () => {
      const db = await readDb();
      let allowed: string[];
      if (me.role === "parent") allowed = me.children ?? [];
      else allowed = teacherClasses(db, me.id).flatMap((k) => k.studentIds);
      const wanted = Array.isArray(body?.childIds) ? (body.childIds as unknown[]).filter((x): x is string => typeof x === "string") : allowed;
      const ids = [...new Set(wanted.filter((id) => allowed.includes(id)))].slice(0, 12);
      if (ids.length === 0) return null;
      const key = hash(token);
      const now = Date.now();
      const links = (db.deviceLinks ?? []).filter((l) => l.key !== key);
      links.push({ key, ownerId: me.id, childIds: ids, createdAt: now, lastUsedAt: now });
      db.deviceLinks = links.slice(-2000);
      await writeDb(db);
      return ids.length;
    });
    if (!out) return NextResponse.json({ error: "No children to add." }, { status: 400 });
    const res = NextResponse.json({ ok: true, profiles: out });
    res.cookies.set(DEVICE_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: MAX_AGE_S });
    return res;
  }

  if (body?.action === "switch") {
    const childId = typeof body.childId === "string" ? body.childId : "";
    const previous = tokenFromRequest(req);
    const out = await withDbLock(async () => {
      const db = await readDb();
      const link = linkFor(db, req);
      if (!link || !link.childIds.includes(childId)) return null;
      const child = db.users.find((u) => u.id === childId && u.role === "student" && !u.blocked);
      if (!child) return null;
      link.lastUsedAt = Date.now();
      const token = createSession(db, child.id, previous);
      await writeDb(db);
      return { token, resume: resumeFor(db, child.id) };
    });
    if (!out) return NextResponse.json({ error: "That profile is not on this phone." }, { status: 403 });
    const res = NextResponse.json({ ok: true, resume: out.resume });
    setSessionCookie(res, out.token);
    return res;
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}

export async function DELETE(req: Request) {
  const t = deviceToken(req);
  if (t) {
    const k = hash(t);
    await withDbLock(async () => {
      const db = await readDb();
      db.deviceLinks = (db.deviceLinks ?? []).filter((l) => l.key !== k);
      await writeDb(db);
    });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(DEVICE_COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  return res;
}
