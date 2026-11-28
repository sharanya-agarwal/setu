import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { ORPHEUS_MAX_CHARS, chunkText, isTtsVoice, type TtsVoice } from "@/lib/voice-shared";

/**
 * Setu Didi's voice on the server: Orpheus on Groq, with a disk cache.
 *
 * Fails soft by design. The browser always has a voice of its own to fall back on,
 * so every failure here (no key, terms not accepted, model retired, rate limited,
 * Groq down) becomes "not available" quickly, never an error a child sees. Raw
 * provider messages are logged in short form and never returned.
 *
 * Only Setu Didi's speech is stored (generated audio of lesson text, keyed by a
 * hash). Nothing here ever receives, stores or forwards a child's voice.
 */

const GROQ_SPEECH_URL = "https://api.groq.com/openai/v1/audio/speech";

/** Groq retires models without warning, so the id is an env var with today's model as the default. */
export function ttsModel(): string {
  return (process.env.GROQ_TTS_MODEL ?? "").trim() || "canopylabs/orpheus-v1-english";
}

/** Setu Didi's default voice (SETU_DIDI_VOICE), a warm female voice unless SETU_DIDI_VOICE changes it. */
export function defaultVoice(): TtsVoice {
  const v = (process.env.SETU_DIDI_VOICE ?? "").trim().toLowerCase();
  return isTtsVoice(v) ? v : "hannah";
}

function groqKey(): string | null {
  return (process.env.GROQ_API_KEY ?? "").trim() || null;
}

// ---------- availability ----------

type Health = {
  /** Last probe or real call said the model works. null = never asked. */
  ok: boolean | null;
  /** When `ok` was last set by a probe or a definite answer. */
  checkedAt: number;
  /** Do not call Groq before this time (after a 429, a 5xx, or a refusal). */
  downUntil: number;
  probing?: Promise<boolean>;
};

const g = globalThis as typeof globalThis & {
  __setuTtsBudget?: Budget;
  __setuTtsHealth?: Health;
  __setuTtsInflight?: Map<string, Promise<Buffer | null>>;
  __setuTtsIndex?: Promise<CacheIndex>;
};

function health(): Health {
  g.__setuTtsHealth ??= { ok: null, checkedAt: 0, downUntil: 0 };
  return g.__setuTtsHealth;
}

const PROBE_TTL_MS = 10 * 60_000;

/** Terms not accepted, wrong key, model gone: nothing will work until a person fixes it. */
function markRefused(reason: string): void {
  const h = health();
  if (h.ok !== false) console.warn(`[tts] Orpheus unavailable (${reason}); lessons use the browser voice.`);
  h.ok = false;
  h.checkedAt = Date.now();
  h.downUntil = Date.now() + PROBE_TTL_MS;
}

function markWorking(): void {
  const h = health();
  if (h.ok === false) console.log("[tts] Orpheus is available again.");
  h.ok = true;
  h.checkedAt = Date.now();
  h.downUntil = 0;
}

/** A short pause (rate limit, server error): try again soon, without saying the model is gone. */
function markBusy(ms: number): void {
  const h = health();
  h.downUntil = Math.max(h.downUntil, Date.now() + ms);
}

/** True while Groq should not be called at all. */
function isDown(): boolean {
  const h = health();
  if (!groqKey()) return true;
  if (Date.now() < h.downUntil) return true;
  return false;
}

/**
 * Can Setu Didi speak with the server voice? Probes Groq with one tiny line at most
 * once every 10 minutes, and not at all while real lines keep succeeding (each success
 * refreshes the answer).
 * Waits at most `waitMs` for a probe in flight; past that it answers with what it
 * last knew, and false if it never knew.
 */
export async function ttsAvailable(waitMs = 3500): Promise<boolean> {
  if (!groqKey()) return false;
  const h = health();
  const fresh = h.ok !== null && Date.now() - h.checkedAt < PROBE_TTL_MS;
  if (fresh) return !!h.ok && Date.now() >= h.downUntil;
  if (Date.now() < h.downUntil) return false;
  h.probing ??= synthesize("Hi.", defaultVoice())
    .then((buf) => !!buf)
    .catch(() => false)
    .finally(() => {
      h.probing = undefined;
    });
  const timeout = new Promise<boolean>((r) => setTimeout(() => r(h.ok === true), waitMs));
  return Promise.race([h.probing, timeout]);
}

// ---------- daily spend (characters sent to Groq) ----------

type Budget = { day: string; total: number; perUser: Map<string, number> };

function envChars(name: string, fallback: number): number {
  const n = Number(process.env[name]);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : fallback;
}

/** India's calendar day, so the budget resets at midnight IST. */
function istDay(now = Date.now()): string {
  return new Date(now + 330 * 60_000).toISOString().slice(0, 10);
}

function budget(): Budget {
  const day = istDay();
  if (!g.__setuTtsBudget || g.__setuTtsBudget.day !== day) g.__setuTtsBudget = { day, total: 0, perUser: new Map() };
  return g.__setuTtsBudget;
}

/**
 * Spend `chars` of today's Orpheus budget for `userId`, or say no. Counted only when
 * Groq is really called (cached lines are free). Site-wide TTS_DAILY_CHARS (default
 * 300,000) bounds the day's cost whatever many accounts do; TTS_USER_DAILY_CHARS
 * (default 30,000, several hours of lessons) stops one account using it all up.
 * Once spent, lessons quietly use the device voice until midnight IST.
 */
export function spendTtsChars(userId: string, chars: number): boolean {
  const b = budget();
  const mine = b.perUser.get(userId) ?? 0;
  if (b.total + chars > envChars("TTS_DAILY_CHARS", 300_000)) return false;
  if (mine + chars > envChars("TTS_USER_DAILY_CHARS", 30_000)) return false;
  b.total += chars;
  b.perUser.set(userId, mine + chars);
  return true;
}

// ---------- Groq call ----------

class Refused extends Error {}

/** One Orpheus request (<= 200 characters). Returns WAV bytes, or null on a soft failure. */
async function orpheus(text: string, voice: TtsVoice, signal: AbortSignal): Promise<Buffer | null> {
  const key = groqKey();
  if (!key) return null;
  let res: Response;
  try {
    res = await fetch(GROQ_SPEECH_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: ttsModel(), voice, input: text, response_format: "wav" }),
      signal,
    });
  } catch {
    markBusy(20_000);
    return null;
  }
  if (res.ok) {
    const type = res.headers.get("content-type") ?? "";
    const buf = Buffer.from(await res.arrayBuffer());
    if (!/audio|octet-stream/i.test(type) || buf.length < 64) {
      markBusy(30_000);
      return null;
    }
    markWorking();
    return buf;
  }
  // Read the reason, but never pass it on: it can carry org ids and billing links.
  const body = await res.text().catch(() => "");
  const code = /"code"\s*:\s*"([^"]+)"/.exec(body)?.[1] ?? "";
  if (res.status === 429 || /rate_limit/i.test(code)) {
    const retry = Number(res.headers.get("retry-after"));
    markBusy(Math.min(120, Number.isFinite(retry) && retry > 0 ? retry : 20) * 1000);
    return null;
  }
  if (
    res.status === 401 ||
    res.status === 403 ||
    res.status === 404 ||
    /terms_required|model_not_found|model_decommissioned|invalid_api_key/i.test(code)
  ) {
    markRefused(code || `HTTP ${res.status}`);
    throw new Refused(code);
  }
  if (res.status >= 500) {
    markBusy(20_000);
    return null;
  }
  // Another 4xx: something about this text (not the service). Do not mark the model down.
  console.warn(`[tts] Orpheus declined a line (${code || `HTTP ${res.status}`}).`);
  return null;
}

// ---------- WAV joining ----------

interface Wav {
  fmt: Buffer;
  data: Buffer;
}

/** Find the fmt and data chunks of a RIFF/WAVE file. Tolerates a streaming header with an unknown data size. */
function parseWav(buf: Buffer): Wav | null {
  if (buf.length < 44 || buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WAVE") return null;
  let off = 12;
  let fmt: Buffer | null = null;
  while (off + 8 <= buf.length) {
    const id = buf.toString("ascii", off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    const start = off + 8;
    if (id === "fmt ") fmt = buf.subarray(start, Math.min(buf.length, start + size));
    if (id === "data") {
      const end = size === 0 || size === 0xffffffff || start + size > buf.length ? buf.length : start + size;
      return fmt ? { fmt, data: buf.subarray(start, end) } : null;
    }
    off = start + size + (size % 2);
  }
  return null;
}

/** One WAV file from several with the same format (consecutive Orpheus pieces of a line). */
function joinWavs(parts: Buffer[]): Buffer | null {
  if (parts.length === 1) return parts[0];
  const wavs = parts.map(parseWav);
  if (wavs.some((w) => !w)) return null;
  const first = wavs[0]!;
  if (wavs.some((w) => !w!.fmt.equals(first.fmt))) return null;
  const dataLen = wavs.reduce((n, w) => n + w!.data.length, 0);
  const header = Buffer.alloc(12 + 8 + first.fmt.length + 8);
  header.write("RIFF", 0, "ascii");
  header.writeUInt32LE(header.length - 8 + dataLen, 4);
  header.write("WAVE", 8, "ascii");
  header.write("fmt ", 12, "ascii");
  header.writeUInt32LE(first.fmt.length, 16);
  first.fmt.copy(header, 20);
  const dataAt = 20 + first.fmt.length;
  header.write("data", dataAt, "ascii");
  header.writeUInt32LE(dataLen, dataAt + 4);
  return Buffer.concat([header, ...wavs.map((w) => w!.data)]);
}

// ---------- disk cache (size-capped LRU) ----------

const CACHE_DIR = path.join(process.cwd(), "data", "tts-cache");

function cacheCapBytes(): number {
  const mb = Number(process.env.TTS_CACHE_MB);
  return (Number.isFinite(mb) && mb > 0 ? mb : 200) * 1024 * 1024;
}

interface CacheIndex {
  /** file name -> size and last use (ms) */
  files: Map<string, { size: number; used: number }>;
  total: number;
}

async function cacheIndex(): Promise<CacheIndex> {
  g.__setuTtsIndex ??= (async () => {
    const idx: CacheIndex = { files: new Map(), total: 0 };
    try {
      await fs.mkdir(CACHE_DIR, { recursive: true });
      for (const name of await fs.readdir(CACHE_DIR)) {
        if (!/^[0-9a-f]{64}\.wav$/.test(name)) {
          // Leftover temp files from a crash mid-write.
          if (name.endsWith(".tmp")) await fs.unlink(path.join(CACHE_DIR, name)).catch(() => undefined);
          continue;
        }
        const st = await fs.stat(path.join(CACHE_DIR, name)).catch(() => null);
        if (!st) continue;
        idx.files.set(name, { size: st.size, used: st.mtimeMs });
        idx.total += st.size;
      }
    } catch {
      /* no data disk: the cache simply stays empty */
    }
    return idx;
  })();
  return g.__setuTtsIndex;
}

export function cacheKey(model: string, voice: string, text: string): string {
  return createHash("sha256").update(`${model}\u0000${voice}\u0000${text}`).digest("hex");
}

async function cacheGet(key: string): Promise<Buffer | null> {
  const idx = await cacheIndex();
  const name = `${key}.wav`;
  if (!idx.files.has(name)) return null;
  try {
    const buf = await fs.readFile(path.join(CACHE_DIR, name));
    const now = Date.now();
    idx.files.set(name, { size: buf.length, used: now });
    // Remember the use on disk too, so recency survives a restart.
    fs.utimes(path.join(CACHE_DIR, name), new Date(now), new Date(now)).catch(() => undefined);
    return buf;
  } catch {
    const gone = idx.files.get(name);
    if (gone) idx.total -= gone.size;
    idx.files.delete(name);
    return null;
  }
}

async function cachePut(key: string, buf: Buffer): Promise<void> {
  const idx = await cacheIndex();
  const name = `${key}.wav`;
  const tmp = path.join(CACHE_DIR, `${key}.${process.pid}.${Date.now()}.tmp`);
  try {
    await fs.mkdir(CACHE_DIR, { recursive: true });
    await fs.writeFile(tmp, buf);
    await fs.rename(tmp, path.join(CACHE_DIR, name));
  } catch {
    await fs.unlink(tmp).catch(() => undefined);
    return;
  }
  const prev = idx.files.get(name);
  if (prev) idx.total -= prev.size;
  idx.files.set(name, { size: buf.length, used: Date.now() });
  idx.total += buf.length;

  const cap = cacheCapBytes();
  if (idx.total <= cap) return;
  // Over the cap: drop least recently used lines until 90% full.
  const oldest = [...idx.files.entries()].sort((a, b) => a[1].used - b[1].used);
  for (const [n, meta] of oldest) {
    if (idx.total <= cap * 0.9) break;
    if (n === name) continue;
    await fs.unlink(path.join(CACHE_DIR, n)).catch(() => undefined);
    idx.files.delete(n);
    idx.total -= meta.size;
  }
}

// ---------- the one entry point ----------

export type SynthResult = { audio: Buffer; cached: boolean } | { audio: null; reason: "unavailable" | "busy" };

/**
 * Speak `text` (already cleaned, <= 600 characters) in `voice`. Cached lines come off
 * the disk without touching Groq. Identical requests in flight share one generation.
 * `beforeGenerate` runs only when Groq is about to be called (the route uses it to
 * count the site-wide generation limit and the daily budget); returning false skips
 * the call. `store: false` is for lines about one student (a live class, which uses
 * their name and echoes their answers): they are generated and returned, never
 * written to the disk cache.
 */
export async function speak(
  text: string,
  voice: TtsVoice,
  beforeGenerate?: () => boolean,
  opts: { store?: boolean } = {},
): Promise<SynthResult> {
  const store = opts.store !== false;
  const key = cacheKey(ttsModel(), voice, text);
  const hit = await cacheGet(key);
  if (hit) return { audio: hit, cached: true };
  if (isDown()) return { audio: null, reason: health().ok === false ? "unavailable" : "busy" };

  const inflight = (g.__setuTtsInflight ??= new Map());
  const jobKey = store ? key : `${key}:nostore`;
  let job = inflight.get(jobKey);
  if (!job) {
    if (beforeGenerate && !beforeGenerate()) return { audio: null, reason: "busy" };
    job = synthesize(text, voice, store).finally(() => inflight.delete(jobKey));
    inflight.set(jobKey, job);
  }
  const audio = await job.catch(() => null);
  if (audio) return { audio, cached: false };
  return { audio: null, reason: health().ok === false ? "unavailable" : "busy" };
}

/** Generate (and, unless `store` is false, cache) one line. Null on any soft failure. */
async function synthesize(text: string, voice: TtsVoice, store = true): Promise<Buffer | null> {
  const key = cacheKey(ttsModel(), voice, text);
  const pieces = chunkText(text, ORPHEUS_MAX_CHARS);
  if (!pieces.length) return null;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 20_000);
  try {
    const parts: Buffer[] = [];
    for (const piece of pieces) {
      const buf = await orpheus(piece, voice, ctl.signal);
      if (!buf) return null;
      parts.push(buf);
    }
    const audio = joinWavs(parts);
    if (!audio) return null;
    if (store) await cachePut(key, audio);
    return audio;
  } catch {
    // Refused (already recorded by markRefused) or an abort: the browser voice takes over.
    return null;
  } finally {
    clearTimeout(timer);
  }
}
