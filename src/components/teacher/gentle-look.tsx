"use client";

import { useCallback, useEffect, useState } from "react";
import { EyeOff, Lock, RotateCcw, Volume2 } from "lucide-react";
import { useLanguage, type Lang } from "@/lib/i18n";

/**
 * Teacher-only "might help to try" reading notes (src/lib/gentle-note.ts,
 * GET/POST /api/teacher/notes). PROTOTYPE: not validated, not a screening. The child
 * never sees any of this. It names no condition: it only says what helped on the
 * child's own answers and what the teacher might try.
 *
 * Import and place it on the teacher home: <GentleLook />.
 */

interface Note {
  studentId: string;
  name: string;
  demo: boolean;
  dismissed: boolean;
  withReadAloud: { right: number; total: number };
  withoutReadAloud: { right: number; total: number };
  skills: string[];
}
interface ClassNotes {
  id: string;
  name: string;
  demo: boolean;
  children: number;
  consentOn: number;
  notes: Note[];
}

const EN = {
  title: "Private reading notes",
  intro: "Only you see these. A note appears when a child gets clearly more answers right when the question was read aloud to them. It is a suggestion to try, not a judgement.",
  prototype: "Prototype, not validated, not a screening",
  noteHead: "{name} gets more right with read-aloud on.",
  counts: "With read-aloud: {a} of {b} right. Without: {c} of {d} right.",
  tip: "It might help to keep read-aloud on and try shorter passages. If you are still worried, your school's special educator can help.",
  skills: "From practice on",
  dismiss: "Dismiss",
  showDismissed: "Show dismissed notes ({n})",
  hideDismissed: "Hide dismissed notes",
  restore: "Show again",
  dismissedTag: "Dismissed",
  none: "No notes right now. That is the usual case.",
  consent: "Notes are made only for children whose parent said yes to this ({on} of {all} in this class). The child is never told and sees no score.",
  privacy: "What is used: whether read-aloud was on for each practice answer, and if it was right. Nothing is sent to anyone else, and a parent can switch it off at any time, which deletes these facts.",
  loading: "Loading notes…",
  error: "Couldn't load the notes.",
  retry: "Try again",
  demo: "Demo data: made-up children.",
};
type Copy = typeof EN;
const HI: Copy = {
  title: "पढ़ाई पर निजी नोट",
  intro: "ये सिर्फ़ आप देखती/देखते हैं। नोट तब दिखता है जब किसी बच्चे के सवाल पढ़कर सुनाने पर उसके साफ़ तौर पर ज़्यादा जवाब सही होते हैं। यह आज़माने का सुझाव है, कोई फ़ैसला नहीं।",
  prototype: "प्रोटोटाइप, जाँचा हुआ नहीं, कोई स्क्रीनिंग नहीं",
  noteHead: "{name} पढ़कर सुनाने के साथ ज़्यादा सही करता/करती है।",
  counts: "पढ़कर सुनाने के साथ: {b} में से {a} सही। बिना: {d} में से {c} सही।",
  tip: "पढ़कर सुनाना चालू रखना और छोटे हिस्से आज़माना मदद कर सकता है। अगर फिर भी चिंता हो, तो आपके स्कूल के विशेष शिक्षक मदद कर सकते हैं।",
  skills: "इन पर अभ्यास से",
  dismiss: "हटाएँ",
  showDismissed: "हटाए गए नोट दिखाएँ ({n})",
  hideDismissed: "हटाए गए नोट छिपाएँ",
  restore: "फिर से दिखाएँ",
  dismissedTag: "हटाया गया",
  none: "अभी कोई नोट नहीं। आम तौर पर ऐसा ही होता है।",
  consent: "नोट सिर्फ़ उन बच्चों के लिए बनते हैं जिनके माता-पिता ने इसके लिए हाँ कहा है (इस कक्षा में {all} में से {on})। बच्चे को कभी नहीं बताया जाता और उसे कोई अंक नहीं दिखता।",
  privacy: "क्या इस्तेमाल होता है: हर अभ्यास जवाब पर पढ़कर सुनाना चालू था या नहीं, और जवाब सही था या नहीं। कुछ भी किसी और को नहीं भेजा जाता, और माता-पिता इसे कभी भी बंद कर सकते हैं, जिससे ये बातें मिट जाती हैं।",
  loading: "नोट लोड हो रहे हैं…",
  error: "नोट लोड नहीं हो सके।",
  retry: "फिर कोशिश करें",
  demo: "डेमो डेटा: काल्पनिक बच्चे।",
};
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

export function gentleCopy(lang: Lang): Copy {
  return lang === "hi" ? HI : EN;
}

export function GentleLook() {
  const { lang } = useLanguage();
  const c = gentleCopy(lang);
  const [data, setData] = useState<ClassNotes[] | null>(null);
  const [error, setError] = useState(false);
  const [showDismissed, setShowDismissed] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(false);
    fetch("/api/teacher/notes", { cache: "no-store" })
      .then(async (r) => {
        if (!r.ok) throw new Error(String(r.status));
        const d = await r.json();
        setData(d.classes ?? []);
      })
      .catch(() => setError(true));
  }, []);
  useEffect(load, [load]);

  async function setDismissed(studentId: string, dismissed: boolean) {
    setBusy(studentId);
    // Optimistic: the teacher sees it go at once; a failed save puts it back.
    setData((d) => d?.map((k) => ({ ...k, notes: k.notes.map((n) => (n.studentId === studentId ? { ...n, dismissed } : n)) })) ?? d);
    try {
      const r = await fetch("/api/teacher/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, dismissed }),
      });
      if (!r.ok) throw new Error();
    } catch {
      setData((d) => d?.map((k) => ({ ...k, notes: k.notes.map((n) => (n.studentId === studentId ? { ...n, dismissed: !dismissed } : n)) })) ?? d);
    } finally {
      setBusy(null);
    }
  }

  return (
    <section aria-labelledby="gentle-title" className="glass p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 id="gentle-title" className="t-h2 flex items-center gap-2">
          <Lock className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
          {c.title}
        </h2>
        <span className="chip">{c.prototype}</span>
      </div>
      <p className="t-meta mt-2 max-w-2xl">{c.intro}</p>

      {error && (
        <div className="mt-4 flex items-center gap-3">
          <p className="text-sm text-gray-300">{c.error}</p>
          <button type="button" onClick={load} className="btn-secondary btn-sm">
            {c.retry}
          </button>
        </div>
      )}
      {!error && !data && <p className="t-meta mt-4">{c.loading}</p>}

      {data?.map((k) => {
        const visible = k.notes.filter((n) => showDismissed || !n.dismissed);
        const hidden = k.notes.filter((n) => n.dismissed).length;
        return (
          <div key={k.id} className="mt-5">
            {data.length > 1 && <h3 className="t-h3 mb-2">{k.name}</h3>}
            {visible.length === 0 ? (
              <p className="text-sm text-gray-300">{c.none}</p>
            ) : (
              <ul className="space-y-3">
                {visible.map((n) => (
                  <li key={n.studentId} className={`glass-sunken p-4 ${n.dismissed ? "opacity-70" : ""}`}>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="flex items-center gap-2 font-medium text-white">
                        <Volume2 className="h-4 w-4 shrink-0 text-royal-500" aria-hidden="true" />
                        {fill(c.noteHead, { name: n.name })}
                      </p>
                      {n.dismissed && <span className="chip">{c.dismissedTag}</span>}
                    </div>
                    <p className="tabular mt-1.5 text-sm text-gray-300">
                      {fill(c.counts, {
                        a: n.withReadAloud.right,
                        b: n.withReadAloud.total,
                        c: n.withoutReadAloud.right,
                        d: n.withoutReadAloud.total,
                      })}
                    </p>
                    <p className="mt-1.5 text-sm text-gray-200">{c.tip}</p>
                    {n.skills.length > 0 && (
                      <p className="t-meta mt-1.5">
                        {c.skills}: {n.skills.join(", ")}
                      </p>
                    )}
                    <div className="mt-3">
                      <button
                        type="button"
                        disabled={busy === n.studentId}
                        onClick={() => setDismissed(n.studentId, !n.dismissed)}
                        className="btn-secondary btn-sm"
                      >
                        {n.dismissed ? <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" /> : <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />}
                        {n.dismissed ? c.restore : c.dismiss}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {hidden > 0 && (
              <button type="button" onClick={() => setShowDismissed((v) => !v)} className="btn-text btn-sm mt-2">
                {showDismissed ? c.hideDismissed : fill(c.showDismissed, { n: hidden })}
              </button>
            )}
            <p className="t-meta mt-3 max-w-2xl">
              {fill(c.consent, { on: k.consentOn, all: k.children })}
              {k.demo && <> {c.demo}</>}
            </p>
          </div>
        );
      })}
      {data && <p className="t-meta mt-3 max-w-2xl">{c.privacy}</p>}
    </section>
  );
}

export default GentleLook;
