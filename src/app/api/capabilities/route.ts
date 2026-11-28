import { NextResponse } from "next/server";
import { aiConfigured, visionConfigured } from "@/lib/ai";
import { mailConfigured } from "@/lib/mailer";
import { ttsAvailable } from "@/lib/tts-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * What this deployment can actually do.
 *
 * A feature that needs a key the server doesn't have is not a feature, it's a page
 * that apologises. The nav and the library ask this first and don't offer what
 * cannot work; AI features show an "AI offline" note instead.
 *
 * Booleans only — never key material, never which provider. Safe to call
 * unauthenticated, because the client needs it before it renders anything.
 *
 * `tts` is whether Setu Didi can speak with the natural server voice. It is a real
 * probe of the model, not "is there a key" (Groq refuses Orpheus until its terms are
 * accepted), cached for 10 minutes and never allowed to hold this answer up long.
 */
export async function GET() {
  return NextResponse.json(
    {
      ai: aiConfigured(),
      vision: visionConfigured(),
      mail: mailConfigured(),
      tts: await ttsAvailable(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
