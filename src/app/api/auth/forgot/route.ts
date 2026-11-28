import { NextResponse } from "next/server";
import { newToken, readDb, withDbLock, writeDb } from "@/lib/db";
import { mailConfigured, sendMail } from "@/lib/mailer";
import { RESET_TTL_MS, publicOrigin, resetTokenKey } from "@/lib/reset";
import { LIMITS, TOO_MANY, clientIp, take } from "@/lib/auth-rate-limit";
import { readJsonOrNull } from "@/lib/auth-body";

export const runtime = "nodejs";

/**
 * POST { email } — start a password reset.
 *
 * Always answers the same way whether or not the account exists: telling a stranger
 * "no such account" turns this endpoint into a way to discover who has one.
 *
 * With no email provider configured the token is still created and flagged for manual
 * delivery, so an admin can hand the link over. That's the honest fallback for a
 * product that genuinely cannot send email yet.
 */
export async function POST(req: Request) {
  const body = await readJsonOrNull(req);
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 254);

  // Per IP and per address. The per-address key exists whether or not there is an
  // account, so hitting it says nothing about who has one.
  for (const [key, limit] of [
    [`forgot:ip:${clientIp(req)}`, LIMITS.forgotPerIp],
    [`forgot:acct:${email}`, LIMITS.forgotPerAccount],
  ] as const) {
    if (take(key, limit).limited) return NextResponse.json({ error: TOO_MANY }, { status: 429 });
  }

  const generic = {
    ok: true,
    message: "If an account exists for that email, a reset link is on its way. Check your inbox and spam.",
  };
  if (!email) return NextResponse.json(generic);

  const db = await readDb();
  const user = db.users.find((u) => u.email === email);
  if (!user || user.blocked) return NextResponse.json(generic);

  const now = Date.now();
  // (Below, this user's older tokens are dropped: a fresh request invalidates previous links.)

  const token = newToken();
  const link = `${publicOrigin(req)}/reset?token=${token}`;
  const userId = user.id;

  // Only a hash of the token is stored: the link in the email is the one usable copy.
  await withDbLock(async () => {
    const fresh = await readDb();
    fresh.resetTokens = (fresh.resetTokens ?? []).filter((t) => t.userId !== userId && now - t.at < RESET_TTL_MS);
    fresh.resetTokens.push({ token: resetTokenKey(token), userId, at: now, needsManualDelivery: true });
    await writeDb(fresh);
  });

  // Sent after answering, so how long the reply takes says nothing about whether
  // the account exists. The server is long-running, so the send still completes.
  if (mailConfigured()) {
    const to = user.email;
    const name = user.name;
    void (async () => {
      const result = await sendMail(
        to,
        "Reset your Setu password",
        `Hi ${name},\n\nSomeone asked to reset the password for your Setu account.\n\nOpen this link within the hour to choose a new one:\n${link}\n\nIf that wasn't you, ignore this email — nothing has changed.\n\nSetu`
      );
      if (!result.sent) {
        console.error("[forgot] email send failed:", result.reason);
        return;
      }
      await withDbLock(async () => {
        const fresh = await readDb();
        const entry = (fresh.resetTokens ?? []).find((t) => t.token === resetTokenKey(token));
        if (!entry) return;
        entry.needsManualDelivery = false;
        await writeDb(fresh);
      });
    })().catch((e) => console.error(`[forgot] background send failed: ${e instanceof Error ? e.message : "unknown error"}`));
  } else {
    console.warn(`[forgot] no email provider configured; account ${userId} needs the link handed over by an admin.`);
  }
  return NextResponse.json(generic);
}
