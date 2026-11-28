"use client";

import { chunkText, clampRate, isTtsVoice, speakableText, splitSentences, type TtsVoice } from "@/lib/voice-shared";

/**
 * Setu Didi's voice in the browser.
 *
 * One speaker reads a list of sentences in order. When the server voice (Orpheus,
 * through /api/tts) is available it plays that audio, fetching the next sentence
 * while the current one plays so there is no gap. When it is not (terms not
 * accepted, signed out, rate limited, offline, a phone that blocks the audio), it
 * reads with the best voice the device has, preferring the natural/neural voices
 * modern browsers ship (for example "Microsoft Neerja Online (Natural)", en-IN).
 *
 * Once a read falls back to the device voice it stays there to the end, so a
 * lesson never switches voice mid-paragraph. Nothing here records or uploads audio.
 */

export { splitSentences, speakableText };

export interface SpeakOptions {
  /** Orpheus voice; omitted = the server's Setu Didi default. */
  voice?: TtsVoice | string;
  /** The student's chosen speed, 0.8-1.25 (1 = normal). */
  rate?: number;
  /** Younger learners (Grades 1-5) hear her a little slower and warmer. */
  young?: boolean;
  /** Lines about this one student (a live class): the server must not keep the audio. */
  ephemeral?: boolean;
  /** Never ask the server: read with this device's own voice (works offline, sends nothing). */
  deviceOnly?: boolean;
  /**
   * Speak with the device voice even when it sounds robotic. Used by reading comfort:
   * a child who asked to hear the text is better served by a plain voice than by silence.
   */
  anyVoice?: boolean;
  /** Sentence `i` (index into the list passed to speak) has started. */
  onSentence?: (i: number) => void;
  /**
   * Word boundary inside sentence `i`, where the engine reports it (approximate for server
   * audio). charIndex is into `pieceText`, the part of the sentence being spoken (a long
   * sentence is read in pieces).
   */
  onWord?: (i: number, charIndex: number, charLength: number, pieceText: string) => void;
  /** How far through sentence `i` (0-1), for progress bars. */
  onProgress?: (i: number, fraction: number) => void;
  /** Every sentence has been read (not called after stop()). */
  onEnd?: () => void;
}

export type SpeakerStatus = "idle" | "playing" | "paused";

export interface Speaker {
  speak(sentences: string[], opts?: SpeakOptions): void;
  stop(): void;
  pause(): void;
  resume(): void;
  readonly status: SpeakerStatus;
}

/** Can this device speak at all (server audio or a device voice)? */
export function voiceSupported(): boolean {
  if (typeof window === "undefined") return false;
  return "speechSynthesis" in window || typeof Audio !== "undefined";
}

// ---------- server availability ----------

let capsPromise: Promise<boolean> | null = null;
let capsAt = 0;
/** After the server says no, don't ask it again for a while. */
let serverDownUntil = 0;

function serverVoiceUsable(): Promise<boolean> {
  if (Date.now() < serverDownUntil) return Promise.resolve(false);
  if (!capsPromise || Date.now() - capsAt > 10 * 60_000) {
    capsAt = Date.now();
    capsPromise = fetch("/api/capabilities", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => !!d?.tts)
      .catch(() => false);
  }
  return capsPromise;
}

function markServerDown(ms: number): void {
  serverDownUntil = Math.max(serverDownUntil, Date.now() + ms);
}

// ---------- audio cache (object URLs) ----------

const URL_CACHE_MAX = 40;
const urlCache = new Map<string, string>();

function cachedUrl(key: string): string | undefined {
  const url = urlCache.get(key);
  if (url) {
    urlCache.delete(key);
    urlCache.set(key, url);
  }
  return url;
}

function rememberUrl(key: string, url: string): void {
  urlCache.set(key, url);
  while (urlCache.size > URL_CACHE_MAX) {
    const [oldKey, oldUrl] = urlCache.entries().next().value as [string, string];
    urlCache.delete(oldKey);
    URL.revokeObjectURL(oldUrl);
  }
}

type Fetched = { url: string } | { down: true } | { aborted: true };

/** Fetch one line of server audio. Never throws. */
async function fetchLine(text: string, voice: string | undefined, signal: AbortSignal, timeoutMs: number, ephemeral = false): Promise<Fetched> {
  const key = `${voice ?? ""}|${text}`;
  const hit = cachedUrl(key);
  if (hit) return { url: hit };
  const ctl = new AbortController();
  const onAbort = () => ctl.abort();
  signal.addEventListener("abort", onAbort);
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, ...(isTtsVoice(voice) ? { voice } : {}), ...(ephemeral ? { ephemeral: true } : {}) }),
      signal: ctl.signal,
    });
    if (res.status === 200 && /audio/i.test(res.headers.get("content-type") ?? "")) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      rememberUrl(key, url);
      return { url };
    }
    // 204 (no server voice), 401 (signed out), 503 (busy / daily cap): device voice for a while.
    const retry = Number(res.headers.get("retry-after"));
    markServerDown(res.status === 503 && retry > 0 ? Math.min(retry, 600) * 1000 : 5 * 60_000);
    return { down: true };
  } catch {
    if (signal.aborted) return { aborted: true };
    // Our own timeout or the network: slow servers make for halting speech, so fall back.
    markServerDown(60_000);
    return { down: true };
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", onAbort);
  }
}

// ---------- device voice ----------

const NATURAL = /natural|online|neural|premium|enhanced/i;
const FEMALE =
  /female|neerja|swara|heera|kalpana|aria|jenny|zira|samantha|libby|sonia|maisie|emma|ava|michelle|hazel|susan|serena|karen|moira|tessa|veena|natasha|clara|nancy|ana\b|google uk english female/i;
const MALE = /\bmale\b|prabhat|ravi|hemant|guy|ryan|david|mark|daniel|george|thomas|alex\b|fred|oliver|james|william|brian|christopher|eric|roger|steffan|aaron|arthur/i;
const OLD_FAVOURITES = ["Google UK English Female", "Samantha", "Microsoft Aria", "Google US English", "Microsoft Zira"];

function voiceScore(v: SpeechSynthesisVoice): number {
  const lang = (v.lang ?? "").toLowerCase().replace("_", "-");
  if (!lang.startsWith("en")) return -1000;
  let s = 0;
  if (NATURAL.test(v.name)) s += 100;
  if (lang === "en-in") s += 40;
  else if (lang === "en-gb") s += 25;
  else if (lang === "en-us") s += 20;
  else s += 10;
  if (FEMALE.test(v.name)) s += 30;
  else if (MALE.test(v.name)) s -= 40;
  if (OLD_FAVOURITES.some((n) => v.name === n || v.name.includes(n))) s += 15;
  // Network voices (Chrome's Google voices, Android's "-network" ones) sound far less robotic than local ones.
  if (v.localService === false) s += 20;
  if (/network/i.test(v.name)) s += 60;
  // Edge's Indian-English natural voice: the closest to how Setu Didi should sound.
  if (/neerja/i.test(v.name)) s += 15;
  return s;
}

/** The best English voice on this device: natural first, then Indian English, then British/American, female preferred. */
export function pickBrowserVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  let best: SpeechSynthesisVoice | undefined;
  let bestScore = -Infinity;
  for (const v of voices) {
    const sc = voiceScore(v);
    if (sc > bestScore) {
      best = v;
      bestScore = sc;
    }
  }
  return bestScore > -1000 ? best : voices[0];
}

let deviceVoice: SpeechSynthesisVoice | undefined;
let voicesHooked = false;

function bestDeviceVoice(): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
  if (!voicesHooked) {
    voicesHooked = true;
    // addEventListener, not onvoiceschanged =, so other listeners are not replaced.
    window.speechSynthesis.addEventListener?.("voiceschanged", () => {
      deviceVoice = pickBrowserVoice(window.speechSynthesis.getVoices());
    });
  }
  if (!deviceVoice) deviceVoice = pickBrowserVoice(window.speechSynthesis.getVoices());
  return deviceVoice;
}

const DEVANAGARI = /[\u0900-\u097f]/;

/** The best Hindi voice on this device (natural and female first), if it has one. */
function bestHindiVoice(): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
  let best: SpeechSynthesisVoice | undefined;
  let bestScore = -Infinity;
  for (const v of window.speechSynthesis.getVoices()) {
    if (!(v.lang ?? "").toLowerCase().startsWith("hi")) continue;
    const sc = (NATURAL.test(v.name) ? 100 : 0) + (FEMALE.test(v.name) ? 30 : MALE.test(v.name) ? -40 : 0);
    if (sc > bestScore) {
      best = v;
      bestScore = sc;
    }
  }
  return best;
}

/**
 * Old built-in voices (Windows' David, Zira, Mark and the like) sound robotic. Unless the student turns them
 * on in Settings, Setu stays quiet with such a voice and shows the words as captions.
 * Natural/online/network voices, Apple's Samantha/enhanced voices and the server voice
 * are always used.
 */
const ROBOTIC_OK_KEY = "setu.roboticVoiceOk";

export function isRoboticVoice(v: SpeechSynthesisVoice | undefined): boolean {
  if (!v) return true;
  if (NATURAL.test(v.name) || /network|siri|samantha/i.test(v.name)) return false;
  return v.localService !== false;
}

export function roboticVoiceAllowed(): boolean {
  try {
    return typeof window !== "undefined" && window.localStorage.getItem(ROBOTIC_OK_KEY) === "1";
  } catch {
    return false;
  }
}

export function setRoboticVoiceAllowed(on: boolean): void {
  try {
    if (on) window.localStorage.setItem(ROBOTIC_OK_KEY, "1");
    else window.localStorage.removeItem(ROBOTIC_OK_KEY);
  } catch {
    /* storage blocked: keep the default (quiet) */
  }
}

/** True when this device would read in a robotic voice and the student has not chosen it. */
export function deviceVoiceMuted(text = "a"): boolean {
  const hindi = DEVANAGARI.test(text);
  const v = hindi ? bestHindiVoice() : bestDeviceVoice();
  return isRoboticVoice(v) && !roboticVoiceAllowed();
}

/** The best device voice for one line (a Hindi voice for Devanagari), and whether it is a natural one. */
export function deviceVoiceFor(text: string): { voice: SpeechSynthesisVoice | undefined; natural: boolean; hindi: boolean } {
  const hindi = DEVANAGARI.test(text);
  const voice = hindi ? bestHindiVoice() : bestDeviceVoice();
  return { voice, natural: !!voice && (NATURAL.test(voice.name) || /network/i.test(voice.name)), hindi };
}

// ---------- unlocking audio on phones ----------

/** 0.05 s of silence as a WAV data URL. Playing it inside a tap unlocks the element on iOS. */
function silentWav(): string {
  const samples = 1200;
  const buf = new ArrayBuffer(44 + samples * 2);
  const v = new DataView(buf);
  const w = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF");
  v.setUint32(4, 36 + samples * 2, true);
  w(8, "WAVE");
  w(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, 24000, true);
  v.setUint32(28, 48000, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  w(36, "data");
  v.setUint32(40, samples * 2, true);
  let bin = "";
  new Uint8Array(buf).forEach((b) => (bin += String.fromCharCode(b)));
  return `data:audio/wav;base64,${btoa(bin)}`;
}

let silence: string | null = null;

/** A tiny silent WAV, played inside a tap to unlock audio on phones. */
export function silentWavUrl(): string {
  silence ??= silentWav();
  return silence;
}

// ---------- the speaker ----------

interface Piece {
  text: string;
  /** Index into the sentences passed to speak(). */
  item: number;
}

/** Device voices stop reading very long utterances, and Orpheus takes 200 characters a line. */
const PIECE_MAX = 190;

class SpeakerImpl implements Speaker {
  status: SpeakerStatus = "idle";
  private gen = 0;
  private abort: AbortController | null = null;
  private audio: HTMLAudioElement | null = null;
  /** Chrome drops an utterance that is garbage-collected mid-speech, so the live one is held here. */
  utterance: SpeechSynthesisUtterance | null = null;
  /** Resolves the sentence currently playing, so stop() can end it at once. */
  private finishCurrent: (() => void) | null = null;

  speak(sentences: string[], opts: SpeakOptions = {}): void {
    const hadSynth = this.halt();
    const gen = ++this.gen;
    const abort = new AbortController();
    this.abort = abort;
    const pieces: Piece[] = [];
    sentences.forEach((s, item) => {
      for (const text of chunkText(speakableText(s), PIECE_MAX)) pieces.push({ text, item });
    });
    if (!pieces.length) {
      this.status = "idle";
      opts.onEnd?.();
      return;
    }
    this.status = "playing";
    // Must happen inside the tap that started reading, before any await.
    this.unlockAudio();
    void this.run(gen, abort.signal, pieces, opts, hadSynth);
  }

  stop(): void {
    this.halt();
    this.gen++;
    this.status = "idle";
  }

  pause(): void {
    if (this.status !== "playing") return;
    this.status = "paused";
    if (this.audio && !this.audio.paused) this.audio.pause();
    if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.speaking)
      window.speechSynthesis.pause();
  }

  resume(): void {
    if (this.status !== "paused") return;
    this.status = "playing";
    if (this.audio && this.audio.paused && this.audio.currentSrc && !this.audio.ended) void this.audio.play().catch(() => undefined);
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.resume();
  }

  /** Cancel whatever is playing or loading. Returns true if the device voice was busy. */
  private halt(): boolean {
    this.abort?.abort();
    this.abort = null;
    if (this.audio) {
      this.audio.pause();
      this.audio.onended = this.audio.onerror = this.audio.ontimeupdate = null;
    }
    let busy = false;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const synth = window.speechSynthesis;
      busy = synth.speaking || synth.pending;
      synth.cancel();
      // A paused synth stays paused across cancel() in some browsers.
      synth.resume();
    }
    this.utterance = null;
    const finish = this.finishCurrent;
    this.finishCurrent = null;
    finish?.();
    return busy;
  }

  private unlockAudio(): void {
    if (typeof Audio === "undefined") return;
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.preload = "auto";
    }
    try {
      silence ??= silentWav();
      this.audio.src = silence;
      void this.audio.play().catch(() => undefined);
    } catch {
      /* not fatal: the device voice still works */
    }
  }

  private async run(gen: number, signal: AbortSignal, pieces: Piece[], opts: SpeakOptions, hadSynth: boolean) {
    const live = () => gen === this.gen && !signal.aborted;
    const rate = clampRate(opts.rate) * (opts.young ? 0.92 : 1);
    let server = opts.deviceOnly ? false : await serverVoiceUsable();
    if (!live()) return;

    // Prefetch: the line after the one playing is already on its way.
    const jobs = new Map<number, Promise<Fetched>>();
    const job = (i: number): Promise<Fetched> | null => {
      if (i >= pieces.length) return null;
      let j = jobs.get(i);
      if (!j) {
        j = fetchLine(pieces[i].text, opts.voice, signal, i === 0 ? 8000 : 15000, opts.ephemeral);
        jobs.set(i, j);
      }
      return j;
    };

    // Several engines (Chrome in particular) drop a speak() issued in the same tick as cancel().
    if (hadSynth) await new Promise((r) => setTimeout(r, 80));

    let lastItem = -1;
    for (let i = 0; i < pieces.length; i++) {
      if (!live()) return;
      const p = pieces[i];
      let played = false;
      // The server voice is English only: a line in Devanagari goes to a Hindi device voice.
      if (server && !DEVANAGARI.test(p.text)) {
        const got = await job(i)!;
        if (!live()) return;
        if ("url" in got) {
          job(i + 1);
          if (p.item !== lastItem) opts.onSentence?.((lastItem = p.item));
          played = await this.playAudio(got.url, p, rate, opts, live);
          if (!live()) return;
          if (!played) server = false; // the phone blocked playback: device voice from here on
        } else if ("aborted" in got) {
          return;
        } else {
          server = false;
        }
      }
      if (!played) {
        if (p.item !== lastItem) opts.onSentence?.((lastItem = p.item));
        await this.playDevice(p, rate, opts);
        if (!live()) return;
      }
    }
    if (!live()) return;
    this.status = "idle";
    this.abort = null;
    opts.onEnd?.();
  }

  /** Play one line of server audio. Resolves true when it finished, false when it could not play. */
  private playAudio(url: string, p: Piece, rate: number, opts: SpeakOptions, live: () => boolean): Promise<boolean> {
    const audio = this.audio ?? (this.audio = new Audio());
    return new Promise<boolean>((resolve) => {
      let started = false;
      let lastWord = -1;
      const words = [...p.text.matchAll(/\S+/g)].map((m) => ({ at: m.index ?? 0, len: m[0].length }));
      const done = (ok: boolean) => {
        audio.onended = audio.onerror = audio.ontimeupdate = null;
        if (this.finishCurrent === finish) this.finishCurrent = null;
        resolve(ok);
      };
      const finish = () => done(true);
      this.finishCurrent = finish;
      audio.onended = () => {
        opts.onProgress?.(p.item, 1);
        done(true);
      };
      audio.onerror = () => done(started);
      audio.ontimeupdate = () => {
        const d = audio.duration;
        if (!d || !Number.isFinite(d)) return;
        const f = Math.min(1, audio.currentTime / d);
        opts.onProgress?.(p.item, f);
        if (opts.onWord && words.length) {
          // Approximate: words spread over the line in proportion to their position.
          const at = f * p.text.length;
          let w = 0;
          while (w + 1 < words.length && words[w + 1].at <= at) w++;
          if (w !== lastWord) {
            lastWord = w;
            opts.onWord(p.item, words[w].at, words[w].len, p.text);
          }
        }
      };
      audio.src = url;
      audio.playbackRate = rate;
      (audio as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
      if (this.status === "paused") {
        // Paused between lines: load it and wait for resume() to start it.
        started = true;
        return;
      }
      audio
        .play()
        .then(() => {
          started = true;
          if (!live()) audio.pause();
        })
        .catch(() => done(false));
    });
  }

  /** Read one line with the device voice. Always resolves. */
  private playDevice(p: Piece, rate: number, opts: SpeakOptions): Promise<void> {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve();
    const synth = window.speechSynthesis;
    return new Promise<void>((resolve) => {
      const u = new SpeechSynthesisUtterance(p.text);
      const hindi = DEVANAGARI.test(p.text);
      const v = hindi ? bestHindiVoice() : bestDeviceVoice();
      if (!opts.anyVoice && isRoboticVoice(v) && !roboticVoiceAllowed()) {
        // Quiet: keep the captions and the board in step, at a natural reading pace.
        const ms = Math.min(12_000, Math.max(900, (p.text.split(/\s+/).length / 2.6 / Math.max(0.5, rate)) * 1000));
        const finish = () => {
          if (this.finishCurrent === finish) this.finishCurrent = null;
          clearTimeout(timer);
          opts.onProgress?.(p.item, 1);
          resolve();
        };
        const timer = setTimeout(finish, ms);
        this.finishCurrent = finish;
        return;
      }
      if (v) {
        u.voice = v;
        u.lang = v.lang;
      } else if (hindi) {
        u.lang = "hi-IN";
      }
      u.rate = rate;
      // Natural voices sound odd pitched up; the older robotic ones sound kinder with a lift for little ones.
      u.pitch = opts.young && !(v && NATURAL.test(v.name)) ? 1.1 : 1;
      const finish = () => {
        if (this.finishCurrent === finish) this.finishCurrent = null;
        resolve();
      };
      this.finishCurrent = finish;
      u.onend = () => {
        opts.onProgress?.(p.item, 1);
        finish();
      };
      u.onerror = () => finish();
      u.onboundary = (e) => {
        if (e.name && e.name !== "word") return;
        opts.onWord?.(p.item, e.charIndex, e.charLength ?? 0, p.text);
        if (p.text.length) opts.onProgress?.(p.item, Math.min(1, e.charIndex / p.text.length));
      };
      // Chrome drops an utterance that is garbage-collected mid-speech: hold on to it.
      this.utterance = u;
      synth.speak(u);
      if (this.status === "paused") synth.pause();
    });
  }
}

/** A new, independent speaker. Each reading surface owns one and stops it on unmount. */
export function createSpeaker(): Speaker {
  return new SpeakerImpl();
}

/** A short sample for the Settings "Hear it" button. */
export const VOICE_SAMPLE = "Hi, I'm Setu Didi. Let's learn something new together today.";
