import { NextResponse } from "next/server";
import { newId, readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";
import { buildRoster, phoneKey, teacherClasses } from "@/lib/reach";
import { checkSmsText, type KitLevel } from "@/lib/sms-kit";
import type { SmsEntry } from "@/lib/reach-types";

export const runtime = "nodejs";

const LEVELS: KitLevel[] = ["new", "start", "build", "ready"];

/**
 * POST { classId, messages: { start?: text, build?: text, ready?: text, new?: text } }
 *
 * The "School closed" kit. SENDING IS SIMULATED: no SMS gateway is connected. For each
 * level group, one "out" row per family phone is written to the SMS log, so the
 * basic-phone simulator (/phone) shows what the family would have received. Each text
 * must be 1-160 characters; a longer one is refused, never cut.
 *
 * A phone shared by children in two groups gets both messages.
 */
export async function POST(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Teachers only." }, { status: 403 });
  let body: { classId?: unknown; messages?: Record<string, unknown> } | null;
  try {
    body = (await readJsonLimited(req, 8 * 1024)) as typeof body;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    throw e;
  }
  const classId = typeof body?.classId === "string" ? body.classId : "";
  const texts: Partial<Record<KitLevel, string>> = {};
  for (const lv of LEVELS) {
    const raw = body?.messages?.[lv];
    if (raw === undefined) continue;
    const c = checkSmsText(String(raw));
    if (!c.ok) return NextResponse.json({ error: c.error === "too_long" ? `The ${lv} message is over 160 characters.` : `The ${lv} message is empty.`, level: lv, code: c.error }, { status: 400 });
    texts[lv] = c.text;
  }

  const result = await withDbLock(async () => {
    const db = await readDb();
    const klass = teacherClasses(db, me.id).find((k) => k.id === classId);
    if (!klass) return null;
    const roster = buildRoster(db, klass);
    const now = Date.now();
    const out: SmsEntry[] = [];
    for (const lv of LEVELS) {
      const text = texts[lv];
      if (!text) continue;
      const byPhone = new Map<string, { phone: string; ids: string[] }>();
      for (const c of roster.children) {
        if (c.level !== lv || !c.phone) continue;
        const k = phoneKey(c.phone);
        const row = byPhone.get(k) ?? { phone: c.phone, ids: [] };
        row.ids.push(c.id);
        byPhone.set(k, row);
      }
      for (const { phone, ids } of byPhone.values())
        out.push({ id: newId(), dir: "out", phone, text, at: now, childIds: ids, simulated: true });
    }
    db.smsLog = [...(db.smsLog ?? []), ...out].slice(-5000);
    await writeDb(db);
    const noPhone = roster.children.filter((c) => !c.phone).map((c) => c.name);
    return { queued: out.length, phones: new Set(out.map((m) => phoneKey(m.phone))).size, noPhone };
  });
  if (!result) return NextResponse.json({ error: "That class is not yours." }, { status: 404 });
  return NextResponse.json({ ok: true, simulated: true, ...result });
}
