/**
 * Types for the security layer, kept in their own file so src/lib/db.ts can import
 * them as types only (no runtime import, so no import cycle).
 */

/** Per-session bookkeeping, keyed exactly like db.sessions (the hashed key). */
export interface SessionMeta {
  userId: string;
  /** When the session was created. Sessions die SESSION_ABSOLUTE_MS after this. */
  createdAt: number;
  /** Last time a request used it (updated at most once every SESSION_TOUCH_MS). */
  lastSeenAt: number;
  /**
   * Admins only: this browser session is viewing Setu as a student (src/lib/view-as.ts).
   * Lives on the session, not the account, so the admin's other devices stay in admin
   * mode. Ignored unless the account is an active admin right now.
   */
  viewAs?: "student";
  /** The preview student's board, programme and grade (with viewAs). */
  preview?: { board: string; programme: string; grade: string };
}

/** One security-relevant account action, kept in db.auditLog. */
export interface AuditEntry {
  id: string;
  at: number;
  /** Who did it: the staff account id and display name at the time. */
  actorId: string;
  actorName: string;
  /** Short machine name: "plan.gift", "account.block", "reset.link", ... */
  action: string;
  /** The account acted on, if any. */
  targetId?: string;
  targetName?: string;
  /** Human-readable detail (never a password, token or message body). */
  detail?: string;
}

/** Security bookkeeping that is not about any one user. */
export interface SecurityMeta {
  /** Highest account count seen, and when. The account-drop alarm compares against it. */
  maxUsers?: number;
  maxUsersAt?: number;
  /** Rolling hourly samples of the account count, newest last (kept 14 days). */
  userCounts?: { at: number; n: number }[];
  /** Last time the account-drop alarm fired (so it does not fire every hour). */
  lastDropAlertAt?: number;
}

/**
 * A parent asking to follow a student. Nothing is shared with the parent until the
 * student accepts it from their own account.
 */
export interface ParentLinkRequest {
  id: string;
  parentId: string;
  childId: string;
  at: number;
}
