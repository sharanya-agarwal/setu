"use client";

import { useEffect, useRef, useState } from "react";
import { MicIcon, PauseIcon, PlayIcon, TrashIcon } from "@/components/icons";
import { MAX_CLIP_SECONDS, type WordCard } from "@/lib/word-bridge";
import { useWbT } from "@/lib/word-bridge-i18n";

/**
 * Record up to 10 seconds of the word in the home language, in the teacher's own
 * voice. The upload needs the "I am an adult" box ticked; the server checks it too.
 */
export function ClipRecorder({ card, defaultLanguage, onCard }: { card: WordCard; defaultLanguage: string; onCard: (c: WordCard) => void }) {
  const w = useWbT();
  const [language, setLanguage] = useState(card.audio?.language || defaultLanguage);
  const [adult, setAdult] = useState(false);
  const [left, setLeft] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(false);
  const rec = useRef<MediaRecorder | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!card.audio?.language && defaultLanguage) setLanguage((l) => l || defaultLanguage);
  }, [defaultLanguage, card.audio?.language]);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
      rec.current?.state === "recording" && rec.current.stop();
      audio.current?.pause();
    },
    [],
  );

  async function start() {
    setError("");
    if (!language.trim()) return setError(w("wb.ed.needLang", "Write which language the clip is in."));
    if (!adult) return setError(w("wb.ed.needAdult", "Tick the box first: only an adult's own voice."));
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      return setError(w("wb.ed.noMic", "No microphone found in this browser, or permission was refused."));
    }
    const type = ["audio/webm", "audio/ogg", "audio/mp4"].find((t) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(t));
    const r = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    const chunks: Blob[] = [];
    const started = Date.now();
    r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    r.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      if (timer.current) clearInterval(timer.current);
      setLeft(null);
      const seconds = Math.min(MAX_CLIP_SECONDS, Math.round((Date.now() - started) / 100) / 10);
      const blob = new Blob(chunks, { type: (r.mimeType || "audio/webm").split(";")[0] });
      await upload(blob, seconds);
    };
    rec.current = r;
    r.start();
    setLeft(MAX_CLIP_SECONDS);
    timer.current = setInterval(() => {
      const remaining = MAX_CLIP_SECONDS - Math.floor((Date.now() - started) / 1000);
      setLeft(Math.max(0, remaining));
      if (remaining <= 0 && r.state === "recording") r.stop();
    }, 250);
  }

  async function upload(blob: Blob, seconds: number) {
    setBusy(true);
    try {
      const q = new URLSearchParams({ id: card.id, seconds: String(seconds), language: language.trim(), adult: "1" });
      const res = await fetch(`/api/word-bridge/audio?${q}`, { method: "POST", headers: { "Content-Type": blob.type }, body: blob });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d?.error || "error");
      if (d.card) onCard(d.card);
    } catch (e) {
      setError(e instanceof Error ? e.message : "error");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setBusy(true);
    try {
      const res = await fetch(`/api/word-bridge/audio?id=${encodeURIComponent(card.id)}`, { method: "DELETE" });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d?.error || "error");
      onCard(d.card ?? { ...card, audio: undefined });
    } catch (e) {
      setError(e instanceof Error ? e.message : "error");
    } finally {
      setBusy(false);
    }
  }

  function play() {
    if (!card.audio) return;
    if (playing) {
      audio.current?.pause();
      return setPlaying(false);
    }
    const a = new Audio(`/api/word-bridge/audio?id=${encodeURIComponent(card.id)}&v=${card.audio.at}`);
    audio.current = a;
    a.onended = () => setPlaying(false);
    a.onerror = () => setPlaying(false);
    void a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }

  return (
    <div className="glass-sunken mt-3 rounded-[12px] p-3">
      <p className="t-label">{w("wb.ed.clip", "Home-language voice (up to 10 seconds)")}</p>
      <div className="mt-2 flex flex-wrap items-end gap-2">
        <label className="block">
          <span className="t-meta">{w("wb.ed.clipLang", "Language name")}</span>
          <input
            className="field mt-1 w-40"
            value={language}
            maxLength={30}
            placeholder={w("wb.ed.clipLangPh", "e.g. Halbi, Gondi")}
            onChange={(e) => setLanguage(e.target.value)}
          />
        </label>
        {left === null ? (
          <button type="button" className="btn-secondary btn-sm" onClick={start} disabled={busy}>
            <MicIcon className="h-4 w-4" />
            {w("wb.ed.record", "Record")}
          </button>
        ) : (
          <button type="button" className="btn-primary btn-sm" onClick={() => rec.current?.stop()}>
            <PauseIcon className="h-4 w-4" />
            {w("wb.ed.stopRec", "Stop")}
          </button>
        )}
        {card.audio && left === null && (
          <>
            <button type="button" className="btn-secondary btn-sm" onClick={play} disabled={busy}>
              {playing ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
              {w("wb.ed.play", "Play")} ({card.audio.language}, {card.audio.seconds}s)
            </button>
            <button type="button" className="btn-ghost btn-sm" onClick={remove} disabled={busy}>
              <TrashIcon className="h-4 w-4" />
              {w("wb.ed.deleteClip", "Delete clip")}
            </button>
          </>
        )}
      </div>
      <label className="mt-2 flex items-start gap-2 text-sm">
        <input type="checkbox" className="mt-1" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
        <span className="text-gray-300">{w("wb.ed.adult", "I am an adult and this is my own voice. Never record a child's voice.")}</span>
      </label>
      {left !== null && (
        <p className="t-meta mt-1" role="status">
          {w("wb.ed.recording", "Recording… {s} seconds left", { s: left })}
        </p>
      )}
      {error && (
        <p className="t-meta mt-1 text-gold-300" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
