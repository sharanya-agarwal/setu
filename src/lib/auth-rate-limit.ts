/**
 * In-memory rate limiting for the sign-in, sign-up, password and AI endpoints.
 *
 * One server process serves Setu, so a Map is enough; it lives on globalThis so a
 * module loaded twice by Next still shares one set of counters. Counters reset when
 * the server restarts, which is acceptable: the limits exist to make guessing
 * passwords slow, not to keep a permanent record.
 *
 * Limits are generous per IP on purpose. A whole class can sit behind one school
 * IP, so the per-IP numbers only stop a flood; the per-account numbers are what stop
 * someone guessing one child's password.
 */

type Bucket = number[];
const store = globalThis as typeof globalThis & { __setuRateLimits?: Map<string, Bucket>; __setuIpSourceLogged?: boolean };

function buckets(): Map<string, Bucket> {
  store.__setuRateLimits ??= new Map();
  return store.__setuRateLimits;
}

function live(key: string, windowMs: number, now: number): Bucket {
  const map = buckets();
  const hits = (map.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length) map.set(key, hits);
  else map.delete(key);
  // Bounded memory: past 20k keys, forget everything older than an hour; past 50k
  // (a flood of made-up keys), drop the oldest-inserted keys outright.
  if (map.size > 20_000) {
    for (const [k, v] of map) if (!v.length || now - v[v.length - 1] > 60 * 60_000) map.delete(k);
  }
  if (map.size > 50_000) {
    let excess = map.size - 40_000;
    for (const k of map.keys()) {
      if (excess-- <= 0) break;
      map.delete(k);
    }
  }
  return hits;
}

export interface Limit {
  /** Most events allowed inside the window. */
  max: number;
  windowMs: number;
}

/** Seconds until the oldest counted event leaves the window (for Retry-After). */
function retryAfter(hits: Bucket, windowMs: number, now: number): number {
  return hits.length ? Math.max(1, Math.ceil((hits[0] + windowMs - now) / 1000)) : 0;
}

/** Is this key already at its limit? Does not count anything. */
export function isLimited(key: string, limit: Limit, now: number = Date.now()): { limited: boolean; retryAfterSec: number } {
  const hits = live(key, limit.windowMs, now);
  return hits.length >= limit.max
    ? { limited: true, retryAfterSec: retryAfter(hits, limit.windowMs, now) }
    : { limited: false, retryAfterSec: 0 };
}

/** Count one event against this key. */
export function hit(key: string, limit: Limit, now: number = Date.now()): void {
  const hits = live(key, limit.windowMs, now);
  hits.push(now);
  buckets().set(key, hits);
}

/** Count one event and say whether it went over the limit. */
export function take(key: string, limit: Limit, now: number = Date.now()): { limited: boolean; retryAfterSec: number } {
  const state = isLimited(key, limit, now);
  if (state.limited) return state;
  hit(key, limit, now);
  return { limited: false, retryAfterSec: 0 };
}

/**
 * Count one event against several keys at once, only if none of them is at its limit
 * (e.g. a per-IP limit plus a site-wide ceiling).
 */
export function takeEach(pairs: [string, Limit][], now: number = Date.now()): { limited: boolean; retryAfterSec: number } {
  for (const [key, limit] of pairs) {
    const state = isLimited(key, limit, now);
    if (state.limited) return state;
  }
  for (const [key, limit] of pairs) hit(key, limit, now);
  return { limited: false, retryAfterSec: 0 };
}

/** Take back the newest event counted against this key (a reserved attempt that succeeded). */
export function unhit(key: string): void {
  const hits = buckets().get(key);
  if (!hits?.length) return;
  hits.pop();
  if (!hits.length) buckets().delete(key);
}

/** Forget a key (e.g. an account's failed sign-ins once it signs in correctly). */
export function clearLimit(key: string): void {
  buckets().delete(key);
}

/**
 * The caller's IP, from a header the client cannot choose.
 *
 * Behind a proxy that sets CF-Connecting-IP, that header is used: the proxy overwrites
 * it with the address that actually connected. True-Client-IP and X-Real-IP are NOT
 * used, since a client can send them. Otherwise (local development) the RIGHT-most
 * X-Forwarded-For entry is used, the one the nearest proxy appended; the left-most is
 * whatever the client wrote.
 *
 * SETU_CLIENT_IP_HEADER names a different header for other proxies.
 * IPv6 addresses are grouped by /64, since one home or phone is given a whole /64.
 */
export function clientIp(req: Request): string {
  const h = req.headers;
  const custom = (process.env.SETU_CLIENT_IP_HEADER ?? "").trim().toLowerCase();
  const primary = custom || "cf-connecting-ip";
  let ip = h.get(primary) ?? "";
  const xff = (h.get("x-forwarded-for") ?? "").split(",").map((p) => p.trim()).filter(Boolean);
  if (!ip) ip = xff[xff.length - 1] ?? "";
  // Once per process, say WHERE the address came from (never the address itself), so
  // the server log shows which header is in use.
  if (!store.__setuIpSourceLogged) {
    store.__setuIpSourceLogged = true;
    console.log(
      `[auth] client IP is taken from ${h.get(primary) ? primary : xff.length ? "the right-most x-forwarded-for entry" : "nothing (unknown)"} ` +
        `(x-forwarded-for has ${xff.length} entr${xff.length === 1 ? "y" : "ies"}).`,
    );
  }
  ip = ip.trim().slice(0, 64);
  if (!ip) return "unknown";
  return ip.includes(":") ? ipv6Prefix(ip) : ip;
}

/** The /64 network of an IPv6 address ("2001:db8:1:2::/64"), or the input if it isn't one. */
function ipv6Prefix(ip: string): string {
  const bare = ip.replace(/^\[|\](:\d+)?$/g, "").split("%")[0].toLowerCase();
  if (/^::ffff:\d+\.\d+\.\d+\.\d+$/.test(bare)) return bare.slice(7); // IPv4-mapped
  const [head, tail] = bare.split("::");
  const left = head ? head.split(":") : [];
  const right = tail !== undefined && tail !== "" ? tail.split(":") : [];
  const groups = tail === undefined ? left : [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill("0"), ...right];
  if (groups.length !== 8 || !groups.every((g) => /^[0-9a-f]{1,4}$/.test(g))) return bare;
  return `${groups.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, "")).join(":")}::/64`;
}

export const MINUTE = 60_000;

/** The limits, in one place so they can be read (and tuned) together. */
export const LIMITS = {
  /** Wrong passwords for one email address before it is locked for a while. */
  loginFailPerAccount: { max: 8, windowMs: 15 * MINUTE },
  /** Wrong passwords from one IP (a school shares one, so this is roomy). */
  loginFailPerIp: { max: 40, windowMs: 15 * MINUTE },
  /** All sign-in attempts from one IP: each one costs a password hash. */
  loginPerIp: { max: 120, windowMs: 15 * MINUTE },
  signupPerIp: { max: 40, windowMs: 60 * MINUTE },
  forgotPerIp: { max: 10, windowMs: 60 * MINUTE },
  forgotPerAccount: { max: 3, windowMs: 60 * MINUTE },
  resetPerIp: { max: 30, windowMs: 15 * MINUTE },
  passwordChangePerUser: { max: 6, windowMs: 15 * MINUTE },
  /** AI endpoints that answer signed-out visitors too. */
  aiPerIp: { max: 40, windowMs: 10 * MINUTE },
  aiPerUser: { max: 60, windowMs: 10 * MINUTE },
  /**
   * Site-wide ceilings that hold however many addresses a flood comes from: new
   * accounts per hour and signed-out AI answers (the AI quota is shared by every child).
   * Far above a normal day.
   */
  signupGlobal: { max: 300, windowMs: 60 * MINUTE },
  aiSignedOutGlobal: { max: 300, windowMs: 10 * MINUTE },
  /** Progress saves per account (the app saves ~0.6 s after each change). */
  stateSavePerUser: { max: 90, windowMs: MINUTE },
  /** Activity pings per account (the app sends one a minute per open tab). */
  activityPerUser: { max: 10, windowMs: MINUTE },
  parentLinkPerUser: { max: 10, windowMs: 60 * MINUTE },
  /**
   * Setu Didi's voice (/api/tts). One request per sentence, plus prefetching the
   * next, so a lesson card is a handful a minute. Cached lines count per user too.
   */
  ttsPerUser: { max: 120, windowMs: 10 * MINUTE },
  /** A day of listening: roughly two hours of lessons read aloud. */
  ttsDailyPerUser: { max: 1500, windowMs: 24 * 60 * MINUTE },
  /** New lines generated by Groq, site-wide (cached lines are free and never counted). */
  ttsGenerateGlobal: { max: 40, windowMs: MINUTE },
} satisfies Record<string, Limit>;

/** The message shown when any sign-in limit trips. Says nothing about whether the account exists. */
export const TOO_MANY_SIGNINS = "Too many sign-in attempts. Please wait 15 minutes, then try again.";
export const TOO_MANY = "Too many requests. Please wait a little, then try again.";
