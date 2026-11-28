"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PhoneCall, PhoneOff, School, Smartphone, Sparkles } from "lucide-react";
import { useSetu } from "@/lib/store";
import { useRT } from "@/lib/reach-i18n";
import { EmptyState } from "@/components/ui";
import { LEVEL_ORDER, NOT_REACHED_DAYS, type LevelId } from "@/lib/levels";
import { CALL_SCRIPTS, KIT_SMS, KIT_SMS_EN, SMS_MAX_CHARS, smsParts, type KitLevel } from "@/lib/sms-kit";
import type { RosterChild, RosterClass } from "@/lib/reach";

/**
 * The teacher's class view for "When school stops":
 *  1. Not reached in 7+ days (from last study, last sync, SMS reply or a logged call),
 *     with "log call: reached / not reached".
 *  2. School closed kit: children grouped by level from their answers (not class or
 *     age), one parent SMS per group in the language the teacher picks (160-character
 *     limit), and a call script. SENDING IS SIMULATED: no SMS gateway is connected.
 *  3. The whole class by level.
 */

const LANG_EXAMPLES = ["Hindi", "Hindi (Roman letters)", "English", "Gondi", "Halbi", "Bengali", "Swahili", "Quechua", "Tagalog", "Arabic", "Spanish"];
const LANG_KEY = "setu_closure_lang";

function defaultSms(lang: string, lv: KitLevel): string | null {
  const l = lang.trim().toLowerCase();
  if (l === "hindi" || l === "हिन्दी" || l === "हिंदी") return KIT_SMS[lv].hi;
  if (l === "hindi (roman letters)" || l === "hinglish") return KIT_SMS[lv].roman;
  if (l === "english") return KIT_SMS_EN[lv];
  return null;
}

export default function TeacherClassPage() {
  const { user, ready } = useSetu();
  const r = useRT();
  const [classes, setClasses] = useState<RosterClass[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    fetch("/api/teacher/roster", { cache: "no-store" })
      .then(async (res) => {
        const d = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(d?.error || "error");
        setClasses(d.classes ?? []);
        setError(null);
      })
      .catch((e: Error) => setError(e.message === "Failed to fetch" ? r("cls.offline", "No internet. The class list needs a connection.") : e.message));
  }, [r]);

  useEffect(() => {
    if (ready && user?.role === "educator") load();
  }, [ready, user, load]);

  if (ready && (!user || user.role !== "educator"))
    return <EmptyState title={r("cls.onlyTitle", "For teachers")} body={r("cls.onlyBody", "This page is for teacher accounts.")} />;
  if (error) return <EmptyState title={r("cls.errorTitle", "Couldn't load your class")} body={error} />;
  if (!classes) return <p className="t-meta">{r("cls.loading", "Loading…")}</p>;
  if (classes.length === 0)
    return <EmptyState title={r("cls.noClassTitle", "No class yet")} body={r("cls.noClassBody", "Run npm run seed:demo to create the demo class.")} />;

  return (
    <div className="max-w-[960px] space-y-12">
      {classes.map((k) => (
        <ClassBlock key={k.id} klass={k} onChange={load} />
      ))}
    </div>
  );
}

function ClassBlock({ klass, onChange }: { klass: RosterClass; onChange: () => void }) {
  const r = useRT();
  const notReached = klass.children
    .filter((c) => c.notReached)
    .sort((a, b) => (b.daysSinceContact ?? 9999) - (a.daysSinceContact ?? 9999));
  const groups = useMemo(() => {
    const m = new Map<LevelId, RosterChild[]>();
    for (const lv of LEVEL_ORDER) m.set(lv, []);
    for (const c of klass.children) m.get(c.level)?.push(c);
    return m;
  }, [klass]);

  if (klass.children.length === 0)
    return (
      <section>
        <h1 className="t-h1">{klass.name}</h1>
        <p className="t-meta mt-2">{r("cls.empty", "No children in this class yet.")}</p>
      </section>
    );

  return (
    <section className="space-y-10" aria-labelledby={`k-${klass.id}`}>
      <header>
        <h1 id={`k-${klass.id}`} className="t-h1">
          {klass.name}
        </h1>
        <p className="t-meta mt-1.5">
          {r("cls.count", "{n} children", { n: klass.children.length })}
          {klass.demo && <> · {r("cls.demo", "Demo class: every name and number here is made up.")}</>}
        </p>
      </header>

      {/* 1. Not reached */}
      <div>
        <h2 className="t-h2">{r("cls.notReachedTitle", "Not reached in {n}+ days", { n: NOT_REACHED_DAYS })}</h2>
        <p className="t-meta mt-1">
          {r("cls.notReachedHow", "Counts the last time a child studied, their phone synced answers, their family replied by SMS, or you logged a call that reached them.")}
        </p>
        {notReached.length === 0 ? (
          <p className="mt-3 text-sm text-gray-300">{r("cls.allReached", "Everyone has been in touch in the last {n} days.", { n: NOT_REACHED_DAYS })}</p>
        ) : (
          <ul className="mt-3 divide-y divide-[var(--hairline)] rounded-[10px] border border-[var(--hairline)]">
            {notReached.map((c) => (
              <ChildRow key={c.id} child={c} onChange={onChange} />
            ))}
          </ul>
        )}
      </div>

      {/* 2. School closed kit */}
      <ClosureKit klass={klass} groups={groups} onChange={onChange} />

      {/* 3. Whole class by level */}
      <div>
        <h2 className="t-h2">{r("cls.byLevel", "Whole class by level")}</h2>
        <p className="t-meta mt-1">{r("cls.levelHow", "Levels come from each child's answers, not their class or age. The cut-offs are a starting guess; you know your children best.")}</p>
        <div className="mt-3 space-y-5">
          {LEVEL_ORDER.map((lv) => {
            const kids = groups.get(lv) ?? [];
            if (!kids.length) return null;
            return (
              <div key={lv}>
                <h3 className="t-label">{levelName(r, lv)} · {kids.length}</h3>
                <ul className="mt-2 divide-y divide-[var(--hairline)] rounded-[10px] border border-[var(--hairline)]">
                  {kids.map((c) => (
                    <ChildRow key={c.id} child={c} onChange={onChange} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type RT = ReturnType<typeof useRT>;

function levelName(r: RT, lv: LevelId): string {
  if (lv === "start") return r("lvl.start", "Starting out (under 45% right)");
  if (lv === "build") return r("lvl.build", "Building (45-69% right)");
  if (lv === "ready") return r("lvl.ready", "Ready for more (70%+ right)");
  return r("lvl.new", "Not enough answers yet (fewer than 4)");
}

function contactLine(r: RT, c: RosterChild): string {
  if (c.daysSinceContact === null) return r("cls.never", "No contact yet");
  const when = c.daysSinceContact === 0 ? r("cls.today", "today") : c.daysSinceContact === 1 ? r("cls.yesterday", "yesterday") : r("cls.daysAgo", "{n} days ago", { n: c.daysSinceContact });
  const how =
    c.lastContactBy === "studied"
      ? r("cls.bySt", "studied")
      : c.lastContactBy === "synced"
        ? r("cls.bySy", "answers synced")
        : c.lastContactBy === "sms"
          ? r("cls.bySms", "SMS reply")
          : r("cls.byCall", "call reached");
  return `${how}, ${when}`;
}

function ChildRow({ child: c, onChange }: { child: RosterChild; onChange: () => void }) {
  const r = useRT();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function log(outcome: "reached" | "not_reached") {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch("/api/teacher/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ childId: c.id, outcome }),
      });
      if (!res.ok) throw new Error();
      onChange();
    } catch {
      setErr(r("cls.logFailed", "Could not save the call. Check the internet and try again."));
    } finally {
      setBusy(false);
    }
  }
  const pct = c.attempts ? Math.round((c.correct / c.attempts) * 100) : null;
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5">
      <div className="min-w-[180px] flex-1">
        <p className="font-medium text-white">
          {c.name} <span className="t-meta font-normal">· {c.grade}</span>
        </p>
        <p className={`text-sm ${c.notReached ? "text-gold-300" : "text-gray-300"}`}>{contactLine(r, c)}</p>
        <p className="t-meta">
          {pct === null ? r("cls.noAnswers", "No answers yet") : r("cls.right", "{p}% right of {n}", { p: pct, n: c.attempts })}
          {c.lastCall && (
            <>
              {" · "}
              {c.lastCall.outcome === "reached" ? r("cls.lastCallOk", "last call: reached") : r("cls.lastCallNo", "last call: not reached")}
            </>
          )}
          {c.sharesPhoneWith.length > 0 && <> · {r("cls.sharedPhone", "shares a family phone")}</>}
          {!c.phone && <> · {r("cls.noPhone", "no phone number")}</>}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span className="t-meta">{r("cls.logCall", "Log call:")}</span>
        <button type="button" className="btn-secondary min-h-9 px-3 text-sm" disabled={busy} onClick={() => log("reached")}>
          <PhoneCall className="h-4 w-4" aria-hidden />
          {r("cls.reached", "Reached")}
        </button>
        <button type="button" className="btn-secondary min-h-9 px-3 text-sm" disabled={busy} onClick={() => log("not_reached")}>
          <PhoneOff className="h-4 w-4" aria-hidden />
          {r("cls.notReachedBtn", "Not reached")}
        </button>
      </div>
      {err && <p className="w-full text-sm text-gold-300">{err}</p>}
    </li>
  );
}

function ClosureKit({ klass, groups, onChange }: { klass: RosterClass; groups: Map<LevelId, RosterChild[]>; onChange: () => void }) {
  const r = useRT();
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("Hindi");
  const [texts, setTexts] = useState<Partial<Record<KitLevel, string>>>({});
  const [aiDraft, setAiDraft] = useState<Partial<Record<KitLevel, boolean>>>({});
  const [drafting, setDrafting] = useState<KitLevel | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`${LANG_KEY}:${klass.id}`);
      if (saved) setLang(saved);
    } catch {
      /* ignore */
    }
  }, [klass.id]);

  const active = LEVEL_ORDER.filter((lv) => (groups.get(lv) ?? []).length > 0);

  // Language changed: fill each group's message with the built-in text if there is
  // one, else leave it empty for the teacher (or an AI draft) to write.
  useEffect(() => {
    const next: Partial<Record<KitLevel, string>> = {};
    for (const lv of LEVEL_ORDER) next[lv] = defaultSms(lang, lv) ?? "";
    setTexts(next);
    setAiDraft({});
    setSent(null);
    setNote(null);
    try {
      localStorage.setItem(`${LANG_KEY}:${klass.id}`, lang);
    } catch {
      /* ignore */
    }
  }, [lang, klass.id]);

  const builtIn = defaultSms(lang, "start") !== null;
  const useHindiScript = /^(hindi|हिन्दी|हिंदी)/i.test(lang.trim());

  async function draft(lv: KitLevel) {
    setDrafting(lv);
    setNote(null);
    try {
      const res = await fetch("/api/teacher/closure/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: lang, level: lv }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d.text) throw new Error(d?.error || "x");
      setTexts((t) => ({ ...t, [lv]: d.text }));
      setAiDraft((a) => ({ ...a, [lv]: true }));
    } catch {
      setNote(r("kit.aiOffline", "AI is not available right now. Write the message yourself; the English version below shows what it should say."));
    } finally {
      setDrafting(null);
    }
  }

  const problems = active.filter((lv) => {
    const t = (texts[lv] ?? "").trim();
    return !t || t.length > SMS_MAX_CHARS || aiDraft[lv];
  });

  async function send() {
    setSending(true);
    setSent(null);
    const messages: Partial<Record<KitLevel, string>> = {};
    for (const lv of active) messages[lv] = texts[lv];
    try {
      const res = await fetch("/api/teacher/closure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId: klass.id, messages }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d?.error || "x");
      setSent(
        r("kit.sentMsg", "Simulated: {m} messages to {p} family phones were logged, not sent.", { m: d.queued, p: d.phones }) +
          (d.noPhone?.length ? " " + r("kit.noPhoneList", "No phone number for: {names}. Call or visit.", { names: d.noPhone.join(", ") }) : "")
      );
      onChange();
    } catch (e) {
      setSent(r("kit.sendFailed", "Could not log the messages: {e}", { e: (e as Error).message }));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="rounded-[12px] border border-[var(--hairline)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-3">
        <School className="h-5 w-5 text-gray-300" aria-hidden />
        <h2 className="t-h2 flex-1">{r("kit.title", "School closed")}</h2>
        <button type="button" className={open ? "btn-secondary" : "btn-primary"} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? r("kit.close", "Hide the kit") : r("kit.open", "School is closed: open the kit")}
        </button>
      </div>
      <p className="t-meta mt-1">
        {r("kit.what", "For floods, heat or any closure: one short SMS per level group for families, and a phone-call script. Works in any language you choose.")}
      </p>

      {open && (
        <div className="mt-4 space-y-5">
          <p role="note" className="rounded-[8px] border border-gold-300/50 bg-gold-300/10 px-3 py-2 text-sm font-medium text-white">
            {r("kit.simBanner", "Simulated: no SMS gateway connected. Nothing reaches a real phone; messages are logged and shown in the basic-phone simulator.")}
          </p>

          <div>
            <label htmlFor={`lang-${klass.id}`} className="t-label">
              {r("kit.langLabel", "Parents' language")}
            </label>
            <input
              id={`lang-${klass.id}`}
              list={`langs-${klass.id}`}
              value={lang}
              maxLength={40}
              onChange={(e) => setLang(e.target.value)}
              className="field mt-1 w-full max-w-sm"
            />
            <datalist id={`langs-${klass.id}`}>
              {LANG_EXAMPLES.map((l) => (
                <option key={l} value={l} />
              ))}
            </datalist>
            <p className="t-meta mt-1">
              {builtIn
                ? r("kit.langBuiltIn", "Ready-made messages exist for this language. Edit them as you like.")
                : r("kit.langOther", "Write each message in {lang}, or ask for an AI draft. AI may not know {lang} well: read every draft and fix it before sending.", { lang: lang || "…" })}
            </p>
          </div>

          {note && <p className="text-sm text-gold-300">{note}</p>}

          {active.map((lv) => {
            const kids = groups.get(lv) ?? [];
            const text = texts[lv] ?? "";
            const info = smsParts(text);
            const over = text.length > SMS_MAX_CHARS;
            const script = CALL_SCRIPTS[lv];
            const lines = useHindiScript ? script.hi : script.en;
            return (
              <div key={lv} className="rounded-[10px] border border-[var(--hairline)] p-3">
                <h3 className="font-medium text-white">
                  {levelName(r, lv)} · {r("cls.count", "{n} children", { n: kids.length })}
                </h3>
                <p className="t-meta mt-0.5">{kids.map((k) => k.name).join(", ")}</p>

                <label htmlFor={`sms-${klass.id}-${lv}`} className="t-label mt-3 block">
                  {r("kit.smsLabel", "SMS to these families")}
                </label>
                <textarea
                  id={`sms-${klass.id}-${lv}`}
                  rows={3}
                  value={text}
                  onChange={(e) => {
                    setTexts((t) => ({ ...t, [lv]: e.target.value }));
                    setAiDraft((a) => ({ ...a, [lv]: false }));
                  }}
                  className="field mt-1 w-full"
                  aria-describedby={`count-${klass.id}-${lv}`}
                />
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                  <span id={`count-${klass.id}-${lv}`} className={over ? "font-medium text-gold-300" : "t-meta"}>
                    {text.length}/{SMS_MAX_CHARS} · {r("kit.parts", "{n} SMS part(s), {enc}", { n: info.parts, enc: info.encoding })}
                    {over && <> · {r("kit.tooLong", "Too long: shorten it to send")}</>}
                  </span>
                  <span className="flex-1" />
                  {!builtIn && (
                    <button type="button" className="btn-secondary min-h-9 px-3 text-sm" onClick={() => draft(lv)} disabled={drafting !== null || !lang.trim()}>
                      <Sparkles className="h-4 w-4" aria-hidden />
                      {drafting === lv ? r("kit.drafting", "Drafting…") : r("kit.aiDraft", "AI draft in {lang}", { lang })}
                    </button>
                  )}
                </div>
                {aiDraft[lv] && (
                  <div className="mt-2 flex flex-wrap items-center gap-2 rounded-[8px] bg-white/[0.06] px-3 py-2 text-sm">
                    <span className="font-medium text-white">{r("kit.aiTag", "AI draft, not yet checked")}</span>
                    <span className="t-meta">{r("kit.aiCheck", "Read it (or ask someone who speaks the language), then accept or edit.")}</span>
                    <button type="button" className="btn-secondary min-h-8 px-3 text-sm" onClick={() => setAiDraft((a) => ({ ...a, [lv]: false }))}>
                      {r("kit.accept", "I checked it")}
                    </button>
                  </div>
                )}
                {!builtIn && <p className="t-meta mt-2">{r("kit.enRef", "English meaning:")} {KIT_SMS_EN[lv]}</p>}

                <details className="mt-3">
                  <summary className="cursor-pointer text-sm font-medium text-white">{r("kit.callScript", "Call script for this group")}</summary>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-gray-300">
                    {lines.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ol>
                  {!useHindiScript && lang.trim().toLowerCase() !== "english" && (
                    <p className="t-meta mt-1">{r("kit.scriptLang", "Say it in {lang}, in your own words.", { lang })}</p>
                  )}
                </details>
              </div>
            );
          })}

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn-primary" onClick={send} disabled={sending || problems.length > 0}>
              {sending ? r("kit.sending", "Logging…") : r("kit.send", "Send to families (simulated)")}
            </button>
            <Link href="/phone" className="btn-secondary">
              <Smartphone className="h-4 w-4" aria-hidden />
              {r("kit.openPhone", "Open the basic-phone simulator")}
            </Link>
          </div>
          {problems.length > 0 && (
            <p className="t-meta">{r("kit.blocked", "Every group needs a message of 1-160 characters, and every AI draft must be checked, before sending.")}</p>
          )}
          {sent && (
            <p role="status" className="text-sm font-medium text-white">
              {sent}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
