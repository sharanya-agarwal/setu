import { NextResponse } from "next/server";
import { userFromRequest } from "@/lib/db";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";
import { aiConfigured, askAI, stripReasoning } from "@/lib/ai";
import { KIT_SMS_EN, SMS_MAX_CHARS, type KitLevel } from "@/lib/sms-kit";

export const runtime = "nodejs";

const LEVELS: KitLevel[] = ["new", "start", "build", "ready"];

/**
 * POST { language, level }: an AI DRAFT of one closure SMS in the parents' language.
 *
 * The teacher must read it before it is "sent" (and sending is simulated anyway). The
 * AI may know a small or mostly spoken language badly, so the screen keeps the draft
 * labelled until she edits or accepts it, and she can always write it herself.
 * With no AI key: 503 and the page says to write the message by hand.
 */
export async function POST(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Teachers only." }, { status: 403 });
  let body: { language?: unknown; level?: unknown } | null;
  try {
    body = (await readJsonLimited(req, 2 * 1024)) as typeof body;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    throw e;
  }
  const language = typeof body?.language === "string" ? body.language.replace(/[^\p{L}\p{M}\s()\-]/gu, "").trim().slice(0, 40) : "";
  const level = LEVELS.find((l) => l === body?.level);
  if (!language || !level) return NextResponse.json({ error: "language and level are needed." }, { status: 400 });
  if (!aiConfigured()) return NextResponse.json({ error: "ai_offline" }, { status: 503 });

  const source = KIT_SMS_EN[level];
  const system =
    "You translate one short SMS from a school teacher to parents. Output ONLY the translated SMS, no quotes, no notes. " +
    `Hard limit: ${SMS_MAX_CHARS} characters. Keep the word "Setu", the question number, and the option letters A, B, C exactly as Latin letters, ` +
    "and keep the reply instruction (question number then the letter), because the reply is read by a machine. Use simple everyday words a parent would use. " +
    "If you do not know the language well, still give your best attempt; a teacher will check it.";
  try {
    const raw = await askAI(system, [{ role: "user", content: `Language: ${language}\nSMS: ${source}` }], 300);
    const text = stripReasoning(raw).replace(/^["'“”]+|["'“”]+$/g, "").replace(/\s+/g, " ").trim();
    if (!text) return NextResponse.json({ error: "ai_empty" }, { status: 502 });
    return NextResponse.json({ text, aiDraft: true, overLimit: text.length > SMS_MAX_CHARS, source });
  } catch (e) {
    console.warn("[closure draft] AI failed:", (e as Error)?.message?.slice(0, 200));
    return NextResponse.json({ error: "ai_offline" }, { status: 503 });
  }
}
