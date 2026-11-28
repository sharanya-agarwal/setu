"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ALargeSmall, Check, Pause, Volume2, X } from "lucide-react";
import { useSetu } from "@/lib/store";
import { useComfortCopy } from "@/lib/comfort-copy";
import { useVoicePrefs } from "@/lib/use-voice-prefs";
import { createSpeaker, speakableText, type Speaker } from "@/lib/voice";
import { renderInline, renderRich } from "@/lib/rich";
import {
  DEFAULT_COMFORT,
  cleanComfort,
  comfortVars,
  noteReadAloud,
  readCachedComfort,
  sameComfort,
  writeCachedComfort,
  type ComfortSize,
  type ComfortSpacing,
  type ReadingComfort,
} from "@/lib/reading-comfort";

/**
 * Reading comfort UI: the hook, the app-wide applier, the controls (Settings and the
 * lesson toolbar), the line-focus ruler and read-aloud with word highlight.
 * See src/lib/reading-comfort.ts for what is stored and why.
 */

const LAST_KEY = "last";
/** Tells every mounted hook (the applier, an open panel) that the device copy changed. */
const CHANGE_EVENT = "setu:reading-comfort";

/** The signed-in child's reading comfort, and a setter that saves it to their profile and this device. */
export function useReadingComfort(): { comfort: ReadingComfort; setComfort: (next: Partial<ReadingComfort>) => void; ready: boolean } {
  const { state, update, user, ready } = useSetu();
  const fromProfile = state.personalization?.readingComfort;
  const [cached, setCached] = useState<ReadingComfort | null>(null);

  // The device copy: applies at once and offline, before (or without) the profile.
  useEffect(() => {
    if (!ready) return;
    const load = () => setCached(readCachedComfort(user?.id ?? LAST_KEY));
    load();
    window.addEventListener(CHANGE_EVENT, load);
    return () => window.removeEventListener(CHANGE_EVENT, load);
  }, [ready, user]);

  const comfort = useMemo(
    () => (fromProfile ? cleanComfort(fromProfile) : cached ?? DEFAULT_COMFORT),
    [fromProfile, cached]
  );

  // Keep the device copy in step with the profile (another device may have changed it).
  useEffect(() => {
    if (!ready || !user || !fromProfile) return;
    const clean = cleanComfort(fromProfile);
    writeCachedComfort(user.id, clean);
    writeCachedComfort(LAST_KEY, clean);
  }, [ready, user, fromProfile]);

  const setComfort = useCallback(
    (patch: Partial<ReadingComfort>) => {
      const next = cleanComfort({ ...comfort, ...patch });
      if (sameComfort(next, comfort)) return;
      setCached(next);
      writeCachedComfort(user?.id ?? LAST_KEY, next);
      writeCachedComfort(LAST_KEY, next);
      if (user) update((s) => ({ ...s, personalization: { ...s.personalization, readingComfort: next } }));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    },
    [comfort, user, update]
  );

  return { comfort, setComfort, ready };
}

/**
 * Mounted once in the root layout: turns the child's settings into CSS variables on
 * <html> (globals.css > Reading comfort) and shows the line-focus ruler when it is on.
 */
export function ReadingComfortApplier() {
  const { comfort, ready } = useReadingComfort();
  useEffect(() => {
    const el = document.documentElement;
    const vars = comfortVars(ready ? comfort : DEFAULT_COMFORT);
    for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
    el.dataset.rcSpacing = ready ? comfort.spacing : "normal";
    el.dataset.rcChunks = ready && comfort.chunks ? "1" : "0";
  }, [comfort, ready]);
  return ready && comfort.lineFocus ? <LineFocusRuler /> : null;
}

/** A band that follows the finger or pointer; everything above and below it is dimmed. Never blocks a tap. */
function LineFocusRuler() {
  const [y, setY] = useState<number | null>(null);
  useEffect(() => {
    setY(Math.round(window.innerHeight * 0.4));
    const onMove = (e: PointerEvent) => {
      // Mouse: follow the pointer. Touch and pen: move to where the finger is.
      if (e.pointerType === "mouse" || e.type === "pointerdown") setY(e.clientY);
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) setY(t.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);
  if (y === null) return null;
  return (
    <div aria-hidden="true" className="rc-ruler pointer-events-none fixed inset-0 z-[45]">
      <div className="rc-ruler-dim absolute inset-x-0 top-0" style={{ height: `max(0px, calc(${y}px - var(--rc-band) / 2))` }} />
      <div
        className="rc-ruler-band absolute inset-x-0"
        style={{ top: `calc(${y}px - var(--rc-band) / 2)`, height: "var(--rc-band)" }}
      />
      <div className="rc-ruler-dim absolute inset-x-0 bottom-0" style={{ top: `calc(${y}px + var(--rc-band) / 2)` }} />
    </div>
  );
}

// ---------- controls ----------

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="t-label">{label}</div>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o.id === value;
          return (
            <button key={o.id} type="button" aria-pressed={on} onClick={() => onChange(o.id)} className="pick min-w-20">
              {on && <Check className="h-3.5 w-3.5 text-royal-500" aria-hidden="true" />}
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Toggle({ label, help, on, onChange }: { label: string; help?: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex min-h-12 cursor-pointer items-start gap-3 py-2">
      <input
        type="checkbox"
        checked={on}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--c-royal-500,#5b3fd4)]"
      />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-white">{label}</span>
        {help && <span className="t-meta block">{help}</span>}
      </span>
    </label>
  );
}

/** Every reading-comfort control, with a live preview. Used in Settings and the lesson toolbar. */
export function ReadingComfortPanel({ compact = false }: { compact?: boolean }) {
  const c = useComfortCopy();
  const { comfort, setComfort } = useReadingComfort();
  const sizes: { id: ComfortSize; label: string }[] = [
    { id: "normal", label: c.sizeNormal },
    { id: "large", label: c.sizeLarge },
    { id: "larger", label: c.sizeLarger },
  ];
  const spacings: { id: ComfortSpacing; label: string }[] = [
    { id: "normal", label: c.spacingNormal },
    { id: "wide", label: c.spacingWide },
    { id: "wider", label: c.spacingWider },
  ];
  const isDefault = sameComfort(comfort, DEFAULT_COMFORT);
  return (
    <div className="space-y-5">
      {!compact && <p className="t-meta max-w-xl">{c.comfortHelp}</p>}
      <Segmented label={c.textSize} value={comfort.size} options={sizes} onChange={(size) => setComfort({ size })} />
      <Segmented label={c.spacing} value={comfort.spacing} options={spacings} onChange={(spacing) => setComfort({ spacing })} />
      <p className="glass-sunken rc-text px-4 py-3 text-base text-gray-200">{c.preview}</p>
      <div className="row-list border-y border-[var(--hairline)]">
        <Toggle label={c.autoRead} help={c.autoReadHelp} on={comfort.autoRead} onChange={(autoRead) => setComfort({ autoRead })} />
        <Toggle label={c.highlight} on={comfort.highlight} onChange={(highlight) => setComfort({ highlight })} />
        <Toggle label={c.lineFocus} help={c.lineFocusHelp} on={comfort.lineFocus} onChange={(lineFocus) => setComfort({ lineFocus })} />
        <Toggle label={c.chunks} help={c.chunksHelp} on={comfort.chunks} onChange={(chunks) => setComfort({ chunks })} />
      </div>
      {!isDefault && (
        <button type="button" onClick={() => setComfort(DEFAULT_COMFORT)} className="btn-text btn-sm">
          {c.reset}
        </button>
      )}
    </div>
  );
}

/** The lesson toolbar button: opens the controls under the top bar, where the button is. */
export function ReadingComfortButton() {
  const c = useComfortCopy();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="reading-comfort-panel"
        aria-label={c.comfortButton}
        title={c.comfortButton}
        className={`flex h-11 shrink-0 items-center gap-1.5 rounded-[var(--radius-control)] px-2.5 text-[0.8125rem] font-medium transition-colors hover:bg-[var(--c-sunken)] ${
          open ? "bg-[var(--c-sunken)] text-white" : "text-gray-400 hover:text-white"
        }`}
      >
        <ALargeSmall className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
        <span className="hidden md:inline">{c.comfortButton}</span>
      </button>
      {open && (
        <div className="fixed inset-x-0 top-[calc(var(--va,0px)+3.6875rem)] z-30 px-3 pt-2">
          <div
            id="reading-comfort-panel"
            role="dialog"
            aria-label={c.comfortTitle}
            className="float mx-auto max-h-[min(75vh,40rem)] max-w-[680px] overflow-y-auto overscroll-contain p-4 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="t-h2">{c.comfortTitle}</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={c.close}
                className="-mr-2 flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] text-gray-400 hover:bg-[var(--c-sunken)] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <ReadingComfortPanel compact />
          </div>
        </div>
      )}
    </>
  );
}

// ---------- read-aloud with word highlight ----------

/** Text with the word at [at, at+len) marked. */
export function HighlightedText({ text, at, len }: { text: string; at: number; len: number }) {
  if (at < 0 || at >= text.length) return <>{text}</>;
  const end = Math.min(text.length, at + Math.max(1, len || (text.slice(at).match(/^\S+/)?.[0].length ?? 1)));
  return (
    <>
      {text.slice(0, at)}
      <mark className="rc-word">{text.slice(at, end)}</mark>
      {text.slice(end)}
    </>
  );
}

function hasDeviceVoice(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/**
 * A practice question that can be read aloud with this device's voice (offline, nothing
 * sent anywhere). While it is read, the spoken word is highlighted in the question. With
 * "Read aloud as I go" on, it reads itself when the question appears.
 *
 * `id` identifies the question: reading it aloud is noted (noteReadAloud) so the
 * answer can be recorded as "with read-aloud" for the teacher-only note, when a parent
 * has said yes to that.
 */
export function ReadAloudQuestion({
  id,
  prompt,
  options = [],
  children,
  className = "",
}: {
  id: string;
  /** The question as text (markdown-lite markers are stripped for speech and highlight). */
  prompt: string;
  /** Answer options, read after the question. */
  options?: string[];
  /** How the question looks when it is not being read (rich text). */
  children: ReactNode;
  className?: string;
}) {
  const c = useComfortCopy();
  const { comfort, ready } = useReadingComfort();
  const prefs = useVoicePrefs();
  const speakerRef = useRef<Speaker | null>(null);
  const [supported, setSupported] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [word, setWord] = useState<{ at: number; len: number } | null>(null);
  const plain = useMemo(() => speakableText(prompt), [prompt]);

  useEffect(() => {
    if (!hasDeviceVoice()) {
      setSupported(false);
      return;
    }
    const sp = createSpeaker();
    speakerRef.current = sp;
    return () => {
      sp.stop();
      if (speakerRef.current === sp) speakerRef.current = null;
    };
  }, []);

  const start = useCallback(() => {
    const sp = speakerRef.current;
    if (!sp) return;
    noteReadAloud(id);
    setPlaying(true);
    setWord(null);
    sp.speak([plain, ...options], {
      deviceOnly: true,
      anyVoice: true,
      rate: prefs.rate,
      onWord: (i, at, len, piece) => {
        if (i !== 0) return setWord(null);
        // A long question is spoken in pieces: place the piece inside the whole question.
        const offset = piece === plain ? 0 : plain.indexOf(piece);
        setWord(offset < 0 ? null : { at: offset + at, len });
      },
      onSentence: (i) => {
        if (i !== 0) setWord(null);
      },
      onEnd: () => {
        setPlaying(false);
        setWord(null);
      },
    });
  }, [id, plain, options, prefs.rate]);

  const stop = useCallback(() => {
    speakerRef.current?.stop();
    setPlaying(false);
    setWord(null);
  }, []);

  // A new question: stop the old one, and read it if "Read aloud as I go" is on.
  const startRef = useRef(start);
  startRef.current = start;
  useEffect(() => {
    speakerRef.current?.stop();
    setPlaying(false);
    setWord(null);
    if (!ready || !comfort.autoRead || !supported) return;
    const timer = setTimeout(() => startRef.current(), 350);
    return () => clearTimeout(timer);
  }, [id, ready, comfort.autoRead, supported]);

  const showHighlight = playing && comfort.highlight && word;
  return (
    <div className={className}>
      <div className="rc-text">{showHighlight ? <HighlightedText text={plain} at={word.at} len={word.len} /> : children}</div>
      {supported ? (
        <button
          type="button"
          onClick={playing ? stop : start}
          aria-pressed={playing}
          className="btn-secondary btn-sm mt-3"
        >
          {playing ? <Pause className="h-4 w-4 shrink-0" aria-hidden="true" /> : <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
          {playing ? c.stopReading : c.readAloud}
        </button>
      ) : (
        <p className="t-meta mt-3">{c.noVoice}</p>
      )}
    </div>
  );
}

/** Split lesson text into sentences for "Shorter chunks" (Hindi danda included). Keeps markdown-lite markers. */
export function sentenceChunks(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .flatMap((para) => para.split(/(?<=[.!?।])\s+(?=\S)/))
    .map((s) => s.trim())
    .filter(Boolean);
}

/** A sentence can be rendered on its own only if its bold/italic/code markers are balanced. */
function balanced(s: string): boolean {
  const bold = (s.match(/\*\*/g) ?? []).length;
  const rest = s.replace(/\*\*/g, "");
  return bold % 2 === 0 && (rest.match(/\*/g) ?? []).length % 2 === 0 && (rest.match(/`/g) ?? []).length % 2 === 0;
}

/**
 * Lesson text that can be shown one sentence per line ("Shorter chunks"). Each sentence
 * is a .rc-chunk span: inline normally, a block with room below when chunks are on
 * (globals.css). A paragraph whose markers would be cut by a split is left whole.
 */
export function ChunkedText({ text }: { text: string }) {
  const paras = text.split(/\n{2,}/);
  return (
    <>
      {paras.map((para, pi) => {
        const parts = para.split(/(?<=[.!?।])\s+(?=\S)/);
        if (parts.length < 2 || !parts.every(balanced)) return <div key={pi} className="[&:not(:first-child)]:mt-3">{renderRich(para)}</div>;
        return (
          <p key={pi} className="leading-relaxed [&:not(:first-child)]:mt-3">
            {parts.map((sentence, si) => (
              <span key={si} className="rc-chunk">
                {renderInline(sentence)}
                {si < parts.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}
