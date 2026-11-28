"use client";

import { useMemo, useState, type ReactElement } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useSetu } from "@/lib/store";
import {
  BookIcon,
  BrainIcon,
  CalendarIcon,
  ChatIcon,
  CheckIcon,
  ClockIcon,
  CompassIcon,
  HandIcon,
  HeartIcon,
  PencilIcon,
  RefreshIcon,
  RocketIcon,
  SlidersIcon,
  SproutIcon,
  StarIcon,
  TargetIcon,
  type IconProps,
} from "@/components/icons";

type IconComponent = (p: IconProps) => ReactElement;

const GOALS: { Icon: IconComponent; label: string }[] = [
  { Icon: TargetIcon, label: "Top grades (7s)" },
  { Icon: BrainIcon, label: "Understand deeply" },
  { Icon: SproutIcon, label: "Build confidence" },
  { Icon: CalendarIcon, label: "Stay consistent" },
  { Icon: ClockIcon, label: "Beat procrastination" },
  { Icon: HeartIcon, label: "Love learning" },
];

const PITCH: { Icon: IconComponent; title: string; body: string }[] = [
  { Icon: ChatIcon, title: "A tutor that guides", body: "Ask anything — Setu nudges you toward the answer instead of just giving it away." },
  { Icon: SlidersIcon, title: "Practice that adapts", body: "Questions, hints and feedback tuned to exactly where you are right now." },
  { Icon: RefreshIcon, title: "Revision that remembers", body: "Whatever you slip on comes back at just the right moment, until it sticks." },
];

const LOOP: { Icon: IconComponent; title: string; body: string }[] = [
  { Icon: BookIcon, title: "Learn", body: "Clear, focused lessons" },
  { Icon: PencilIcon, title: "Practise", body: "Adaptive questions + hints" },
  { Icon: RefreshIcon, title: "Revise", body: "Spaced review that sticks" },
];

const STEPS = 4;

/** Deterministic pseudo-random helper so particles don't jump between renders. */
function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function AmbientBackdrop() {
  const particles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: seeded(i, 1) * 100,
        top: seeded(i, 2) * 100,
        size: 2 + seeded(i, 3) * 3,
        duration: 6 + seeded(i, 4) * 8,
        delay: seeded(i, 5) * 4,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Soft drifting blobs */}
      <motion.div
        className="absolute -top-32 left-[12%] h-96 w-96 rounded-full opacity-40"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.35), transparent 65%)", filter: "blur(40px)" }}
        animate={{ x: [0, 40, -20, 0], y: [0, 24, -12, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[8%] top-[30%] h-[28rem] w-[28rem] rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.32), transparent 65%)", filter: "blur(48px)" }}
        animate={{ x: [0, -36, 18, 0], y: [0, -28, 14, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-8rem] left-[35%] h-80 w-80 rounded-full opacity-25"
        style={{ background: "radial-gradient(circle, rgba(52,211,153,0.22), transparent 65%)", filter: "blur(44px)" }}
        animate={{ x: [0, 28, -24, 0], y: [0, -18, 10, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Tiny floating particles */}
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/25"
          style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -22, 0], opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -48 : 48 }),
};

export default function OnboardingPage() {
  const router = useRouter();
  const { update } = useSetu();

  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);
  const [goals, setGoals] = useState<string[]>([]);

  const trimmedName = name.trim();

  function go(next: number) {
    setDir(next > step ? 1 : -1);
    setStep(next);
  }

  function submitName() {
    if (!trimmedName) {
      setNameError(true);
      return;
    }
    go(2);
  }

  function toggleGoal(label: string) {
    setGoals((g) => (g.includes(label) ? g.filter((x) => x !== label) : [...g, label]));
  }

  function finish() {
    update((s) => ({ ...s, name: trimmedName, goals, onboarded: true }));
    router.push("/");
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12">
      <AmbientBackdrop />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
        <AnimatePresence mode="wait" custom={dir}>
          {/* ---------- Step 1: Welcome ---------- */}
          {step === 0 && (
            <motion.div
              key="welcome"
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="flex w-full flex-col items-center text-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-royal-300"
              >
                <CompassIcon className="h-16 w-16" />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="text-gradient mt-4 text-6xl font-extrabold tracking-tight md:text-7xl"
              >
                Setu
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="mt-4 max-w-md text-lg text-gray-300"
              >
                Master every subject. Understand every concept. Achieve your best.
              </motion.p>

              <div className="mt-10 grid w-full gap-3 sm:grid-cols-3">
                {PITCH.map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.09 }}
                    className="glass p-5 text-left"
                  >
                    <p.Icon className="h-6 w-6 text-royal-300" />
                    <div className="mt-2 text-sm font-semibold text-white">{p.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-gray-400">{p.body}</p>
                  </motion.div>
                ))}
              </div>

              <motion.button
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.62 }}
                onClick={() => go(1)}
                className="btn-primary mt-10 px-8 py-3.5 text-base"
              >
                Begin your journey →
              </motion.button>
            </motion.div>
          )}

          {/* ---------- Step 2: Name ---------- */}
          {step === 1 && (
            <motion.div
              key="name"
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="flex w-full max-w-md flex-col items-center text-center"
            >
              <HandIcon className="h-10 w-10 text-royal-300" />
              <h2 className="t-h1 mt-4">
                What should Setu call you?
              </h2>
              <p className="mt-2 text-sm text-gray-400">Just your first name is perfect.</p>

              <div className="glass mt-8 w-full p-6">
                <input
                  autoFocus
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) setNameError(false);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && submitName()}
                  placeholder="Your name…"
                  className={`w-full rounded-xl border bg-white/5 px-4 py-3.5 text-center text-lg text-white placeholder:text-gray-500 focus:outline-none ${
                    nameError ? "border-coral-400 shake-wrong" : "border-white/10 focus:border-royal-400"
                  }`}
                />
                <AnimatePresence>
                  {nameError && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-2 text-xs text-coral-300"
                    >
                      Setu needs something to call you — even a nickname works.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <button onClick={() => go(0)} className="btn-ghost">
                  ← Back
                </button>
                <button onClick={submitName} disabled={!trimmedName} className="btn-primary px-8">
                  Continue →
                </button>
              </div>
            </motion.div>
          )}

          {/* ---------- Step 3: Goals ---------- */}
          {step === 2 && (
            <motion.div
              key="goals"
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="flex w-full flex-col items-center text-center"
            >
              <StarIcon className="h-10 w-10 text-gold-300" />
              <h2 className="t-h1 mt-4">
                What are you aiming for{trimmedName ? `, ${trimmedName}` : ""}?
              </h2>
              <p className="mt-2 text-sm text-gray-400">Pick as many as you like — Setu keeps them in mind.</p>

              <div className="mt-8 grid w-full gap-3 sm:grid-cols-2">
                {GOALS.map((g, i) => {
                  const selected = goals.includes(g.label);
                  return (
                    <motion.button
                      key={g.label}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      onClick={() => toggleGoal(g.label)}
                      className={`flex items-center gap-3 rounded-2xl border px-5 py-4 text-left text-sm font-medium transition ${
                        selected
                          ? "border-royal-400 bg-royal-500/20 text-white shadow-[0_0_24px_rgba(139,92,246,0.25)]"
                          : "border-white/10 bg-white/5 text-gray-300 hover:border-white/25 hover:bg-white/10"
                      }`}
                    >
                      <g.Icon className="h-5 w-5 shrink-0 text-royal-300" />
                      <span className="flex-1">{g.label}</span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                          selected ? "border-royal-400 bg-royal-500 on-accent" : "border-white/20 text-transparent"
                        }`}
                      >
                        <CheckIcon className="h-3 w-3" />
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <p className="mt-4 h-4 text-xs text-gray-500">
                {goals.length === 0 ? "Choose at least one to continue" : `${goals.length} selected`}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <button onClick={() => go(1)} className="btn-ghost">
                  ← Back
                </button>
                <button onClick={() => go(3)} disabled={goals.length === 0} className="btn-primary px-8">
                  Continue →
                </button>
              </div>
            </motion.div>
          )}

          {/* ---------- Step 4: Ready ---------- */}
          {step === 3 && (
            <motion.div
              key="ready"
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="flex w-full flex-col items-center text-center"
            >
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="text-royal-300"
              >
                <RocketIcon className="h-12 w-12" />
              </motion.div>
              <h2 className="t-h1 mt-4">
                You&apos;re set, <span className="text-gradient">{trimmedName || "explorer"}</span>!
              </h2>
              <p className="mt-3 max-w-md text-sm text-gray-400">
                Setu works in one simple loop. The more you use it, the smarter it gets about
                exactly what you need next.
              </p>

              <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                {LOOP.map((l, i) => (
                  <div key={l.title} className="flex flex-1 items-center gap-3 sm:flex-col sm:gap-0">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 + i * 0.12 }}
                      className="glass flex w-full flex-1 flex-col items-center gap-1.5 p-5"
                    >
                      <l.Icon className="h-7 w-7 text-royal-300" />
                      <div className="text-sm font-semibold text-white">{l.title}</div>
                      <div className="text-xs text-gray-400">{l.body}</div>
                    </motion.div>
                    {i < LOOP.length - 1 && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35 + i * 0.12 }}
                        className="hidden shrink-0 px-1 text-lg text-royal-300 sm:block"
                      >
                        →
                      </motion.span>
                    )}
                  </div>
                ))}
              </div>

              {goals.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 flex flex-wrap items-center justify-center gap-2"
                >
                  {goals.map((g) => (
                    <span key={g} className="chip text-royal-300">
                      {g}
                    </span>
                  ))}
                </motion.div>
              )}

              <div className="mt-8 flex items-center gap-3">
                <button onClick={() => go(2)} className="btn-ghost">
                  ← Back
                </button>
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                  onClick={finish}
                  className="btn-primary px-10 py-3.5 text-base"
                >
                  Enter Setu
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress dots */}
        <div className="mt-12 flex items-center gap-2">
          {Array.from({ length: STEPS }, (_, i) => (
            <motion.span
              key={i}
              animate={{
                width: i === step ? 28 : 8,
                backgroundColor: i === step ? "#8b5cf6" : i < step ? "#a78bfa" : "rgba(255,255,255,0.15)",
              }}
              transition={{ duration: 0.25 }}
              className="h-2 rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
