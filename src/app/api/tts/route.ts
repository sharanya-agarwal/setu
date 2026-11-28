import { userFromRequest } from "@/lib/db";
import { readJsonOrNull } from "@/lib/auth-body";
import { LIMITS, hit, isLimited, take } from "@/lib/auth-rate-limit";
import { defaultVoice, speak, spendTtsChars } from "@/lib/tts-server";
import { TTS_MAX_CHARS, isTtsVoice, speakableText } from "@/lib/voice-shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/tts {text, voice?, ephemeral?} -> audio/wav: one line read aloud by the server voice.
 *
 * Signed-in students and teachers only (the people who read lessons). Every
 * "no" is quick and quiet, because the browser has its own voice to fall back on:
 * 204 when the server voice is not available at all, 503 (with Retry-After) when it
 * is busy, this account has listened a lot today, or the site's daily budget is spent.
 * No response ever carries a provider message. `ephemeral: true` lines (ones that name
 * a student) are never written to the server's audio cache.
 */
const VOICE_ROLES = new Set(["student", "educator"]);
function noVoice(status: 204 | 503, retryAfterSec?: number): Response {
  const headers: Record<string, string> = { "Cache-Control": "no-store" };
  if (retryAfterSec) headers["Retry-After"] = String(retryAfterSec);
  return new Response(null, { status, headers });
}

export async function POST(req: Request) {
  const user = await userFromRequest(req).catch(() => null);
  if (!user || user.blocked) return Response.json({ error: "Please sign in." }, { status: 401 });
  if (!VOICE_ROLES.has(user.role)) return noVoice(204);

  const burst = { key: `tts:user:${user.id}`, limit: LIMITS.ttsPerUser };

  // Per-user burst and daily caps. Checked together so a refused request costs nothing.
  for (const [key, limit] of [
    [burst.key, burst.limit],
    [`tts:day:${user.id}`, LIMITS.ttsDailyPerUser],
  ] as const) {
    const state = isLimited(key, limit);
    if (state.limited) return noVoice(503, Math.min(state.retryAfterSec, 3600));
  }

  const body = await readJsonOrNull(req, 4 * 1024);
  const text = speakableText(typeof body?.text === "string" ? body.text : "");
  if (!text || text.length > TTS_MAX_CHARS)
    return Response.json({ error: "Send between 1 and 600 characters of text." }, { status: 400 });
  const voice = isTtsVoice(body?.voice) ? body.voice : defaultVoice();
  const ephemeral = body?.ephemeral === true;

  hit(burst.key, burst.limit);
  hit(`tts:day:${user.id}`, LIMITS.ttsDailyPerUser);

  let overBudget = false;
  const result = await speak(
    text,
    voice,
    () => {
      if (take("tts:generate", LIMITS.ttsGenerateGlobal).limited) return false;
      overBudget = !spendTtsChars(user.id, text.length);
      return !overBudget;
    },
    { store: !ephemeral },
  );
  // Over the day's budget: the browser keeps its own voice for a good while (it caps waits at 10 minutes).
  if (!result.audio) return result.reason === "unavailable" ? noVoice(204) : noVoice(503, overBudget ? 600 : 15);

  return new Response(new Uint8Array(result.audio), {
    status: 200,
    headers: {
      "Content-Type": "audio/wav",
      "Content-Length": String(result.audio.length),
      // The same line in the same voice is always the same audio; a line about one student is not kept.
      "Cache-Control": ephemeral ? "no-store" : "private, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
