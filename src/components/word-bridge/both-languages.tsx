"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { loadHiPack } from "@/content/hi";
import type { HiLesson } from "@/lib/localize";
import type { Lesson, SubjectId } from "@/lib/types";
import { useLowData } from "@/lib/low-data";
import { stripBrackets } from "@/lib/word-bridge";
import { useWbT } from "@/lib/word-bridge-i18n";
import { FlagIcon, PencilIcon } from "@/components/icons";
import { useWordCards } from "./use-word-cards";
import { WordCardSheet, type WordEntry } from "./word-card";

/**
 * Both-languages view: the lesson's own Hindi version and the English original side
 * by side (stacked on a phone), with the key words tappable. A tap opens the card the
 * teacher approved, or the lesson glossary entry when there is no approved card.
 *
 * There is no machine translation here. A lesson without a Hindi version says so and
 * stays English. The Hindi text is kept on the device after the first online visit,
 * so the view still works with data off.
 */
function hiKey(lessonId: string) {
  return `setu-hi-lesson:${lessonId}`;
}

type HiState = { status: "loading" } | { status: "ready"; hi: HiLesson; fromDevice: boolean } | { status: "missing" } | { status: "offlineMissing" };

function useHiLesson(subjectId: SubjectId, lessonId: string): HiState {
  const [state, setState] = useState<HiState>({ status: "loading" });
  useEffect(() => {
    let alive = true;
    let saved: HiLesson | null = null;
    try {
      saved = JSON.parse(localStorage.getItem(hiKey(lessonId)) ?? "null");
    } catch {
      saved = null;
    }
    loadHiPack(subjectId).then((pack) => {
      if (!alive) return;
      const hi = pack.lessons?.[lessonId];
      if (hi) {
        setState({ status: "ready", hi, fromDevice: false });
        try {
          localStorage.setItem(hiKey(lessonId), JSON.stringify(hi));
        } catch {
          /* storage full: still works online */
        }
        return;
      }
      // An empty pack means either "not translated" or "the chunk failed to load".
      if (saved) setState({ status: "ready", hi: saved, fromDevice: true });
      else setState({ status: typeof navigator !== "undefined" && navigator.onLine === false ? "offlineMissing" : "missing" });
    });
    return () => {
      alive = false;
    };
  }, [subjectId, lessonId]);
  return state;
}

interface Term {
  text: string;
  index: number;
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** One regex that finds any key word; longest first so "मीठा पानी" wins over "पानी". */
function termMatcher(terms: Term[], latin: boolean): { re: RegExp; lookup: Map<string, number> } | null {
  const lookup = new Map<string, number>();
  for (const t of terms) {
    const k = latin ? t.text.toLowerCase() : t.text;
    if (t.text.length >= 2 && !lookup.has(k)) lookup.set(k, t.index);
  }
  if (lookup.size === 0) return null;
  const list = [...lookup.keys()].sort((a, b) => b.length - a.length).map(escapeRe);
  // Devanagari has no \b in JS regex; plain substring matching there is fine because
  // the words are whole textbook terms. English uses word boundaries.
  const src = latin ? `\\b(${list.join("|")})\\b` : `(${list.join("|")})`;
  return { re: new RegExp(src, latin ? "gi" : "g"), lookup };
}

function withTerms(text: string, m: ReturnType<typeof termMatcher>, latin: boolean, onTap: (i: number) => void, keyBase: string): ReactNode {
  if (!m) return text;
  const out: ReactNode[] = [];
  let last = 0;
  m.re.lastIndex = 0;
  for (let hit = m.re.exec(text); hit; hit = m.re.exec(text)) {
    const word = hit[0];
    const idx = m.lookup.get(latin ? word.toLowerCase() : word);
    if (idx === undefined) continue;
    if (hit.index > last) out.push(text.slice(last, hit.index));
    out.push(
      <button
        key={`${keyBase}-${hit.index}`}
        type="button"
        onClick={() => onTap(idx)}
        className="inline rounded-sm px-0.5 font-medium text-royal-300 underline decoration-dotted decoration-2 underline-offset-4 hover:bg-royal-500/10 focus-visible:outline focus-visible:outline-2"
      >
        {word}
      </button>,
    );
    last = hit.index + word.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Markdown-lite (bold, line breaks, paragraphs) with tappable key words. */
function RichWithTerms({ text, m, latin, onTap, lang }: { text: string; m: ReturnType<typeof termMatcher>; latin: boolean; onTap: (i: number) => void; lang: string }) {
  return (
    <div lang={lang} className="t-read">
      {text.split(/\n\n+/).map((para, pi) => (
        <p key={pi} className="leading-relaxed [&:not(:first-child)]:mt-3">
          {para.split("\n").map((line, li) => (
            <Fragment key={li}>
              {li > 0 && <br />}
              {line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
                part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
                  <strong key={i} className="font-semibold text-white">
                    {withTerms(part.slice(2, -2), m, latin, onTap, `${pi}-${li}-${i}`)}
                  </strong>
                ) : (
                  <Fragment key={i}>{withTerms(part.replace(/\*/g, ""), m, latin, onTap, `${pi}-${li}-${i}`)}</Fragment>
                ),
              )}
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}

function FlagForm({ lessonId, section }: { lessonId: string; section: number }) {
  const w = useWbT();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | string>("idle");
  async function send() {
    setState("sending");
    const r = await fetch("/api/word-bridge/flag", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lesson: lessonId, section, note }),
    }).catch(() => null);
    if (r?.ok) {
      setState("sent");
      setNote("");
      setOpen(false);
    } else setState((await r?.json().catch(() => null))?.error ?? "Could not save. Check the internet and try again.");
  }
  if (state === "sent") return <p className="t-meta mt-2">{w("wb.flag.sent", "Note saved. It does not change the lesson by itself.")}</p>;
  if (!open)
    return (
      <button type="button" className="btn-ghost btn-sm mt-2" onClick={() => setOpen(true)}>
        <FlagIcon className="h-4 w-4" />
        {w("wb.flag.button", "Flag a problem in the Hindi")}
      </button>
    );
  return (
    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
      <input
        className="field flex-1"
        value={note}
        maxLength={300}
        onChange={(e) => setNote(e.target.value)}
        placeholder={w("wb.flag.placeholder", "What reads wrong or is too hard?")}
        aria-label={w("wb.flag.placeholder", "What reads wrong or is too hard?")}
      />
      <button type="button" className="btn-secondary btn-sm" disabled={!note.trim() || state === "sending"} onClick={send}>
        {w("wb.flag.send", "Send")}
      </button>
      {state !== "idle" && state !== "sending" && <p className="t-meta">{state}</p>}
    </div>
  );
}

export function BothLanguagesView({
  subjectId,
  lesson,
  userId,
  isTeacher,
}: {
  subjectId: SubjectId;
  /** The English original (not the localized copy). */
  lesson: Lesson;
  userId: string | undefined;
  isTeacher: boolean;
}) {
  const w = useWbT();
  const hiState = useHiLesson(subjectId, lesson.id);
  const [lowData, setLowData] = useLowData();
  const words = useWordCards(userId, lesson.id, { enabled: !!userId, lowData });
  const [open, setOpen] = useState<WordEntry | null>(null);
  const close = useCallback(() => setOpen(null), []);

  const hi = hiState.status === "ready" ? hiState.hi : null;
  const vocab = lesson.vocabulary ?? [];

  const { hiM, enM } = useMemo(() => {
    const hiTerms: Term[] = [];
    const enTerms: Term[] = [];
    vocab.forEach((v, i) => {
      const card = words.cards.find((c) => c.termIndex === i);
      const base = stripBrackets(hi?.vocabulary?.[i]?.term ?? "");
      for (const t of [base, card?.hiTerm ?? "", ...(card?.forms ?? [])]) if (t) hiTerms.push({ text: t, index: i });
      for (const t of [v.term, card?.enTerm ?? ""]) if (t) enTerms.push({ text: t, index: i });
    });
    return { hiM: termMatcher(hiTerms, false), enM: termMatcher(enTerms, true) };
  }, [vocab, hi, words.cards]);

  function tap(i: number) {
    const v = vocab[i];
    if (!v) return;
    setOpen({
      termIndex: i,
      card: words.cards.find((c) => c.termIndex === i),
      glossary: {
        hiTerm: stripBrackets(hi?.vocabulary?.[i]?.term ?? ""),
        hiDefinition: hi?.vocabulary?.[i]?.definition ?? "",
        enTerm: v.term,
        enDefinition: v.definition,
      },
    });
  }

  const checked = words.cards.length;

  return (
    <section aria-labelledby="both-title" className="space-y-4">
      <div className="glass p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="both-title" className="t-h2 flex-1">
            {w("wb.both.title", "Hindi and English side by side")}
          </h2>
          <label className="t-meta inline-flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={lowData} onChange={(e) => setLowData(e.target.checked)} />
            {w("wb.low.label", "Low data")}
          </label>
        </div>
        {hi && <p className="t-meta mt-1">{w("wb.both.hint", "Tap an underlined word to see what it means in simple words.")}</p>}
        {checked > 0 && <p className="t-meta mt-1">{w("wb.both.checkedCount", "{n} word cards checked by your teacher", { n: checked })}</p>}
        {words.fromDevice && <p className="t-meta mt-1">{w("wb.both.cardsFromDevice", "Word cards are shown from this phone (no internet right now).")}</p>}
        {lowData && <p className="t-meta mt-1">{w("wb.low.on", "Low data is on: pictures and voice clips won't download by themselves.")}</p>}
        {isTeacher && (
          <Link href={`/teacher/lesson/${encodeURIComponent(lesson.id)}/words`} className="btn-secondary btn-sm mt-3">
            <PencilIcon className="h-4 w-4" />
            {w("wb.teacher.editLink", "Check this lesson's word cards")}
          </Link>
        )}
      </div>

      {hiState.status === "loading" && <p className="t-meta">{w("wb.both.loading", "Loading the Hindi lesson…")}</p>}
      {hiState.status === "missing" && (
        <p className="glass p-4 text-[0.9375rem] text-gray-300" role="status">
          {w("wb.both.missing", "This lesson has no Hindi version yet, so it is in English only. Setu does not machine-translate lessons.")}
        </p>
      )}
      {hiState.status === "offlineMissing" && (
        <p className="glass p-4 text-[0.9375rem] text-gray-300" role="status">
          {w("wb.both.offlineMissing", "The Hindi lesson isn't saved on this phone and there is no internet. Open this lesson once with internet.")}
        </p>
      )}

      {lesson.sections.map((sec, i) => {
        const hs = hi?.sections?.[i];
        return (
          <article key={i} className="glass p-4 sm:p-6">
            <div className={`grid gap-5 ${hs ? "md:grid-cols-2" : ""}`}>
              {hs && (
                <div>
                  <p className="t-label mb-1">{w("wb.both.hindi", "Hindi")}</p>
                  {hs.title && (
                    <h3 lang="hi" className="t-h3 mb-2">
                      {hs.title}
                    </h3>
                  )}
                  {hs.body ? <RichWithTerms text={hs.body} m={hiM} latin={false} onTap={tap} lang="hi" /> : null}
                </div>
              )}
              <div className={hs ? "border-t border-[var(--hairline)] pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0" : ""}>
                <p className="t-label mb-1">{w("wb.both.english", "English")}</p>
                <h3 lang="en" className="t-h3 mb-2">
                  {sec.title}
                </h3>
                <RichWithTerms text={sec.body} m={enM} latin onTap={tap} lang="en" />
              </div>
            </div>
            {isTeacher && hs && <FlagForm lessonId={lesson.id} section={i} />}
          </article>
        );
      })}

      {vocab.length > 0 && (
        <section className="glass p-4 sm:p-6" aria-labelledby="both-words">
          <h3 id="both-words" className="t-h2">
            {w("wb.both.words", "Key words")}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {vocab.map((v, i) => {
              const card = words.cards.find((c) => c.termIndex === i);
              const hiTerm = card?.hiTerm || stripBrackets(hi?.vocabulary?.[i]?.term ?? "");
              return (
                <li key={i}>
                  <button type="button" onClick={() => tap(i)} className={`chip !h-auto !py-1.5 ${card ? "!border-mint-400/30" : ""}`}>
                    {hiTerm && (
                      <span lang="hi" className="font-medium">
                        {hiTerm}
                      </span>
                    )}
                    <span lang="en" className="text-gray-400">
                      {hiTerm ? ` · ${v.term}` : v.term}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {isTeacher && hi && <FlagForm lessonId={lesson.id} section={-1} />}
        </section>
      )}

      {open && <WordCardSheet entry={open} onClose={close} />}
    </section>
  );
}
