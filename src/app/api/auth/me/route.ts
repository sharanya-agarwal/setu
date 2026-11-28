import { NextResponse } from "next/server";
import { publicUser, readDb } from "@/lib/db";
import { consentViewFor } from "@/lib/consent";
import { userFromRequest } from "@/lib/db";

/** GET: who is signed in, with the parental-consent view for a student. */
export async function GET(req: Request) {
  const account = await userFromRequest(req);
  if (!account) return NextResponse.json({ user: null, role: null });
  const user = publicUser(account);
  // Parental consent (src/lib/consent.ts): which optional features this student can use.
  const consent = consentViewFor(await readDb(), account);
  return NextResponse.json({ user: { ...user, consent }, role: user.role }, { headers: { "Cache-Control": "no-store" } });
}
