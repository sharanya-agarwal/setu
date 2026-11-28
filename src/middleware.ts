import { NextResponse, type NextRequest } from "next/server";

/**
 * A guard in front of every API route: cross-site requests may not change anything.
 *
 * The session cookie is SameSite=Lax, which already stops another site's form from
 * posting with it. This is the second lock on the same door: any request that would
 * change something (POST, PUT, PATCH, DELETE) and says it comes from another site is
 * refused before it reaches a route. Requests with no Origin at all (curl, scripts)
 * are judged by Sec-Fetch-Site when a browser sent one.
 *
 * It also refuses bodies over 10 MB by their declared size, before anything reads
 * them. Each route still applies its own, smaller cap (src/lib/auth-body.ts).
 *
 * Kept free of imports beyond next/server: middleware runs in the edge runtime.
 */

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
const MAX_BODY_BYTES = 10 * 1024 * 1024;
const OUR_HOSTS = new Set<string>((process.env.SETU_ALLOWED_HOSTS ?? "").split(",").map((h) => h.trim().toLowerCase()).filter(Boolean));

function hostOf(value: string | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).host.toLowerCase();
  } catch {
    return null;
  }
}

export function middleware(req: NextRequest) {
  if (SAFE_METHODS.has(req.method)) return NextResponse.next();

  const declared = Number(req.headers.get("content-length") ?? "");
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES)
    return NextResponse.json({ error: "That request is too large." }, { status: 413 });

  const origin = req.headers.get("origin");
  if (origin) {
    const from = hostOf(origin);
    const allowed = new Set<string>(OUR_HOSTS);
    for (const h of [req.headers.get("host"), req.headers.get("x-forwarded-host"), req.nextUrl.host]) {
      for (const part of (h ?? "").split(",")) if (part.trim()) allowed.add(part.trim().toLowerCase());
    }
    if (!from || !allowed.has(from))
      return NextResponse.json({ error: "Cross-site requests are not allowed." }, { status: 403 });
  } else if (req.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ error: "Cross-site requests are not allowed." }, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};
