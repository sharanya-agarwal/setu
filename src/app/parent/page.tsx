"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bar, GlassCard, SectionTitle, masteryColor } from "@/components/ui";
import { CheckCircleIcon, SubjectIcon, UsersIcon } from "@/components/icons";
import { ChildPicker, type Child } from "@/components/parent-shared";
import { ParentTips } from "@/components/parent-tips";
import { ChildSubjectDetail } from "@/components/child-subject-detail";
import { ConsentCodeEntry, ConsentResume, ParentPrivacyPanel } from "@/components/consent/parent-privacy-panel";

export default function ParentOverviewPage() {
  const [children, setChildren] = useState<Child[] | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [linking, setLinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [pending, setPending] = useState(0);

  async function loadChildren(keepSelection = false) {
    const data = await fetch("/api/parent/children").then((r) => r.json());
    if (data.error) {
      setChildren([]);
      return;
    }
    setPending(Array.isArray(data.pending) ? data.pending.length : 0);
    const list: Child[] = data.children ?? [];
    setChildren(list);
    setSelectedId((prev) => (keepSelection && prev && list.some((c) => c.id === prev) ? prev : list[0]?.id ?? null));
  }

  useEffect(() => {
    loadChildren().catch(() => setChildren([]));
  }, []);

  async function linkChild(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    setLinking(true);
    setError(null);
    setInfo(null);
    try {
      const res = await fetch("/api/parent/children", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(data.error ?? "Could not link that account.");
        return;
      }
      setEmail("");
      // The child accepts from their own account first; nothing is linked yet.
      if (data.message) setInfo(data.message);
      await loadChildren(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLinking(false);
    }
  }

  const selected = children?.find((c) => c.id === selectedId) ?? null;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <ConsentResume />
      {/* Reading tips and who-sees-what come first: they help any family today. */}
      <ParentTips />
      <div>
        <h1 className="t-h1">Your family&apos;s learning</h1>
        <p className="t-body mt-2.5 max-w-2xl">
          A calm, honest picture of how each of your children is progressing on Setu.
        </p>
      </div>

      {children === null ? (
        <div className="space-y-4">
          <div className="h-24 animate-pulse rounded-2xl bg-white/5" />
          <div className="h-64 animate-pulse rounded-2xl bg-white/5" />
        </div>
      ) : children.length === 0 ? (
        <div className="mx-auto max-w-lg pt-4">
          <GlassCard className="space-y-5 p-8">
            <div className="text-center">
              <UsersIcon className="mx-auto h-8 w-8 text-royal-300" />
              <h2 className="t-h2 mt-3">Link your child&apos;s account</h2>
              <p className="mx-auto mt-1 max-w-sm text-sm text-gray-400">
                Ask your child to sign up for their own Setu account, then enter their <b className="text-gray-200">Setu ID</b>{" "}
                (shown on their dashboard) or account email below. They accept your request from their own dashboard, and
                then you&apos;ll see their progress here.
              </p>
            </div>
            <form onSubmit={linkChild} className="space-y-3">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Setu ID or child@example.com"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-royal-400/50 focus:outline-none"
              />
              {error && <p className="text-xs text-coral-300">{error}</p>}
              {info && <p role="status" className="text-xs text-gray-300">{info}</p>}
              {!info && pending > 0 && (
                <p className="text-xs text-gray-400">
                  {pending === 1 ? "1 request is" : `${pending} requests are`} waiting for your child to accept.
                </p>
              )}
              <button type="submit" className="btn-primary w-full" disabled={linking || !email.trim()}>
                {linking ? "Sending…" : "Send request"}
              </button>
            </form>
          </GlassCard>
          <ConsentCodeEntry className="mt-4" />
        </div>
      ) : (
        <div className="space-y-8">
          <ChildPicker children={children} selectedId={selectedId} onSelect={setSelectedId} />

          {selected && <ChildOverview child={selected} />}

          {/* Parental consent: the record, the switches, download, withdraw, delete. */}
          {selected && <ParentPrivacyPanel key={selected.id} childId={selected.id} onDeleted={() => loadChildren()} />}

          <AddChildInline onLinked={() => loadChildren(true)} />
          <ConsentCodeEntry />
        </div>
      )}
    </div>
  );
}

function ChildOverview({ child }: { child: Child }) {
  // Which subject the parent has opened, if any. Keyed by child+subject so two
  // children on the page can't fight over one piece of state.
  const [openSubject, setOpenSubject] = useState<string | null>(null);
  const stats = [
    {
      Icon: CheckCircleIcon,
      value: `${child.lessonsCompleted}`,
      label: child.lessonsCompleted === 1 ? "lesson completed" : "lessons completed",
    },
  ];

  return (
    <motion.div key={child.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      {/* Stat row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <GlassCard key={s.label} className="flex items-center gap-3 p-4">
            <s.Icon className="h-6 w-6 shrink-0 text-royal-300" />
            <div className="min-w-0">
              <div className="text-lg font-bold text-white">{s.value}</div>
              <div className="truncate text-xs text-gray-400">{s.label}</div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Progress by subject */}
      <GlassCard className="space-y-4 p-5">
        <SectionTitle>Progress by subject</SectionTitle>
        <div className="space-y-4">
          {child.subjects.map((s) => (
            <div key={s.subjectId}>
            <button
              onClick={() => setOpenSubject((o) => (o === `${child.id}:${s.subjectId}` ? null : `${child.id}:${s.subjectId}`))}
              className="flex w-full items-center gap-4 rounded-lg px-1 py-1 text-left transition hover:bg-white/5"
            >
              <span className="shrink-0" style={{ color: s.accent }}>
                <SubjectIcon id={s.subjectId} className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium text-white">{s.name}</span>
                  {/* The bar tracks COVERAGE. It used to show accuracy, so a child who
                      finished one lesson of 103 and answered well showed "100%". */}
                  <span className="chip shrink-0 text-gray-300">{s.completionPct}% done</span>
                </div>
                <Bar value={s.completionPct / 100} color={s.accent} />
                <div className="mt-1 text-[11px] text-gray-500">
                  {s.answered === 0 ? (
                    "No questions answered yet"
                  ) : (
                    <>
                      <span style={{ color: masteryColor(s.masteryPct) }}>{s.masteryPct}% of answers correct</span>
                      <span className="text-gray-600"> · from {s.answered} question{s.answered === 1 ? "" : "s"}</span>
                      {s.answered < 10 && <span className="text-gray-600"> (too few to judge yet)</span>}
                    </>
                  )}
                </div>
              </div>
              <div className="w-24 shrink-0 text-right text-xs text-gray-500">
                {s.lessonsCompleted}/{s.lessonsTotal} lessons
                <div className="text-[10px] text-gray-600">
                  {openSubject === `${child.id}:${s.subjectId}` ? "hide" : "see details"}
                </div>
              </div>
            </button>
            {openSubject === `${child.id}:${s.subjectId}` && (
              <div className="mt-2">
                <ChildSubjectDetail
                  studentId={child.id}
                  subjectId={s.subjectId}
                  onClose={() => setOpenSubject(null)}
                />
              </div>
            )}
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid gap-4">
        {/* Recent mistakes */}
        <GlassCard className="space-y-3 p-5">
          <SectionTitle>Recent mistakes</SectionTitle>
          {child.recentMistakes.length === 0 ? (
            <p className="text-sm text-gray-500">No recent mistakes logged.</p>
          ) : (
            <div className="space-y-2.5">
              {child.recentMistakes.map((m, i) => (
                <div key={`${m.at}-${i}`} className="text-sm">
                  <div className="font-medium text-gray-300">{m.skill}</div>
                  <div className="truncate text-xs text-gray-500">{m.prompt}</div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

    </motion.div>
  );
}

function AddChildInline({ onLinked }: { onLinked: () => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/parent/children", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(data.error ?? "Could not link that account.");
        return;
      }
      setEmail("");
      // Stays open to say the request went; the child accepts from their own account.
      setInfo(data.message ?? "Request sent.");
      await onLinked();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="btn-ghost text-sm">
        + Add another child
      </button>
    );
  }

  return (
    <GlassCard className="space-y-3 p-5">
      <div className="text-sm font-medium text-white">Link another child</div>
      <p className="text-xs text-gray-400">They accept your request from their own dashboard before you can see anything.</p>
      <form onSubmit={submit} className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Setu ID or child@example.com"
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-royal-400/50 focus:outline-none"
        />
        <button type="submit" className="btn-primary !px-4 !py-2 text-sm" disabled={busy || !email.trim()}>
          {busy ? "Sending…" : "Send request"}
        </button>
        <button type="button" onClick={() => { setOpen(false); setError(null); }} className="btn-ghost !px-4 !py-2 text-sm">
          Cancel
        </button>
      </form>
      {error && <p className="text-xs text-coral-300">{error}</p>}
      {info && <p role="status" className="text-xs text-gray-300">{info}</p>}
    </GlassCard>
  );
}
