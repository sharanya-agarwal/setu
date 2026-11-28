"use client";

import { useEffect, useState } from "react";

/**
 * "When school stops": learning with no network.
 *
 * Two pieces, both on the device:
 *  1. Saved lessons. "Save for offline" asks the service worker (public/sw.js) to keep
 *     ONE lesson's page, its code files, the child's saved progress and the teacher's
 *     approved word cards and clips. Text only: pictures are not saved, so a saved
 *     lesson stays small on a shared phone. Nothing else is ever cached.
 *  2. An answer queue. Every practice answer is written here first, each with its own
 *     uuid, and sent to POST /api/sync when the phone is online. The server ignores a
 *     uuid it has already seen, so a retry after a dropped connection never counts an
 *     answer twice.
 *
 * Every storage access is wrapped: private windows and full storage throw.
 */

export interface QueuedAnswer {
  id: string;
  childId: string;
  subjectId: string;
  lessonId: string;
  questionId: string;
  skill: string;
  correct: boolean;
  at: number;
  offline: boolean;
}

export interface SavedPack {
  url: string;
  title: string;
  subjectId: string;
  lessonId: string;
  childId: string;
  savedAt: number;
  files: number;
}

const QUEUE_KEY = "setu_answer_queue";
const PACKS_KEY = "setu_offline_packs";
const QUEUE_CAP = 500;
const EVENT = "setu-offline-change";

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function notify() {
  try {
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* not in a browser */
  }
}

export function uuid(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  } catch {
    /* fall through */
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function isOnline(): boolean {
  return typeof navigator === "undefined" ? true : navigator.onLine !== false;
}

/* ------------------------------------------------------------------ answer queue */

export function readQueue(): QueuedAnswer[] {
  const q = readJson<QueuedAnswer[]>(QUEUE_KEY, []);
  return Array.isArray(q) ? q : [];
}

/** Queue one answer and try to send it straight away. */
export function enqueueAnswer(a: Omit<QueuedAnswer, "id" | "at" | "offline"> & { at?: number }): QueuedAnswer {
  const entry: QueuedAnswer = { ...a, id: uuid(), at: a.at ?? Date.now(), offline: !isOnline() };
  writeJson(QUEUE_KEY, [...readQueue(), entry].slice(-QUEUE_CAP));
  notify();
  void syncQueue();
  return entry;
}

let inFlight: Promise<SyncResult> | null = null;
let currentChild: string | null = null;

export interface SyncResult {
  sent: number;
  duplicates: number;
  left: number;
  ok: boolean;
}

/**
 * Send this child's queued answers. Answers that belong to another profile on a shared
 * phone stay in the queue until that child is the one signed in. Only one send runs
 * at a time.
 */
export function syncQueue(): Promise<SyncResult> {
  if (inFlight) return inFlight;
  inFlight = (async (): Promise<SyncResult> => {
    const child = currentChild;
    const all = readQueue();
    const mine = child ? all.filter((a) => a.childId === child) : [];
    if (!child || mine.length === 0 || !isOnline()) return { sent: 0, duplicates: 0, left: all.length, ok: true };
    const batch = mine.slice(0, 100);
    try {
      const res = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: batch }),
      });
      if (!res.ok) return { sent: 0, duplicates: 0, left: all.length, ok: false };
      const d = (await res.json()) as { accepted?: string[]; duplicates?: string[]; rejected?: string[] };
      // Rejected answers (malformed) are dropped too: sending them again would never work.
      const done = new Set([...(d.accepted ?? []), ...(d.duplicates ?? []), ...(d.rejected ?? [])]);
      const left = readQueue().filter((a) => !done.has(a.id));
      writeJson(QUEUE_KEY, left);
      notify();
      const more = mine.length > batch.length && done.size > 0;
      const result = { sent: d.accepted?.length ?? 0, duplicates: d.duplicates?.length ?? 0, left: left.length, ok: true };
      if (more) setTimeout(() => void syncQueue(), 0);
      return result;
    } catch {
      return { sent: 0, duplicates: 0, left: all.length, ok: false };
    }
  })().finally(() => {
    inFlight = null;
  });
  return inFlight;
}

let started = false;

/** Called once by the app store: who is signed in, and listen for the network coming back. */
export function startOfflineSync(childId: string | null) {
  currentChild = childId;
  if (typeof window === "undefined") return;
  if (!started) {
    started = true;
    window.addEventListener("online", () => {
      notify();
      void syncQueue();
    });
    window.addEventListener("offline", notify);
    registerServiceWorker();
  }
  void syncQueue();
}

/* -------------------------------------------------------------- service worker */

function registerServiceWorker() {
  try {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => undefined);
  } catch {
    /* unsupported */
  }
}

export function offlineSupported(): boolean {
  return typeof window !== "undefined" && "serviceWorker" in navigator && "caches" in window;
}

/* --------------------------------------------------------------- saved lessons */

export function savedPacks(): SavedPack[] {
  const p = readJson<SavedPack[]>(PACKS_KEY, []);
  return Array.isArray(p) ? p : [];
}

export function savedPackFor(url: string): SavedPack | null {
  return savedPacks().find((p) => p.url === url) ?? null;
}

/** The files the open lesson page is made of: its code and styles, never pictures. */
function pageFiles(): string[] {
  const out = new Set<string>();
  try {
    for (const e of performance.getEntriesByType("resource") as PerformanceResourceTiming[]) {
      const u = new URL(e.name, location.href);
      if (u.origin !== location.origin) continue;
      if (!u.pathname.startsWith("/_next/static/")) continue;
      if (/\.(png|jpe?g|gif|webp|avif|svg|mp4|webm)$/i.test(u.pathname)) continue;
      out.add(u.pathname + u.search);
    }
    document.querySelectorAll<HTMLScriptElement>("script[src]").forEach((s) => {
      const u = new URL(s.src, location.href);
      if (u.origin === location.origin && u.pathname.startsWith("/_next/static/")) out.add(u.pathname + u.search);
    });
    document.querySelectorAll<HTMLLinkElement>("link[rel=stylesheet][href]").forEach((l) => {
      const u = new URL(l.href, location.href);
      if (u.origin === location.origin) out.add(u.pathname + u.search);
    });
  } catch {
    /* best effort */
  }
  return [...out];
}

function askWorker(msg: Record<string, unknown>, timeoutMs = 30_000): Promise<{ ok: boolean; saved?: number; failed?: number }> {
  return new Promise((resolve) => {
    let done = false;
    const finish = (v: { ok: boolean; saved?: number; failed?: number }) => {
      if (done) return;
      done = true;
      resolve(v);
    };
    setTimeout(() => finish({ ok: false }), timeoutMs);
    navigator.serviceWorker.ready
      .then((reg) => {
        const worker = reg.active;
        if (!worker) return finish({ ok: false });
        const ch = new MessageChannel();
        ch.port1.onmessage = (e) => finish(e.data ?? { ok: false });
        worker.postMessage(msg, [ch.port2]);
      })
      .catch(() => finish({ ok: false }));
  });
}

export type SaveOutcome = { ok: true; files: number } | { ok: false; reason: "unsupported" | "offline" | "failed" };

/**
 * Save the open lesson for offline use. `extraUrls` are the lesson's data requests
 * (word cards, clips) so they answer from the device later.
 */
export async function saveLessonForOffline(p: { title: string; subjectId: string; lessonId: string; childId: string; extraUrls?: string[] }): Promise<SaveOutcome> {
  if (!offlineSupported()) return { ok: false, reason: "unsupported" };
  if (!isOnline()) return { ok: false, reason: "offline" };
  registerServiceWorker();
  const url = location.pathname;
  const urls = [url, ...pageFiles(), "/api/auth/me", "/api/state", "/manifest.webmanifest", ...(p.extraUrls ?? [])];
  const r = await askWorker({ type: "save-pack", page: url, urls });
  if (!r.ok || !r.saved) return { ok: false, reason: "failed" };
  const pack: SavedPack = { url, title: p.title, subjectId: p.subjectId, lessonId: p.lessonId, childId: p.childId, savedAt: Date.now(), files: r.saved };
  writeJson(PACKS_KEY, [pack, ...savedPacks().filter((x) => x.url !== url)].slice(0, 20));
  notify();
  return { ok: true, files: r.saved };
}

export async function removeSavedLesson(url: string): Promise<void> {
  writeJson(
    PACKS_KEY,
    savedPacks().filter((x) => x.url !== url)
  );
  notify();
  if (offlineSupported()) await askWorker({ type: "remove-pack", page: url }, 5000);
}

/* ------------------------------------------------------------------ react hook */

/** Online/offline, the queue and the saved lessons, kept fresh. */
export function useOfflineStatus() {
  const [snap, setSnap] = useState(() => ({ online: true, queued: 0, packs: [] as SavedPack[], ready: false }));
  useEffect(() => {
    const read = () => setSnap({ online: isOnline(), queued: readQueue().length, packs: savedPacks(), ready: true });
    read();
    window.addEventListener(EVENT, read);
    window.addEventListener("online", read);
    window.addEventListener("offline", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(EVENT, read);
      window.removeEventListener("online", read);
      window.removeEventListener("offline", read);
      window.removeEventListener("storage", read);
    };
  }, []);
  return snap;
}
