import { newId, type Db, type DbUser } from "./db";
import { push } from "./notify";
import { FAMILY_CHILD_LIMIT, FREE_CHILD_LIMIT } from "./types";

/**
 * Linking a parent account to a student.
 *
 * Linking used to happen the moment a parent typed a student's email or Setu ID.
 * Setu IDs travel in study-buddy invite links, so any adult who saw one could
 * "link" a child they had never met: read their mistakes, set them homework, and put
 * a title of their choosing on the child's screen. Now a parent can only ASK. The
 * student sees the parent's name and email and accepts or declines from their own
 * account; nothing is shared before that.
 *
 * What the parent is told never depends on whether the student exists, so the form
 * cannot be used to find out who has an account.
 */

export const REQUEST_SENT =
  "Request sent. If that is a student account on Setu, they will see it next time they open Setu. Once they accept, they appear here.";

const MAX_PENDING_PER_PARENT = 10;
/** Requests nobody answered fade after a fortnight. */
const REQUEST_TTL_MS = 14 * 24 * 60 * 60 * 1000;

function findStudent(db: Db, ref: string): DbUser | undefined {
  const raw = ref.trim();
  const lc = raw.toLowerCase();
  return db.users.find((u) => (u.role ?? "student") === "student" && !u.blocked && (u.email === lc || u.id === raw));
}

function linkedParentOf(db: Db, childId: string): DbUser | undefined {
  return db.users.find((u) => u.role === "parent" && (u.children ?? []).includes(childId));
}

export function childLimitFor(parent: DbUser): number {
  return parent.plan === "family" ? FAMILY_CHILD_LIMIT : FREE_CHILD_LIMIT;
}

export function prunePendingLinks(db: Db, now: number = Date.now()): void {
  const ids = new Set(db.users.map((u) => u.id));
  db.parentLinkRequests = (db.parentLinkRequests ?? []).filter(
    (r) => now - r.at < REQUEST_TTL_MS && ids.has(r.parentId) && ids.has(r.childId),
  );
}

/**
 * A parent asks to follow a student (the caller saves). `ok` is false only for
 * problems on the parent's own side (limits); a missing student still reads as sent.
 */
export function requestParentLink(db: Db, parent: DbUser, ref: string): { ok: boolean; message: string; status: number } {
  const now = Date.now();
  prunePendingLinks(db, now);
  const me = db.users.find((u) => u.id === parent.id) ?? parent;
  const limit = childLimitFor(me);
  if ((me.children ?? []).length >= limit)
    return {
      ok: false,
      status: 403,
      message:
        limit >= FAMILY_CHILD_LIMIT
          ? `A parent account can follow up to ${FAMILY_CHILD_LIMIT} children.`
          : `A parent account can follow up to ${FREE_CHILD_LIMIT} children.`,
    };

  const requests = (db.parentLinkRequests ??= []);
  if (requests.filter((r) => r.parentId === me.id).length >= MAX_PENDING_PER_PARENT)
    return { ok: false, status: 429, message: "You have several requests waiting already. Give them time to be answered." };

  const child = findStudent(db, ref);
  if (!child || child.id === me.id) return { ok: true, status: 200, message: REQUEST_SENT };
  if ((me.children ?? []).includes(child.id))
    return { ok: false, status: 409, message: `${child.name} is already linked to your account.` };
  if (requests.some((r) => r.parentId === me.id && r.childId === child.id)) return { ok: true, status: 200, message: REQUEST_SENT };

  const request = { id: newId(), parentId: me.id, childId: child.id, at: now };
  requests.push(request);
  // Name-free: the newest unread notification is what a lock screen shows. The
  // parent's name and email are on the dashboard card, behind the student's sign-in.
  push(db, child.id, {
    kind: "parent-linked",
    title: "A parent account asked to connect to you",
    body: "Open your dashboard to see who it is, then accept or decline.",
    href: "/",
    dedupe: `parent-req:${request.id}`,
  });
  return { ok: true, status: 200, message: REQUEST_SENT };
}

/** The requests waiting for this student, with who is asking. */
export function pendingForChild(db: Db, childId: string): { id: string; parentName: string; parentEmail: string; at: number }[] {
  prunePendingLinks(db);
  return (db.parentLinkRequests ?? [])
    .filter((r) => r.childId === childId)
    .map((r) => {
      const p = db.users.find((u) => u.id === r.parentId);
      return p ? { id: r.id, parentName: p.name, parentEmail: p.email, at: r.at } : null;
    })
    .filter((x): x is NonNullable<typeof x> => !!x)
    .sort((a, b) => b.at - a.at);
}

/** The student answers a request (the caller saves). */
export function answerParentLink(db: Db, child: DbUser, requestId: string, accept: boolean): { ok: boolean; message: string; status: number } {
  prunePendingLinks(db);
  const requests = db.parentLinkRequests ?? [];
  const request = requests.find((r) => r.id === requestId && r.childId === child.id);
  if (!request) return { ok: false, status: 404, message: "That request is no longer waiting." };
  db.parentLinkRequests = requests.filter((r) => r.id !== request.id);
  if (!accept) return { ok: true, status: 200, message: "Declined. They have not been told who you are." };

  const parent = db.users.find((u) => u.id === request.parentId && u.role === "parent" && !u.blocked);
  if (!parent) return { ok: false, status: 404, message: "That parent account no longer exists." };
  const other = linkedParentOf(db, child.id);
  if (other && other.id !== parent.id)
    return { ok: false, status: 409, message: "You are already connected to a parent account. A student can have one." };
  parent.children ??= [];
  if (parent.children.length >= childLimitFor(parent))
    return { ok: false, status: 409, message: "That parent account cannot add another child right now." };
  if (!parent.children.includes(child.id)) parent.children.push(child.id);
  // Any other parent's waiting request for this student can no longer succeed.
  db.parentLinkRequests = db.parentLinkRequests.filter((r) => r.childId !== child.id);

  push(db, parent.id, {
    kind: "parent-linked",
    title: `${child.name} accepted your request`,
    body: "You can now follow their progress and set homework.",
    href: "/parent",
    dedupe: `parent-ok:${request.id}`,
  });
  return { ok: true, status: 200, message: "Connected." };
}
