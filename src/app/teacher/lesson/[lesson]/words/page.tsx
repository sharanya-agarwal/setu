"use client";

import Link from "next/link";
import { use, useCallback, useEffect, useState } from "react";
import { useSetu } from "@/lib/store";
import { EmptyState } from "@/components/ui";
import { CheckIcon, ChevronLeftIcon, CloseIcon, ExternalIcon, FlagIcon, RefreshIcon, SparkIcon } from "@/components/icons";
import { cardTagKey, type TranslationFlag, type WordCard } from "@/lib/word-bridge";
import { useWbT } from "@/lib/word-bridge-i18n";
import { ClipRecorder } from "@/components/word-bridge/clip-recorder";
import { ClassLanguagesPanel } from "@/components/word-bridge/class-languages";

interface VocabRow {
  index: number;
  enTerm: string;
  enDefinition: string;
  hiTerm: string;
  hiDefinition: string;
}
interface EditorData {
  lesson: { id: string; subjectId: string; title: string; titleHi: string | null; hasHindi: boolean; sections: { title: string; titleHi: string | null }[] };
  vocab: VocabRow[];
  classId: string | null;
  homeLanguage: string;
  aiReady: boolean;
  cards: WordCard[];
  flags: TranslationFlag[];
}

type Notice = { kind: "info" | "warn"; text: string } | null;

/** Word bridge editor: the teacher drafts, checks, edits and approves a lesson's word cards. */
export default function WordBridgeEditor({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson: lessonParam } = use(params);
  const lessonId = decodeURIComponent(lessonParam);
  const { user } = useSetu();
  const w = useWbT();
  const [data, setData] = useState<EditorData | null>(null);
  const [error, setError] = useState("");
  const [drafting, setDrafting] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/word-bridge?lesson=${encodeURIComponent(lessonId)}`, { cache: "no-store" });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d?.error || "error");
      setData(d);
    } catch (e) {
      setError(e instanceof Error ? e.message : "error");
    }
  }, [lessonId]);

  useEffect(() => {
    void load();
  }, [load]);

  async function draft(redo: boolean) {
    if (!data) return;
    setDrafting(true);
    setNotice(null);
    try {
      const r = await fetch("/api/word-bridge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lesson: lessonId, class: data.classId, redo }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d?.error || "error");
      setData((prev) => (prev ? { ...prev, cards: d.cards, flags: d.flags } : prev));
      if (d.ai === "ok" && d.asked === 0) setNotice({ kind: "info", text: w("wb.ed.nothingToDraft", "Every word already has a card. To replace unchecked drafts, use Redraft unchecked cards.") });
      else if (d.ai === "ok") setNotice({ kind: "info", text: w("wb.ed.aiDone", "Drafted {n} cards. Read each one, then approve, edit or reject it.", { n: d.drafted }) });
      else if (d.ai === "unavailable") setNotice({ kind: "warn", text: w("wb.ed.aiUnavailable", "AI draft not available, write your own.") });
      else setNotice({ kind: "warn", text: w("wb.ed.aiFailed", "The AI draft didn't work this time. Cards start from the lesson glossary: make them simpler, or try again.") });
    } catch (e) {
      setNotice({ kind: "warn", text: e instanceof Error ? e.message : "error" });
    } finally {
      setDrafting(false);
    }
  }

  function replaceCard(card: WordCard) {
    setData((prev) => (prev ? { ...prev, cards: prev.cards.map((c) => (c.id === card.id ? card : c)) } : prev));
  }

  async function resolveFlag(id: string) {
    const r = await fetch(`/api/word-bridge/flag?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (r.ok) setData((prev) => (prev ? { ...prev, flags: prev.flags.filter((f) => f.id !== id) } : prev));
  }

  if (user && user.role !== "educator")
    return <EmptyState title={w("wb.ed.onlyTitle", "For teachers")} body={w("wb.ed.onlyBody", "Word cards are checked by a class's teacher.")} />;
  if (error) return <EmptyState title={w("wb.ed.errorTitle", "Couldn't open Word bridge")} body={error} />;
  if (!data) return <p className="t-meta">{w("wb.ed.loading", "Loading…")}</p>;

  const counts = {
    a: data.cards.filter((c) => c.status === "approved").length,
    d: data.cards.filter((c) => c.status === "draft").length,
    r: data.cards.filter((c) => c.status === "rejected").length,
  };
  const lessonHref = `/learn/${data.lesson.subjectId}/${encodeURIComponent(data.lesson.id)}`;

  return (
    <div className="max-w-[880px] space-y-6">
      <div>
        <Link href="/teacher/words" className="btn-ghost btn-sm !px-2">
          <ChevronLeftIcon className="h-4 w-4" />
          {w("wb.ed.backPick", "All lessons")}
        </Link>
        <p className="t-label mt-3">{w("wb.ed.title", "Word bridge")}</p>
        <h1 className="t-h1 mt-1">{data.lesson.title}</h1>
        {data.lesson.titleHi && (
          <p lang="hi" className="t-h3 mt-1 text-gray-300">
            {data.lesson.titleHi}
          </p>
        )}
        <p className="t-meta mt-2">
          {w(
            "wb.ed.intro",
            "Setu drafts plain-language cards for this lesson's key words. A card reaches children only after you approve it.",
          )}
        </p>
        {!data.lesson.hasHindi && <p className="t-meta mt-1">{w("wb.ed.noHindi", "This lesson has no Hindi version. You can still write cards.")}</p>}
      </div>

      {!data.classId ? (
        <EmptyState title={w("wb.ed.class", "Class")} body={w("wb.ed.noClass", "You don't have a class yet. For the demo, run npm run seed:demo.")} />
      ) : (
        <>
          <ClassLanguagesPanel onChange={(k) => setData((prev) => (prev ? { ...prev, homeLanguage: k.homeLanguage } : prev))} />

          <section className="space-y-3" aria-labelledby="wb-cards">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="wb-cards" className="t-h2 mr-auto">
                {w("wb.ed.cardsTitle", "Word cards")}
              </h2>
              <button type="button" className="btn-primary btn-sm" onClick={() => draft(false)} disabled={drafting || data.vocab.length === 0}>
                <SparkIcon className="h-4 w-4" />
                {drafting ? w("wb.ed.drafting", "Drafting…") : w("wb.ed.draft", "Draft with AI")}
              </button>
              {data.cards.length > 0 && (
                <button type="button" className="btn-secondary btn-sm" onClick={() => draft(true)} disabled={drafting}>
                  <RefreshIcon className="h-4 w-4" />
                  {w("wb.ed.redraft", "Redraft unchecked cards")}
                </button>
              )}
              <Link href={lessonHref} className="btn-ghost btn-sm">
                <ExternalIcon className="h-4 w-4" />
                {w("wb.ed.preview", "See it as a child would")}
              </Link>
            </div>
            {!data.aiReady && <p className="t-meta">{w("wb.ed.aiOff", "No AI key on this server: the draft button makes blank cards from the lesson's word list for you to fill in.")}</p>}
            {notice && (
              <p role="status" className={`t-meta ${notice.kind === "warn" ? "text-gold-300" : "text-mint-300"}`}>
                {notice.text}
              </p>
            )}
            {data.cards.length > 0 && <p className="t-meta tabular">{w("wb.ed.counts", "{a} approved · {d} to check · {r} rejected", counts)}</p>}
            {data.vocab.length === 0 && <p className="t-meta">{w("wb.ed.noVocab", "This lesson has no word list.")}</p>}
            {data.vocab.length > 0 && data.cards.length === 0 && (
              <p className="t-meta">
                {w("wb.ed.noCards", "No cards yet. Use the button above to draft them. Without AI you get blank cards with the lesson's words, ready to fill in.")}
              </p>
            )}
            <ul className="space-y-3">
              {data.cards.map((c) => (
                <li key={c.id}>
                  <CardEditor card={c} vocab={data.vocab.find((v) => v.index === c.termIndex)} homeLanguage={data.homeLanguage} onCard={replaceCard} />
                </li>
              ))}
            </ul>
            <p className="t-meta">{w("wb.ed.privacy", "Clips are kept only on this server for your class, and children hear them only once the card is approved.")}</p>
          </section>

          {data.flags.length > 0 && (
            <section aria-labelledby="wb-flags" className="space-y-2">
              <h2 id="wb-flags" className="t-h2">
                {w("wb.ed.flags", "Your notes on the Hindi text")}
              </h2>
              <ul className="space-y-2">
                {data.flags.map((f) => (
                  <li key={f.id} className="glass flex items-start gap-3 rounded-[12px] p-3">
                    <FlagIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                    <div className="min-w-0 flex-1">
                      <p className="t-label">
                        {f.sectionIndex === -1
                          ? w("wb.ed.sectionWords", "Word list")
                          : data.lesson.sections[f.sectionIndex]?.titleHi || data.lesson.sections[f.sectionIndex]?.title}
                      </p>
                      <p className="mt-0.5 text-sm text-gray-300">{f.note}</p>
                    </div>
                    <button type="button" className="btn-ghost btn-sm" onClick={() => resolveFlag(f.id)}>
                      <CheckIcon className="h-4 w-4" />
                      {w("wb.ed.resolve", "Done")}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function CardEditor({ card, vocab, homeLanguage, onCard }: { card: WordCard; vocab?: VocabRow; homeLanguage: string; onCard: (c: WordCard) => void }) {
  const w = useWbT();
  const [f, setF] = useState({
    hiTerm: card.hiTerm,
    enTerm: card.enTerm,
    simpleHi: card.simpleHi,
    exampleHi: card.exampleHi,
    homeTerm: card.homeTerm ?? "",
    forms: (card.forms ?? []).join(", "),
  });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  // A redraft replaces the card on the server; pick up its new text.
  useEffect(() => {
    setF({
      hiTerm: card.hiTerm,
      enTerm: card.enTerm,
      simpleHi: card.simpleHi,
      exampleHi: card.exampleHi,
      homeTerm: card.homeTerm ?? "",
      forms: (card.forms ?? []).join(", "),
    });
  }, [card.updatedAt, card.hiTerm, card.enTerm, card.simpleHi, card.exampleHi, card.homeTerm, card.forms]);

  const lang = card.homeLanguage || homeLanguage;
  const tag = cardTagKey(card);

  async function act(action: "save" | "approve" | "reject" | "reopen") {
    if (action === "approve" && (!f.hiTerm.trim() || !f.simpleHi.trim()))
      return setMsg({ kind: "err", text: w("wb.ed.needText", "Write the plain-language meaning before approving.") });
    setBusy(true);
    setMsg(null);
    try {
      const body: Record<string, unknown> = { id: card.id, action };
      if (action === "save" || action === "approve") Object.assign(body, f, { homeLanguage: f.homeTerm ? lang : undefined });
      const r = await fetch("/api/word-bridge", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d?.error || "error");
      onCard(d.card);
      if (action === "save") setMsg({ kind: "ok", text: w("wb.ed.saved", "Saved") });
    } catch (e) {
      setMsg({ kind: "err", text: e instanceof Error ? e.message : "error" });
    } finally {
      setBusy(false);
    }
  }

  const statusText =
    card.status === "approved"
      ? w("wb.ed.statusApproved", "Approved: children can see it")
      : card.status === "rejected"
        ? w("wb.ed.statusRejected", "Rejected: children don't see it")
        : w("wb.ed.statusDraft", "To check");
  const tone =
    card.status === "approved" ? "!border-mint-400/30 !bg-mint-400/10 !text-mint-300" : card.status === "rejected" ? "opacity-70" : "!border-gold-400/30 !bg-gold-400/10 !text-gold-300";
  const fieldId = (k: string) => `${card.id}-${k}`;

  return (
    <article className={`glass rounded-[var(--radius-card,16px)] p-4 ${card.status === "rejected" ? "opacity-75" : ""}`} aria-label={card.hiTerm || card.enTerm}>
      <div className="flex flex-wrap items-center gap-2">
        <h3 lang="hi" className="t-h3 mr-auto">
          {card.hiTerm || card.enTerm} <span className="t-meta font-normal">· {card.enTerm}</span>
        </h3>
        <span className={`chip ${tone}`}>{statusText}</span>
        <span className="chip">{w(tag.key, tag.en)}</span>
      </div>
      {vocab?.hiDefinition && (
        <p lang="hi" className="t-meta mt-1">
          {w("wb.ed.glossary", "Lesson glossary")}: {vocab.hiDefinition}
        </p>
      )}

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field id={fieldId("hi")} label={w("wb.ed.hiTerm", "Textbook word (Hindi)")} value={f.hiTerm} lang="hi" onChange={(v) => setF({ ...f, hiTerm: v })} max={60} />
        <Field id={fieldId("en")} label={w("wb.ed.enTerm", "English word")} value={f.enTerm} onChange={(v) => setF({ ...f, enTerm: v })} max={60} />
        <Field
          id={fieldId("simple")}
          label={w("wb.ed.simpleHi", "Meaning in plain Hindi")}
          value={f.simpleHi}
          lang="hi"
          multiline
          onChange={(v) => setF({ ...f, simpleHi: v })}
          max={280}
        />
        <Field
          id={fieldId("ex")}
          label={w("wb.ed.exampleHi", "Everyday example")}
          value={f.exampleHi}
          lang="hi"
          multiline
          onChange={(v) => setF({ ...f, exampleHi: v })}
          max={280}
        />
        <div>
          <Field
            id={fieldId("home")}
            label={lang ? w("wb.ed.homeTerm", "Word in {lang}", { lang }) : w("wb.ed.homeTermNoLang", "Word in the home language (choose the language above first)")}
            value={f.homeTerm}
            placeholder={w("wb.ed.homeTermPh", "Write it yourself, or leave empty")}
            onChange={(v) => setF({ ...f, homeTerm: v })}
            max={60}
          />
          {card.origin === "ai" && card.homeTerm && !card.editedByTeacher && card.status === "draft" && (
            <p className="t-meta mt-1 text-gold-300">{w("wb.ed.homeTermAi", "AI guess: check it, it may be wrong")}</p>
          )}
        </div>
        <Field id={fieldId("forms")} label={w("wb.ed.forms", "Other forms of this word in the lesson (comma-separated)")} value={f.forms} lang="hi" onChange={(v) => setF({ ...f, forms: v })} max={200} />
      </div>

      <ClipRecorder card={card} defaultLanguage={lang} onCard={onCard} />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {card.status !== "rejected" && (
          <button type="button" className="btn-primary btn-sm" onClick={() => act("approve")} disabled={busy}>
            <CheckIcon className="h-4 w-4" />
            {card.status === "approved" ? w("wb.ed.saveApproved", "Save changes") : w("wb.ed.approve", "Approve")}
          </button>
        )}
        {card.status === "draft" && (
          <button type="button" className="btn-secondary btn-sm" onClick={() => act("save")} disabled={busy}>
            {w("wb.ed.save", "Save")}
          </button>
        )}
        {card.status !== "rejected" ? (
          <button type="button" className="btn-ghost btn-sm" onClick={() => act("reject")} disabled={busy}>
            <CloseIcon className="h-4 w-4" />
            {w("wb.ed.reject", "Reject")}
          </button>
        ) : (
          <button type="button" className="btn-secondary btn-sm" onClick={() => act("reopen")} disabled={busy}>
            <RefreshIcon className="h-4 w-4" />
            {w("wb.ed.reopen", "Check again")}
          </button>
        )}
        {card.status === "approved" && (
          <button type="button" className="btn-ghost btn-sm" onClick={() => act("reopen")} disabled={busy}>
            {w("wb.ed.unapprove", "Hide from children")}
          </button>
        )}
        {msg && (
          <span role={msg.kind === "err" ? "alert" : "status"} className={`t-meta ${msg.kind === "err" ? "text-gold-300" : "text-mint-300"}`}>
            {msg.text}
          </span>
        )}
      </div>
    </article>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  max,
  lang,
  multiline,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  max: number;
  lang?: string;
  multiline?: boolean;
  placeholder?: string;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="t-label">{label}</span>
      {multiline ? (
        <textarea id={id} lang={lang} className="field mt-1 min-h-[72px] w-full" value={value} maxLength={max} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} lang={lang} className="field mt-1 w-full" value={value} maxLength={max} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}
