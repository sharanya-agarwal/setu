import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy.
 *
 * What Setu loads: its own scripts, styles, fonts (next/font self-hosts the Google
 * fonts at build time, so nothing is fetched from Google by the browser), images
 * (lesson pictures are local copies of Commons files), its own API, and YouTube
 * videos through the privacy-enhanced youtube-nocookie.com player, only when a
 * student asks for one. Everything else is refused.
 *
 * script-src keeps 'unsafe-inline' because Next.js inlines its page data as small
 * scripts (and the theme script in layout.tsx); a hash would cover only the theme
 * script, and browsers ignore 'unsafe-inline' once any hash or nonce is present,
 * which would break every page. Moving to per-request nonces needs middleware and
 * fully dynamic rendering: a separate change to test in a browser first. Even so,
 * this policy blocks scripts from any other site, plugins, framing, <base> hijacks
 * and form posts elsewhere, and there is no 'unsafe-eval' in production.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "media-src 'self' data: blob:",
  "frame-src https://www.youtube-nocookie.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Two years, every subdomain. (Not "preload": that is a separate, hard-to-undo
  // submission to browser vendors, only worth doing deliberately.)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Microphone: voice answers and a teacher's recorded word. Nothing else.
  // (Fullscreen/autoplay are left at their defaults so the YouTube player's own
  // allow= attribute still works.)
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(self), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
