import { NextResponse } from "next/server";
import { featureOn } from "@/lib/consent";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import type { ActivityRecord } from "@/lib/types";
import { readJsonOrNull } from "@/lib/auth-body";
import { LIMITS, take } from "@/lib/auth-rate-limit";

export const runtime = "nodejs";

/** Local yyyy-mm-dd for a timestamp. */
function dayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * POST { feature, minutes? } — heartbeat from a focused tab. The client pings once a
 * minute while the user is actually looking at the page, so the totals are ACTIVE
 * time, not "left a tab open". Silently no-ops when signed out.
 */
export async function POST(req: Request) {
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ ok: false });
  // Usage telemetry is an optional feature for under-18s (src/lib/consent.ts): nothing
  // is recorded until a parent says yes to it.
  if (!featureOn(user, "analytics")) return NextResponse.json({ ok: true });
  // One ping a minute per open tab is normal; more is a script rewriting the database.
  if (take(`activity:${user.id}`, LIMITS.activityPerUser).limited) return NextResponse.json({ ok: false }, { status: 429 });

  const body = await readJsonOrNull(req);
  // Feature names are short slugs from our own client; anything else is "other", so a
  // scripted client can't grow the record with thousands of made-up keys.
  const rawFeature = String(body?.feature ?? "other").slice(0, 40);
  const feature = /^[a-z0-9][a-z0-9_/-]*$/i.test(rawFeature) && !(rawFeature in Object.prototype) ? rawFeature : "other";
  // Trust only small increments so a bad client can't inflate the numbers.
  const minutes = Math.min(5, Math.max(1, Number(body?.minutes) || 1));

  return withDbLock(async () => {
    const db = await readDb();
    db.activity ??= [];
    const day = dayKey(Date.now());
    let rec = db.activity.find((a) => a.userId === user.id && a.day === day);
    if (!rec) {
      rec = { userId: user.id, day, minutes: 0, features: {}, lastAt: Date.now() } as ActivityRecord;
      db.activity.push(rec);
    }
    rec.minutes += minutes;
    const key = Object.hasOwn(rec.features, feature) || Object.keys(rec.features).length < 40 ? feature : "other";
    rec.features[key] = (rec.features[key] ?? 0) + minutes;
    rec.lastAt = Date.now();

    // Keep ~120 days of telemetry.
    const cutoff = dayKey(Date.now() - 120 * 86_400_000);
    db.activity = db.activity.filter((a) => a.day >= cutoff);

    await writeDb(db);
    return NextResponse.json({ ok: true });
  });
}
