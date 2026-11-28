import { createHash } from "crypto";
import { SITE_URL } from "./site";

/** Password reset links die after this. Long enough to find the message, short enough to matter. */
export const RESET_TTL_MS = 60 * 60 * 1000;

/**
 * What the database stores for a reset token: its sha256, never the token itself, so
 * a copy of the database (or a backup) holds no working reset links.
 */
export function resetTokenKey(token: string): string {
  return `r2:${createHash("sha256").update(token).digest("hex")}`;
}

/**
 * The origin to put in a reset link. Never taken from the request in production: the
 * Host header is whatever the caller sends, and "reset link poisoning" works by
 * asking for a reset for someone else with Host: attacker.example, so the emailed
 * link hands their token to the attacker. PUBLIC_ORIGIN overrides the default.
 */
export function publicOrigin(req: Request): string {
  const configured = (process.env.PUBLIC_ORIGIN ?? "").trim().replace(/\/+$/, "");
  if (/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(configured)) return configured;
  if (process.env.NODE_ENV === "production") return SITE_URL;
  return new URL(req.url).origin;
}
