import { randomBytes } from "crypto";
import type { Db, DbUser } from "./db";
import type { AuditEntry } from "./auth-types";

/**
 * The admin audit log: who did what to which account, and when.
 *
 * Every admin action that changes an account (gifting a plan, blocking, minting a
 * reset link, sending a personal note) is recorded in
 * db.auditLog inside the same save as the change itself, so an action can never
 * land without its record. The console shows it read-only; nothing in the app edits
 * or deletes entries (the oldest fall off past AUDIT_CAP).
 *
 * Entries hold names and ids, never a password, token or message body.
 */

const AUDIT_CAP = 5000;

export function recordAudit(
  db: Db,
  actor: Pick<DbUser, "id" | "name">,
  action: string,
  target?: Pick<DbUser, "id" | "name"> | null,
  detail?: string,
): AuditEntry {
  const entry: AuditEntry = {
    id: randomBytes(8).toString("hex"),
    at: Date.now(),
    actorId: actor.id,
    actorName: actor.name,
    action,
    targetId: target?.id,
    targetName: target?.name,
    detail: detail?.slice(0, 300),
  };
  db.auditLog ??= [];
  db.auditLog.push(entry);
  if (db.auditLog.length > AUDIT_CAP) db.auditLog = db.auditLog.slice(-AUDIT_CAP);
  // One line in the server log too, ids only.
  console.log(`[audit] ${action} by ${actor.id}${target ? ` on ${target.id}` : ""}`);
  return entry;
}
