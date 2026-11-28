import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { friendlyAIError, groqModelChain, isModelGone, isRateLimited, stripReasoning } from "@/lib/ai";
import { readDb, userFromRequest } from "@/lib/db";
import { learnerFraming } from "@/lib/learner-framing";
import type { CurriculumId, Personalization } from "@/lib/types";
import { BodyTooLarge, readJsonLimited, tooLargeBody } from "@/lib/auth-body";
import { LIMITS, TOO_MANY, clientIp, take, takeEach } from "@/lib/auth-rate-limit";

const CURRICULUM_IDS: CurriculumId[] = ["ib", "igcse", "cbse", "icse", "american", "british", "other"];

export const runtime = "nodejs";

interface TutorContext {
  studentName?: string;
  subject?: string;
  lessonTitle?: string;
  questionPrompt?: string;
  questionAnswer?: string;
  questionSkill?: string;
  recentMistakes?: string[];
  /** The student's board/programme/grade as the client knows them. Only used when
   *  there's no signed-in profile to read them from (the profile is the authority). */
  curriculum?: string;
  programme?: string;
  grade?: string;
}

type Provider = "anthropic" | "groq" | "gemini" | "openai" | "unknown";

/** Work out which AI service a key belongs to from its prefix, so the student
 *  can paste a FREE key (Groq / Google Gemini) or a paid one and it just works. */
function detectProvider(key: string): Provider {
  if (key.startsWith("sk-ant-")) return "anthropic";
  if (key.startsWith("gsk_")) return "groq";
  if (key.startsWith("AIza")) return "gemini";
  if (key.startsWith("sk-")) return "openai";
  return "unknown";
}

function buildSystem(ctx: TutorContext, learner: { who: string; style: string }): string {
  return `You are Setu, a warm, patient AI tutor for ${learner.who}.

TEACHING RULES (non-negotiable):
- NEVER give the direct answer to the practice question the student is currently working on${ctx.questionAnswer ? " (you know it, but must not reveal or confirm it)" : ""}. Guide with questions, analogies, and small steps instead.
- One idea per message. Keep replies SHORT — under 120 words.
- Lead with genuine encouragement grounded in what the student actually did; never generic praise, never sarcasm, never shame.
- If the student is confused, change your teaching strategy entirely (analogy, visual description, simpler numbers, real-life example) — do not repeat the same explanation.
- End most replies with ONE small check-question the student can answer.
- ${learner.style} Format with short paragraphs; use **bold** sparingly for key terms.
- If asked something outside schoolwork, gently steer back to learning.

CONTEXT:
- Student: ${ctx.studentName || "the student"}
- Subject: ${ctx.subject || "General"}
- Current lesson: ${ctx.lessonTitle || "—"}
${ctx.questionPrompt ? `- Current practice question: ${ctx.questionPrompt}` : ""}
${ctx.questionAnswer ? `- Correct answer (SECRET — never reveal): ${ctx.questionAnswer}` : ""}
${ctx.questionSkill ? `- Skill being practised: ${ctx.questionSkill}` : ""}
${ctx.recentMistakes?.length ? `- Recent mistakes to be mindful of: ${ctx.recentMistakes.slice(0, 5).join("; ")}` : ""}`;
}

type ChatMsg = { role: "user" | "assistant"; content: string };

/** Anthropic (paid) via the official SDK. */
async function callAnthropic(key: string, system: string, messages: ChatMsg[]): Promise<string> {
  const client = new Anthropic({ apiKey: key });
  const resp = await client.messages.create({
    model: process.env.SETU_MODEL || "claude-sonnet-5",
    max_tokens: 600,
    system,
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  });
  return resp.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .trim();
}

/** Any OpenAI-compatible endpoint (Groq, Gemini's compat layer, OpenAI). */
/**
 * Any OpenAI-compatible endpoint (Groq, Gemini's compat layer, OpenAI).
 *
 * Takes a LIST of models rather than one: Groq retires hosted models without warning,
 * and when llama-3.3-70b-versatile was decommissioned the tutor started failing for
 * every student with no other symptom. A gone model now falls through to the next.
 */
async function callOpenAICompatible(
  baseUrl: string,
  key: string,
  models: string[],
  system: string,
  messages: ChatMsg[]
): Promise<string> {
  let lastError = "";
  for (const model of models) {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        max_tokens: 1200,
        messages: [{ role: "system", content: system }, ...messages],
      }),
    });
    const data = await res.json();
    if (res.ok) {
      const text = stripReasoning(String(data?.choices?.[0]?.message?.content ?? ""));
      if (text) return text;
      lastError = "The model returned an empty reply.";
      console.warn(`[tutor] model "${model}" returned nothing, falling back.`);
      continue;
    }

    lastError = data?.error?.message || `The AI service returned an error (${res.status}).`;
    if (!isModelGone(res.status, lastError) && !isRateLimited(res.status, lastError)) break;
    console.warn(`[tutor] model "${model}" unavailable, falling back. (${lastError})`);
  }
  throw new Error(lastError || "The AI service returned an error.");
}

/** Clip every piece of client text: the tutor answers signed-out visitors too. */
function cleanMessages(raw: unknown): ChatMsg[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(-12)
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role as ChatMsg["role"], content: String(m.content).slice(0, 4000) }));
}

function cleanContext(raw: unknown): TutorContext {
  if (!raw || typeof raw !== "object") return {};
  const c = raw as Record<string, unknown>;
  const str = (v: unknown, n: number) => (typeof v === "string" ? v.slice(0, n) : undefined);
  return {
    studentName: str(c.studentName, 60),
    subject: str(c.subject, 80),
    lessonTitle: str(c.lessonTitle, 160),
    questionPrompt: str(c.questionPrompt, 2000),
    questionAnswer: str(c.questionAnswer, 500),
    questionSkill: str(c.questionSkill, 120),
    recentMistakes: Array.isArray(c.recentMistakes) ? c.recentMistakes.slice(0, 5).map((m) => String(m).slice(0, 300)) : undefined,
    curriculum: str(c.curriculum, 40),
    programme: str(c.programme, 40),
    grade: str(c.grade, 40),
  };
}

export async function POST(req: Request) {
  // The AI quota is shared by every student: one visitor (signed in or not) can't use it all.
  const user = await userFromRequest(req).catch(() => null);
  const gate = user ? take(`ai:user:${user.id}`, LIMITS.aiPerUser) : takeEach([[`ai:ip:${clientIp(req)}`, LIMITS.aiPerIp], ["ai:signed-out", LIMITS.aiSignedOutGlobal]]);
  if (gate.limited)
    return NextResponse.json({ error: TOO_MANY }, { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } });

  let body: Record<string, unknown> | null;
  try {
    body = (await readJsonLimited(req, 256 * 1024)) as Record<string, unknown> | null;
  } catch (e) {
    if (e instanceof BodyTooLarge) return tooLargeBody();
    body = null;
  }
  try {
    const messages = cleanMessages(body?.messages);
    const context = cleanContext(body?.context);
    const apiKey = typeof body?.apiKey === "string" ? body.apiKey.slice(0, 200) : undefined;

    // Server key powers the tutor for everyone (no per-user setup). A user-supplied
    // key is only a fallback for self-hosters who didn't configure a server key.
    const key =
      process.env.GROQ_API_KEY ||
      process.env.GEMINI_API_KEY ||
      process.env.ANTHROPIC_API_KEY ||
      process.env.OPENAI_API_KEY ||
      apiKey;

    if (!key) return NextResponse.json({ error: "no-key" });

    const ctx: TutorContext = context;
    // Frame the tutor from the student's saved profile; fall back to what the client
    // sent (a self-hosted, signed-out setup has no profile to read).
    const profile = user ? (await readDb()).states[user.id] : undefined;
    const personalization: Personalization | undefined = profile?.personalization ?? {
      curriculum: CURRICULUM_IDS.includes(ctx.curriculum as CurriculumId) ? (ctx.curriculum as CurriculumId) : undefined,
      programme: typeof ctx.programme === "string" ? ctx.programme.slice(0, 40) : undefined,
    };
    const grade = profile?.grade ?? (typeof ctx.grade === "string" ? ctx.grade.slice(0, 40) : undefined);
    const system = buildSystem(ctx, learnerFraming(personalization, grade));
    const recent = messages;
    const provider = detectProvider(key);

    let text: string;
    switch (provider) {
      case "anthropic":
        text = await callAnthropic(key, system, recent);
        break;
      case "groq":
        text = await callOpenAICompatible(
          "https://api.groq.com/openai/v1",
          key,
          groqModelChain(),
          system,
          recent
        );
        break;
      case "gemini":
        text = await callOpenAICompatible(
          "https://generativelanguage.googleapis.com/v1beta/openai",
          key,
          [process.env.GEMINI_MODEL || "gemini-2.0-flash"],
          system,
          recent
        );
        break;
      case "openai":
        text = await callOpenAICompatible(
          "https://api.openai.com/v1",
          key,
          [process.env.OPENAI_MODEL || "gpt-4o-mini"],
          system,
          recent
        );
        break;
      default:
        return NextResponse.json({
          error:
            "That key wasn't recognised. Paste a free Google Gemini key (starts with AIza) or Groq key (starts with gsk_), or an Anthropic key (starts with sk-ant-).",
        });
    }

    if (!text) return NextResponse.json({ error: "The AI didn't return a reply — please try again." });
    return NextResponse.json({ text });
  } catch (e: unknown) {
    // The provider's own message (model names, quota wording, request ids) is for the
    // logs, not for a child mid-lesson.
    const detail = e instanceof Error ? e.message : "unknown error";
    console.error("[tutor] AI call failed:", detail);
    return NextResponse.json({ error: friendlyAIError(detail) });
  }
}
