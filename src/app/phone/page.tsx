"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Delete, Send } from "lucide-react";
import { useSetu } from "@/lib/store";
import { useRT } from "@/lib/reach-i18n";
import { EmptyState } from "@/components/ui";

/**
 * SIMULATED basic phone. No SMS gateway is connected: this screen stands in for a
 * family's keypad phone. Its inbox shows the messages the closure kit logged for that
 * number; "Send" posts the reply to /api/sms in the form-encoded shape a real gateway
 * would use (From, Body), and the parser and recording behind it are the real ones.
 */

interface PhoneRow {
  phone: string;
  children: string[];
}
interface Msg {
  id: string;
  dir: "out" | "in";
  text: string;
  at: number;
  reply: string | null;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "0", "B", "C", "D", " "];
const UNKNOWN = "+91 00000 99999";

export default function PhoneSimulatorPage() {
  const { user, ready } = useSetu();
  const r = useRT();
  const [phones, setPhones] = useState<PhoneRow[] | null>(null);
  const [phone, setPhone] = useState<string>("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [lastReply, setLastReply] = useState<{ reply: string; recorded: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!ready || user?.role !== "educator") return;
    fetch("/api/sms", { cache: "no-store" })
      .then((res) => res.json())
      .then((d) => {
        const list: PhoneRow[] = d.phones ?? [];
        setPhones(list);
        const shared = list.find((p) => p.children.length > 1);
        setPhone((shared ?? list[0])?.phone ?? UNKNOWN);
      })
      .catch(() => setError(r("ph.offline", "No connection to Setu.")));
  }, [ready, user, r]);

  const loadInbox = useCallback(
    (p: string) => {
      if (!p || p === UNKNOWN) return setMessages([]);
      fetch(`/api/sms?phone=${encodeURIComponent(p)}`, { cache: "no-store" })
        .then((res) => res.json())
        .then((d) => setMessages(d.messages ?? []))
        .catch(() => setMessages([]));
    },
    []
  );

  useEffect(() => {
    setLastReply(null);
    loadInbox(phone);
  }, [phone, loadInbox]);

  async function send() {
    if (!draft.trim()) return;
    setBusy(true);
    try {
      const res = await fetch("/api/sms", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ From: phone, Body: draft }).toString(),
      });
      const d = await res.json().catch(() => ({}));
      setLastReply({ reply: d.reply ?? d.error ?? "?", recorded: !!d.recorded });
      setDraft("");
      loadInbox(phone);
    } catch {
      setLastReply({ reply: r("ph.noNet", "No network: the SMS could not be posted."), recorded: false });
    } finally {
      setBusy(false);
    }
  }

  if (ready && user?.role !== "educator")
    return <EmptyState title={r("ph.onlyTitle", "For teachers")} body={r("ph.onlyBody", "The basic-phone simulator is for demonstrating the SMS kit from a teacher account.")} />;
  if (error) return <EmptyState title={r("ph.errorTitle", "Couldn't load")} body={error} />;
  if (!phones) return <p className="t-meta">{r("cls.loading", "Loading…")}</p>;

  const who = phones.find((p) => p.phone === phone);

  return (
    <div className="max-w-[960px]">
      <h1 className="t-h1">{r("ph.title", "Basic-phone simulator")}</h1>
      <p role="note" className="mt-3 rounded-[8px] border border-gold-300/50 bg-gold-300/10 px-3 py-2 text-sm font-medium text-white">
        {r("ph.simBanner", "Simulated: no SMS gateway connected. This screen plays a family's keypad phone. Replies go to /api/sms the way a gateway would post them, and are really parsed and recorded.")}
      </p>

      <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-start">
        <div className="space-y-3 md:w-72">
          <label htmlFor="ph-number" className="t-label">
            {r("ph.which", "Which family phone")}
          </label>
          <select id="ph-number" className="field w-full" value={phone} onChange={(e) => setPhone(e.target.value)}>
            {phones.map((p) => (
              <option key={p.phone} value={p.phone}>
                {p.phone} · {p.children.join(", ")}
              </option>
            ))}
            <option value={UNKNOWN}>{UNKNOWN} · {r("ph.unknown", "not in any class (edge case)")}</option>
          </select>
          <p className="t-meta">
            {who && who.children.length > 1
              ? r("ph.sharedHint", "This phone is shared by {n} children, so a reply needs the name too, e.g. 1 B {name}.", { n: who.children.length, name: who.children[0].split(" ")[0] })
              : r("ph.hint", "Reply with the question number and the letter, e.g. 1 B. Try something malformed too.")}
          </p>
          <div className="flex flex-wrap gap-2">
            {["1 B", "1b", "2 B", "१ B", "hello", "9 B"].map((ex) => (
              <button key={ex} type="button" className="btn-secondary min-h-8 px-2.5 text-sm" onClick={() => setDraft(ex + (who && who.children.length > 1 && /^\S+ ?[A-D]$/i.test(ex) ? ` ${who.children[0].split(" ")[0]}` : ""))}>
                {ex}
              </button>
            ))}
          </div>
          <Link href="/teacher/class" className="btn-secondary w-full">
            {r("ph.back", "Back to my class")}
          </Link>
        </div>

        {/* The phone */}
        <div className="mx-auto w-[260px] shrink-0 rounded-[36px] border-2 border-[var(--hairline)] bg-white/[0.04] p-4 shadow-sm" aria-label={r("ph.device", "Simulated keypad phone")}>
          <div className="rounded-[10px] border border-[var(--hairline)] bg-[#dfe6d3] p-2 font-mono text-[12px] leading-snug text-[#1d2a12]" style={{ minHeight: 230 }}>
            <p className="flex justify-between border-b border-[#1d2a12]/30 pb-1 text-[11px]">
              <span>{phone}</span>
              <span>SIM</span>
            </p>
            <div className="mt-1 max-h-[200px] space-y-1.5 overflow-y-auto" aria-live="polite">
              {messages.length === 0 && !lastReply && <p className="opacity-70">{r("ph.empty", "Inbox empty. Send the closure kit from the class page first.")}</p>}
              {messages.map((m) => (
                <div key={m.id}>
                  <p className={m.dir === "in" ? "text-right" : ""}>
                    <span className="opacity-60">{m.dir === "out" ? "Setu> " : "> "}</span>
                    {m.text}
                  </p>
                  {m.dir === "in" && m.reply && (
                    <p>
                      <span className="opacity-60">Setu&gt; </span>
                      {m.reply}
                    </p>
                  )}
                </div>
              ))}
              {lastReply && !lastReply.recorded && (
                <p>
                  <span className="opacity-60">Setu&gt; </span>
                  {lastReply.reply}
                </p>
              )}
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 rounded-[8px] border border-[var(--hairline)] bg-[#ffffff] px-2 py-1.5 font-mono text-sm text-[#111111]">
            <input
              aria-label={r("ph.typeLabel", "Message text")}
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, 160))}
              onKeyDown={(e) => e.key === "Enter" && void send()}
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
            <button type="button" aria-label={r("ph.del", "Delete")} onClick={() => setDraft((d) => d.slice(0, -1))} className="p-1">
              <Delete className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {KEYS.map((k) => (
              <button
                key={k === " " ? "space" : k}
                type="button"
                onClick={() => setDraft((d) => (d + k).slice(0, 160))}
                className="h-9 rounded-[10px] border border-[var(--hairline)] bg-white/[0.08] text-sm font-medium text-white"
              >
                {k === " " ? r("ph.space", "space") : k}
              </button>
            ))}
          </div>
          <button type="button" className="btn-primary mt-2 w-full" onClick={send} disabled={busy || !draft.trim()}>
            <Send className="h-4 w-4" aria-hidden />
            {busy ? "…" : r("ph.send", "Send SMS (simulated)")}
          </button>
          {lastReply && (
            <p className="t-meta mt-2 text-center" role="status">
              {lastReply.recorded ? r("ph.recorded", "Recorded for the child.") : r("ph.notRecorded", "Nothing recorded.")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
