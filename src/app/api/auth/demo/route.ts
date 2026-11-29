import { NextResponse } from "next/server";
import { publicUser, readDb, withDbLock, writeDb } from "@/lib/db";
import { createSession, setSessionCookie, tokenFromRequest } from "@/lib/auth-session";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";

export const runtime = "nodejs";

/**
 * POST { as: "student" | "teacher" }: one-click sign-in to a seeded demo account, for
 * trying Setu on a local machine. Development only.
 *
 * Public demo: when SETU_PUBLIC_DEMO=1 (set only on the hosted demo, whose database holds
 * nothing but the seeded fictional class), locks 1 and 2 are skipped so anyone can try it.
 * Lock 3 still applies: only seeded demo accounts can be reached.
 *
 * Otherwise three locks, all of which must open:
 *  1. NODE_ENV is not "production" (a production build answers 404, as if the route
 *     did not exist);
 *  2. the request is addressed to this machine (localhost, 127.0.0.1 or [::1]), so a
 *     dev server reachable on a network refuses it when opened by its network address
 *     (the Host header is set by the client, so this guards against accidents, not
 *     against an attacker; lock 1 is the real one);
 *  3. the account is a seeded demo account (demo: true, from `npm run seed:demo`).
 *     Real accounts can never be reached through this route.
 *
 * No password is read, returned or logged. The demo accounts keep their random
 * passwords; this route simply mints a session for them.
 */

const DEMO_EMAILS = {
  student: "asha.demo@setu.test", // the child the demo journey follows
  teacher: "teacher.demo@setu.test",
} as const;

type DemoRole = keyof typeof DEMO_EMAILS;

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

/** The hostname without its port, from the Host header. */
function hostName(req: Request): string {
  const host = (req.headers.get("host") ?? "").trim().toLowerCase();
  if (host.startsWith("[")) return host.slice(0, host.indexOf("]") + 1);
  return host.split(":")[0];
}

const PUBLIC_DEMO = process.env.SETU_PUBLIC_DEMO === "1";

function demoLoginAllowed(req: Request): boolean {
  if (PUBLIC_DEMO) return true;
  if (process.env.NODE_ENV === "production") return false;
  return LOCAL_HOSTS.has(hostName(req));
}

const notFound = () => NextResponse.json({ error: "Not found." }, { status: 404 });

/** GET: whether one-click demo sign-in works here (the landing page asks before showing it). */
export async function GET(req: Request) {
  if (process.env.NODE_ENV === "production" && !PUBLIC_DEMO) return notFound();
  return NextResponse.json({ enabled: demoLoginAllowed(req) });
}

export async function POST(req: Request) {
  if (!demoLoginAllowed(req)) return notFound();

  let body: { as?: unknown } | null;
  try {
    body = (await readJsonLimited(req, 1024)) as typeof body;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    body = null;
  }
  const role = String(body?.as ?? "") as DemoRole;
  if (!(role in DEMO_EMAILS)) return NextResponse.json({ error: "Choose the demo student or the demo teacher." }, { status: 400 });
  const email = DEMO_EMAILS[role];
  const previousToken = tokenFromRequest(req);

  const result = await withDbLock(async () => {
    const db = await readDb();
    const user = db.users.find((u) => u.email === email && u.demo === true);
    if (!user || user.blocked) return null;
    const token = createSession(db, user.id, previousToken);
    await writeDb(db);
    return { token, user: publicUser(user) };
  });

  if (!result)
    return NextResponse.json(
      { error: "The demo class is not set up on this machine yet. Run: npm run seed:demo" },
      { status: 409 }
    );

  const res = NextResponse.json({ user: result.user });
  setSessionCookie(res, result.token);
  return res;
}
