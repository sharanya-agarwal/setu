"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { allLessons, getSubject } from "@/content";
import { useSetu } from "@/lib/store";
import { pickedSubjectId, subjectsFor, usedSubjectIds } from "@/lib/subject-view";
import { learningLanguage, studentBand, studentBoard, unitVisible } from "@/lib/band";
import { renderInline } from "@/lib/rich";
import { GlassCard } from "@/components/ui";
import { SubjectIcon, ShuffleIcon } from "@/components/icons";
import type { Lesson, SubjectId } from "@/lib/types";

interface Card {
  front: string;
  back: string;
  tag: string;
}

function buildDeck(lesson: Lesson): Card[] {
  const cards: Card[] = [];
  for (const v of lesson.vocabulary ?? []) cards.push({ front: v.term, back: v.definition, tag: "Vocabulary" });
  for (const q of lesson.questions.slice(0, 12)) {
    cards.push({ front: q.prompt, back: `${q.answer}\n\n${q.explanation}`, tag: q.skill });
  }
  return cards;
}

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export default function FlashcardsPage() {
  const { state, awardXp } = useSetu();
  // Only the student's own subjects, under their board's names (subject-rules.ts):
  // the raw library list showed Design and "Individuals & Societies" to every board.
  const visibleSubjects = subjectsFor(state.personalization, state.grade, usedSubjectIds(state));
  // The raw pick; the selection is derived so it is always a listed subject
  // (a "math" default would point at nothing for a student who dropped Maths).
  const [subjectPick, setSubjectId] = useState<SubjectId | null>(null);
  const subjectId = pickedSubjectId(visibleSubjects, subjectPick);
  const [lessonId, setLessonId] = useState<string>("");
  const [deck, setDeck] = useState<Card[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [awarded, setAwarded] = useState(false);

  const subject = getSubject(subjectId)!;
  const band = studentBand(state);
  const lang = learningLanguage(state);
  const board = studentBoard(state);
  const lessons = useMemo(
    () => allLessons(subject).filter(({ unit }) => unitVisible(unit, band, lang, board)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [subjectId, band, board]
  );

  // Default to the first lesson when subject changes.
  useEffect(() => {
    const first = lessons[0]?.lesson;
    if (first) {
      setLessonId(first.id);
      setDeck(buildDeck(first));
      setIdx(0);
      setFlipped(false);
      setAwarded(false);
    }
  }, [subjectId]);

  function loadLesson(id: string) {
    const found = lessons.find(({ lesson }) => lesson.id === id);
    if (!found) return;
    setLessonId(id);
    setDeck(buildDeck(found.lesson));
    setIdx(0);
    setFlipped(false);
    setAwarded(false);
  }

  function next() {
    setFlipped(false);
    setIdx((i) => {
      const n = i + 1;
      if (n >= deck.length) {
        if (!awarded) {
          awardXp(5);
          setAwarded(true);
        }
        return i; // stay on last; completion handled by awarded flag
      }
      return n;
    });
  }
  function prev() {
    setFlipped(false);
    setIdx((i) => Math.max(0, i - 1));
  }

  // Keyboard: space flips, arrows navigate.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const card = deck[idx];
  const atEnd = idx >= deck.length - 1;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/library" className="chip hover:bg-white/15">← Library</Link>
        <h1 className="t-h1">Flashcards</h1>
      </div>

      {/* Pickers */}
      <div className="flex flex-wrap gap-2">
        {visibleSubjects.map((s) => (
          <button
            key={s.id}
            onClick={() => setSubjectId(s.id)}
            className={`chip cursor-pointer ${subjectId === s.id ? "!bg-royal-500/30 !border-royal-400 text-white" : "hover:bg-white/15"}`}
          >
            <SubjectIcon id={s.id} className="h-4 w-4 shrink-0" />
            {s.name}
          </button>
        ))}
      </div>
      <select
        value={lessonId}
        onChange={(e) => loadLesson(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-royal-400 focus:outline-none"
      >
        {lessons.map(({ unit, lesson }) => (
          <option key={lesson.id} value={lesson.id} className="bg-ink-800">
            {unit.title} — {lesson.title}
          </option>
        ))}
      </select>

      {card ? (
        <>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span className="chip">{card.tag}</span>
            <span>{idx + 1} / {deck.length}</span>
          </div>

          {/* Flip card */}
          <button onClick={() => setFlipped((f) => !f)} className="w-full [perspective:1200px]" aria-label="Flip card">
            <div
              className="relative min-h-[240px] w-full transition-transform duration-500 [transform-style:preserve-3d]"
              style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
            >
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center [backface-visibility:hidden]">
                <div className="text-lg font-medium leading-relaxed text-white">{renderInline(card.front)}</div>
              </div>
              <div
                className="absolute inset-0 flex items-center justify-center overflow-auto rounded-2xl border border-royal-400/40 bg-royal-500/15 p-6 text-center [backface-visibility:hidden]"
                style={{ transform: "rotateY(180deg)" }}
              >
                <div className="text-sm leading-relaxed text-gray-100">{renderInline(card.back)}</div>
              </div>
            </div>
          </button>
          <div className="text-center text-xs text-gray-500">Tap the card or press space to flip · ← → to move</div>

          <div className="flex items-center justify-between gap-3">
            <button onClick={prev} disabled={idx === 0} className="btn-ghost disabled:opacity-40">← Prev</button>
            <button onClick={() => setDeck((d) => shuffle(d))} className="btn-ghost text-sm">
              <ShuffleIcon className="h-4 w-4 shrink-0" />
              Shuffle
            </button>
            {atEnd ? (
              <span className="chip text-mint-300">{awarded ? "Deck complete ✓ +5 XP" : "Last card"}</span>
            ) : (
              <button onClick={next} className="btn-primary">Next →</button>
            )}
          </div>
        </>
      ) : (
        <GlassCard className="p-6 text-sm text-gray-400">This lesson has no flashcards yet.</GlassCard>
      )}
    </div>
  );
}
