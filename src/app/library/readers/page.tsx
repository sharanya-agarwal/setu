"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LEVEL_META,
  readersForBand,
  type Reader,
  type ReadingLevel,
} from "@/content/readers";
import { useSetu } from "@/lib/store";
import { studentBand } from "@/lib/band";
import { EmptyState, GlassCard } from "@/components/ui";
import { BookIcon, ClockIcon, SpeakerIcon } from "@/components/icons";
import { ReaderScene } from "@/content/reader-art";
import { createSpeaker, splitSentences, voiceSupported, type Speaker } from "@/lib/voice";
import { useVoicePrefs } from "@/lib/use-voice-prefs";

export default function ReadersPage() {
  const { state } = useSetu();
  const [open, setOpen] = useState<Reader | null>(null);

  // The shelf used to render READERS directly, so a Grade 11 student was offered
  // "The Big Red Bus". Books are levelled, and a level only means anything if the
  // shelf respects it.
  const band = studentBand(state);
  const books = useMemo(() => readersForBand(band), [band]);

  const shelves = useMemo(() => {
    const by = new Map<ReadingLevel, Reader[]>();
    for (const b of books) by.set(b.level, [...(by.get(b.level) ?? []), b]);
    return [...by.entries()].sort((a, b) => a[0] - b[0]);
  }, [books]);

  return (
    <div className="mx-auto max-w-5xl">
      <Link href="/library" className="chip hover:bg-white/10">
        &larr; Library
      </Link>
      <h1 className="t-h1 mt-4">Reading shelf</h1>
      <p className="t-body mt-2.5 max-w-2xl">
        Short books to read on your own &mdash; or tap <span className="text-gray-200">Read to me</span> and Setu Didi
        will read along with you. Pick any level; they get longer as you go up.
      </p>

      {shelves.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={<BookIcon />}
            title="The reading shelf is for younger readers"
            body="These are levelled readers for primary and middle school. Your library has revision summaries, worksheets and past papers pitched at your grade instead."
            action={
              <Link href="/library" className="btn-primary">
                Back to the library
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {shelves.map(([level, list], shelfIndex) => (
            <section key={level}>
              <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="t-h2">{LEVEL_META[level].name}</h2>
                <span className="text-sm text-gray-500">{LEVEL_META[level].note}</span>
              </div>

              <div className="flex flex-wrap items-end gap-x-7 gap-y-9">
                {list.map((book, i) => (
                  <BookCover
                    key={book.id}
                    book={book}
                    delay={shelfIndex * 0.06 + i * 0.05}
                    onOpen={() => setOpen(book)}
                  />
                ))}
              </div>

              {/* The shelf the books stand on. Without it they float. */}
              <div className="mt-1 h-[3px] rounded-full bg-gradient-to-r from-transparent via-white/[0.14] to-transparent" />
              <div className="h-2 rounded-b-lg bg-gradient-to-b from-black/40 to-transparent" />
            </section>
          ))}
        </div>
      )}

      <AnimatePresence>{open && <ReaderView reader={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
}

/**
 * A book, drawn as a book: cloth cover, darker spine down the left edge, a stack of
 * page-edges on the right. On hover it tips towards you and the cover cracks open a
 * few degrees — the affordance is "this opens", which a rectangle with an icon in it
 * never communicated.
 */
function BookCover({ book, delay, onOpen }: { book: Reader; delay: number; onOpen: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      onClick={onOpen}
      className="group w-[9.5rem] text-left"
      style={{ perspective: "900px" }}
      aria-label={`Open ${book.title}`}
    >
      <div
        className="relative h-[13.5rem] w-full rounded-r-md rounded-l-sm transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateY(-14deg)",
          background: `linear-gradient(115deg, ${book.cover.cloth} 0%, ${book.cover.spine} 100%)`,
          boxShadow: "0 16px 28px -14px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.12)",
        }}
      >
        {/* page block on the fore edge */}
        <div
          className="absolute inset-y-1.5 right-0 w-[7px] rounded-r-md"
          style={{
            background:
              "repeating-linear-gradient(90deg,#e8e4dc 0 1px,#c9c3b6 1px 2px,#f2efe8 2px 3px)",
          }}
        />
        {/* spine */}
        <div
          className="absolute inset-y-0 left-0 w-4 rounded-l-sm"
          style={{ background: book.cover.spine, boxShadow: "inset -3px 0 6px rgba(0,0,0,0.45)" }}
        />
        <div
          className="absolute inset-y-0 left-4 w-px"
          style={{ background: "rgba(255,255,255,0.14)" }}
        />

        <div className="relative flex h-full flex-col px-5 py-4 pl-7" style={{ color: book.cover.ink }}>
          <div className="text-[9px] font-semibold uppercase tracking-[0.14em] opacity-60">
            {book.kind}
          </div>
          <div className="mt-2 text-[1.0625rem] font-semibold leading-[1.25] tracking-[-0.01em]">{book.title}</div>
          <div className="mt-auto flex items-center gap-1.5 text-[10px] opacity-70">
            <ClockIcon className="h-3 w-3 shrink-0" />
            {book.minutes} min
          </div>
        </div>
      </div>

      <div className="mt-3 px-0.5">
        <p className="line-clamp-2 text-xs leading-relaxed text-gray-500 transition-colors group-hover:text-gray-400">
          {book.blurb}
        </p>
      </div>
    </motion.button>
  );
}

function ReaderView({ reader, onClose }: { reader: Reader; onClose: () => void }) {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [reading, setReading] = useState(false);
  const [ttsOk, setTtsOk] = useState(false);
  /** Setu Didi reads the page: the natural server voice when available, else the device's best voice. */
  const speakerRef = useRef<Speaker | null>(null);
  const prefs = useVoicePrefs();

  useEffect(() => {
    if (!voiceSupported()) return;
    const sp = createSpeaker();
    speakerRef.current = sp;
    setTtsOk(true);
    return () => {
      sp.stop();
      if (speakerRef.current === sp) speakerRef.current = null;
    };
  }, []);

  function readPage(text: string) {
    const sp = speakerRef.current;
    if (!ttsOk || !sp) return;
    setReading(true);
    // Early readers: always the slower, warmer pace.
    sp.speak(splitSentences(text), {
      voice: prefs.voice,
      rate: prefs.rate,
      young: true,
      onEnd: () => setReading(false),
    });
  }

  function stopReading() {
    speakerRef.current?.stop();
    setReading(false);
  }

  function goto(next: number) {
    stopReading();
    const clamped = Math.max(0, Math.min(reader.pages.length - 1, next));
    setDir(clamped >= page ? 1 : -1);
    setPage(clamped);
  }

  // Arrow keys, because a book you have to click through is a slideshow.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goto(page + 1);
      else if (e.key === "ArrowLeft") goto(page - 1);
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const last = reader.pages.length - 1;
  const scene = reader.art?.[page] ?? null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl"
        style={{ perspective: "1600px" }}
      >
        <GlassCard tone="raised" className="overflow-hidden">
          <div className="flex items-center gap-3 border-b border-white/[0.07] px-5 py-3">
            <div
              className="h-7 w-5 shrink-0 rounded-sm"
              style={{
                background: `linear-gradient(115deg, ${reader.cover.cloth}, ${reader.cover.spine})`,
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.4)",
              }}
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-white">{reader.title}</div>
              <div className="tabular text-[11px] text-gray-500">
                {LEVEL_META[reader.level].name} &middot; Page {page + 1} of {reader.pages.length}
              </div>
            </div>
            <button onClick={onClose} className="btn-ghost !px-3 !py-1.5 text-sm" aria-label="Close">
              &#10005;
            </button>
          </div>

          {/* The page itself: paper-toned, hinged on the left, turning about that hinge. */}
          <div
            className="relative px-6 py-10 sm:px-12"
            style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.22) 0%, transparent 7%)" }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={page}
                initial={{ rotateY: dir > 0 ? 42 : -42, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: dir > 0 ? -42 : 42, opacity: 0 }}
                transition={{ duration: 0.34, ease: [0.22, 0.61, 0.36, 1] }}
                style={{ transformOrigin: dir > 0 ? "left center" : "right center", transformStyle: "preserve-3d" }}
              >
                {scene && (
                  <div className="mx-auto mb-6 max-w-[26rem] overflow-hidden rounded-xl shadow-sm">
                    <ReaderScene id={scene} />
                  </div>
                )}
                <p className="min-h-[6rem] text-center text-[1.25rem] leading-[1.6] text-gray-100 sm:text-[1.375rem]">
                  {reader.pages[page]}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* progress through the book, as a row of page ticks */}
            <div className="mt-8 flex items-center justify-center gap-1">
              {reader.pages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goto(i)}
                  aria-label={`Page ${i + 1}`}
                  className={`h-1 rounded-full transition-all ${
                    i === page ? "w-5 bg-royal-400" : "w-2 bg-white/15 hover:bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] px-5 py-3">
            <button onClick={() => goto(page - 1)} disabled={page === 0} className="btn-ghost !px-4 !py-2 text-sm disabled:opacity-30">
              &larr; Back
            </button>
            {ttsOk &&
              (reading ? (
                <button onClick={stopReading} className="btn-ghost !px-4 !py-2 text-sm !text-coral-300">
                  Stop
                </button>
              ) : (
                <button onClick={() => readPage(reader.pages[page])} className="btn-ghost !px-4 !py-2 text-sm">
                  <SpeakerIcon className="h-4 w-4 shrink-0" />
                  Read to me
                </button>
              ))}
            {page < last ? (
              <button onClick={() => goto(page + 1)} className="btn-primary !px-4 !py-2 text-sm">
                Next &rarr;
              </button>
            ) : (
              <button onClick={onClose} className="btn-primary !px-4 !py-2 text-sm">
                The End
              </button>
            )}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
