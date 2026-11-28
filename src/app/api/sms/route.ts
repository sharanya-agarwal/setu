import { NextResponse } from "next/server";
import { newId, readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { childrenOnPhone, phoneKey, teacherClasses } from "@/lib/reach";
import { firstNameKey, parseSmsReply } from "@/lib/sms-parse";
import { SMS_REPLIES, smsQuestion } from "@/lib/sms-kit";
import type { SmsEntry } from "@/lib/reach-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * SIMULATED SMS gateway webhook. No real gateway is connected: today the only sender
 * is the on-screen basic-phone simulator at /phone.
 *
 * POST, form-encoded (the shape most SMS gateways use): From=<number>&Body=<text>
 * and optionally MessageSid=<gateway id> (a retried webhook with the same id is ignored).
 *
 * What it does with the text:
 *  - a known parent number + "1 B": records the answer for that child and replies;
 *  - a phone shared by two children needs the name too ("1 B Asha"), else a help reply;
 *  - an unknown number, an unknown question or text it cannot read: a help reply and
 *    NOTHING is recorded.
 *
 * Answer: JSON { reply, recorded }. The reply is shown on the simulator; it is never sent.
 *
 * Lock: a real gateway would sign its requests. Until one is connected, the route only
 * accepts posts outside production, or with the shared secret in SMS_WEBHOOK_SECRET.
 */

function webhookAllowed(req: Request): boolean {
  const secret = process.env.SMS_WEBHOOK_SECRET;
  if (secret) return new URL(req.url).searchParams.get("key") === secret || req.headers.get("x-setu-sms-key") === secret;
  return process.env.NODE_ENV !== "production";
}

const MAX_BODY = 4 * 1024;

async function readForm(req: Request): Promise<{ from: string; body: string; sid: string } | null> {
  const raw = await req.text();
  if (raw.length > MAX_BODY) return null;
  const type = req.headers.get("content-type") ?? "";
  let get: (k: string) => string;
  if (type.includes("application/json")) {
    let j: Record<string, unknown> = {};
    try {
      j = JSON.parse(raw);
    } catch {
      return null;
    }
    get = (k) => (typeof j[k] === "string" ? (j[k] as string) : "");
  } else {
    const p = new URLSearchParams(raw);
    get = (k) => p.get(k) ?? "";
  }
  return { from: get("From").slice(0, 40), body: get("Body").slice(0, 480), sid: get("MessageSid").slice(0, 80) };
}

export async function POST(req: Request) {
  if (!webhookAllowed(req)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const form = await readForm(req);
  if (!form || !phoneKey(form.from)) return NextResponse.json({ error: "From and Body are needed." }, { status: 400 });

  const result = await withDbLock(async () => {
    const db = await readDb();
    if (form.sid) {
      const dup = (db.smsLog ?? []).find((m) => m.dir === "in" && m.gatewayId === form.sid);
      if (dup) return { reply: dup.reply ?? "", recorded: false, duplicate: true };
    }
    const kids = childrenOnPhone(db, form.from);
    if (kids.length === 0) return { reply: SMS_REPLIES.unknownNumber, recorded: false };
    const parsed = parseSmsReply(form.body);
    if (!parsed.ok) return { reply: SMS_REPLIES.help, recorded: false };
    const q = smsQuestion(parsed.question);
    if (!q) return { reply: SMS_REPLIES.unknownQuestion, recorded: false };
    let child = kids[0];
    if (kids.length > 1) {
      const names = kids.map((k) => firstNameKey(k.name));
      const hit = parsed.name ? kids.find((k) => firstNameKey(k.name) === parsed.name) : undefined;
      if (!hit) return { reply: SMS_REPLIES.whichChild(names.map((n) => n.charAt(0) + n.slice(1).toLowerCase())), recorded: false };
      child = hit;
    }
    const correct = parsed.option === q.answer;
    const reply = correct ? SMS_REPLIES.right : SMS_REPLIES.wrong(q.answer);
    const entry: SmsEntry = {
      id: newId(),
      dir: "in",
      phone: form.from,
      text: form.body.replace(/\s+/g, " ").trim(),
      at: Date.now(),
      childIds: [child.id],
      simulated: true,
      parsed: { question: q.no, option: parsed.option, correct },
      reply,
      ...(form.sid ? { gatewayId: form.sid } : {}),
    };
    db.smsLog = [...(db.smsLog ?? []), entry].slice(-5000);
    await writeDb(db);
    return { reply, recorded: true, child: child.name.split(" (")[0], question: q.no, correct };
  });
  return NextResponse.json({ ...result, simulated: true });
}

/**
 * GET (teachers only): the simulator's inbox. Without ?phone, the family numbers in
 * the teacher's classes; with ?phone, the simulated messages to and from that number.
 */
export async function GET(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Teachers only." }, { status: 403 });
  const db = await readDb();
  const mine = new Set(teacherClasses(db, me.id).flatMap((k) => k.studentIds));
  const kids = db.users.filter((u) => mine.has(u.id) && u.role === "student" && u.parentPhone);
  const phones = new Map<string, { phone: string; children: string[] }>();
  for (const u of kids) {
    const k = phoneKey(u.parentPhone);
    const row = phones.get(k) ?? { phone: u.parentPhone as string, children: [] };
    row.children.push(u.name);
    phones.set(k, row);
  }
  const want = new URL(req.url).searchParams.get("phone");
  if (!want) return NextResponse.json({ phones: [...phones.values()] }, { headers: { "Cache-Control": "no-store" } });
  const k = phoneKey(want);
  if (!phones.has(k)) return NextResponse.json({ error: "That number is not in your class." }, { status: 404 });
  const messages = (db.smsLog ?? [])
    .filter((m) => phoneKey(m.phone) === k)
    .slice(-40)
    .map((m) => ({ id: m.id, dir: m.dir, text: m.text, at: m.at, reply: m.reply ?? null }));
  return NextResponse.json({ messages }, { headers: { "Cache-Control": "no-store" } });
}
