"use client";

import { createContext, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { renderInline, renderRich } from "@/lib/rich";
import { useT } from "@/lib/i18n";
import { BoltIcon, CheckIcon, EyeIcon, LightbulbIcon } from "@/components/icons";
import { gapCorrect } from "./text";
import type { CheckOutcome } from "./storage";
import type { CheckStep, GapStep, McqStep, OrderStep, PredictStep, RevealStep, StepStep, TrueFalseStep } from "./types";

/*
 * Checks are learning moments, not tests.
 *
 * Every check follows the same rhythm: answer -> right: a short positive line and
 * the explanation; wrong: the option's own feedback (or a gentle nudge) and another
 * go; wrong again: the answer is shown with the explanation and the student carries
 * on. Nothing here is recorded as a mistake or touches mastery — see types.ts.
 *
 * Accessibility: feedback is spoken through ONE live region the player keeps
 * mounted (AnnounceContext) — a live region inserted together with its text is
 * often not announced. When a check settles, focus moves to the outcome panel, so
 * a keyboard or screen-reader user is never dropped onto <body> when the button
 * they pressed becomes disabled or disappears. A wrong option stays focusable
 * (aria-disabled, not disabled) so a second try starts from where they were.
 *
 * Hindi: check prompts and options stay English for now. Read cards show Hindi
 * where a matching chunk exists (text.ts), but checks have no Hindi pack yet; when
 * they do, they should follow localize.ts's rule — translate the display, never the
 * value that is compared.
 */

export interface Resolved {
  outcome: CheckOutcome;
  /** XP paid out for this check this time (0 if already paid before, or not right). */
  xp: number;
}

export interface CheckProps<S extends CheckStep> {
  step: S;
  /** Stable index of the step — used to vary the praise line. */
  index: number;
  resolved: Resolved | null;
  /** firstTry is true when the student got it right with no wrong attempt. */
  onResolve: (outcome: CheckOutcome, firstTry: boolean) => void;
  /**
   * Choice checks: the on-screen order of the options (indices into the authored
   * `options`). Chosen once by the player so the read-aloud follows the screen.
   */
  order?: number[];
}

/** Speak a message through the player's always-mounted live region. */
export const AnnounceContext = createContext<(msg: string) => void>(() => {});
/** True when this check was unanswered when its card opened (so settling it now is news). */
const FreshContext = createContext(false);

const PRAISE: [string, string][] = [
  ["player.right1", "Nice one."],
  ["player.right2", "Spot on."],
  ["player.right3", "That's it."],
  ["player.right4", "Yes, exactly."],
];

export function shuffleIdx(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ------------------------------------------------------------ shared pieces */

export function Nudge({ text }: { text: string }) {
  const announce = useContext(AnnounceContext);
  useEffect(() => {
    announce(text);
  }, [text, announce]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-4 flex gap-2 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-3 text-base text-gold-300"
    >
      <LightbulbIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <div>{text}</div>
    </motion.div>
  );
}

/** The panel shown once a check is settled: praise or the answer, then the explanation. */
export function Outcome({
  index,
  resolved,
  answer,
  explain,
  revealedLabel,
  children,
}: {
  index: number;
  resolved: Resolved;
  /** Shown when the answer was revealed (not when the student got it). */
  answer?: ReactNode;
  explain: string;
  /** The line shown when the student did not get it (default: "Here's the answer…"). */
  revealedLabel?: string;
  children?: ReactNode;
}) {
  const t = useT();
  const announce = useContext(AnnounceContext);
  const fresh = useContext(FreshContext);
  const ref = useRef<HTMLDivElement>(null);
  const right = resolved.outcome === "right";
  const seen = resolved.outcome === "seen";
  const [k, fallback] = PRAISE[index % PRAISE.length];

  // Settled just now (not revisited): take focus and say what happened.
  useEffect(() => {
    const el = ref.current;
    if (!fresh || !el) return;
    el.focus({ preventScroll: true });
    announce((el.innerText || el.textContent || "").replace(/\s+/g, " ").trim());
    // Mount only: the outcome of a check never changes once it is shown.
  }, []);

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      data-outcome
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-4 space-y-3 rounded-xl focus:outline-none"
    >
      {!seen && (
        <div
          className={`flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3 text-base font-semibold ${
            right ? "border-mint-400/40 bg-mint-400/10 text-mint-300" : "border-royal-400/30 bg-royal-500/10 text-royal-200"
          }`}
        >
          {right ? (
            <motion.span
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 520, damping: 26 }}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-mint-400/20"
              aria-hidden
            >
              <CheckIcon className="h-4 w-4" />
            </motion.span>
          ) : null}
          <span>{right ? t(k, fallback) : revealedLabel ?? t("player.answerIs", "Here's the answer — read why, then carry on.")}</span>
          {right && resolved.xp > 0 && (
            <span className="ml-auto inline-flex items-center gap-1 rounded-[6px] border border-gold-400/30 bg-gold-400/10 px-2 py-0.5 text-xs font-medium text-gold-300">
              +{resolved.xp} XP
              <BoltIcon className="h-3.5 w-3.5 shrink-0" />
            </span>
          )}
        </div>
      )}
      {!right && answer ? (
        <div className="rounded-xl border border-mint-400/30 bg-mint-400/10 px-4 py-3 text-base text-white">{answer}</div>
      ) : null}
      {children}
      <div className="rounded-xl bg-white/5 px-4 py-3 text-base leading-relaxed text-gray-300">{renderRich(explain)}</div>
    </motion.div>
  );
}

function optionClass(state: "idle" | "tried" | "answer" | "wrongPick"): string {
  const base =
    "flex min-h-11 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-base transition disabled:cursor-default aria-disabled:cursor-default";
  switch (state) {
    case "answer":
      return `${base} border-mint-400 bg-mint-400/15 text-white`;
    case "wrongPick":
      return `${base} border-coral-400/60 bg-coral-400/10 text-gray-300`;
    case "tried":
      return `${base} border-white/10 bg-white/[0.03] text-gray-500 line-through decoration-gray-500/60`;
    default:
      return `${base} border-white/10 bg-white/5 text-gray-200 hover:border-royal-400/60 hover:bg-white/10`;
  }
}

/** The check's question, as the card's heading: the player focuses it when the card opens. */
function Prompt({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} tabIndex={-1} data-card-focus className="mb-4 text-lg font-medium leading-relaxed text-white focus:outline-none">
      {renderInline(children)}
    </h2>
  );
}

/** Screen-reader-only state for an option whose state is otherwise shown by colour and strike-through. */
function OptionState({ state }: { state: "idle" | "tried" | "answer" | "wrongPick" }) {
  const t = useT();
  if (state === "answer") return <span className="sr-only">{` (${t("player.srCorrect", "correct answer")})`}</span>;
  if (state === "tried" || state === "wrongPick") return <span className="sr-only">{` (${t("player.srNotThis", "not this one")})`}</span>;
  return null;
}

/* ------------------------------------------------------------ choice checks */

/**
 * Tap-the-answer options, shared by mcq, step and predict.
 * `oneShot` (predict): the first pick settles it — a prediction you can retry
 * until it is right is not a prediction.
 */
export function ChoiceList({
  options,
  answer,
  order,
  resolved,
  oneShot,
  feedbackFor,
  onResolve,
  labelledBy,
}: {
  options: string[];
  answer: number;
  order?: number[];
  resolved: Resolved | null;
  oneShot?: boolean;
  feedbackFor?: (i: number) => string | null | undefined;
  onResolve: (outcome: CheckOutcome, firstTry: boolean) => void;
  labelledBy: string;
}) {
  const t = useT();
  // `order` comes from the player (so speech matches the screen); `answer` is an index into the authored order.
  const fallbackOrder = useMemo(() => shuffleIdx(options.length), [options]);
  const display = order && order.length === options.length ? order : fallbackOrder;
  const [tried, setTried] = useState<number[]>([]);
  const [nudge, setNudge] = useState<string | null>(null);

  function pick(i: number) {
    if (resolved || tried.includes(i)) return;
    if (i === answer) {
      onResolve("right", tried.length === 0);
      return;
    }
    const next = [...tried, i];
    setTried(next);
    if (oneShot || next.length >= 2) {
      onResolve("revealed", false);
      return;
    }
    setNudge(feedbackFor?.(i) || t("player.tryAgain", "Not quite — have another look and try again."));
  }

  return (
    <>
      <div className="grid gap-2.5" role="group" aria-labelledby={labelledBy}>
        {display.map((i) => {
          const state = resolved
            ? i === answer
              ? "answer"
              : tried.includes(i)
                ? "wrongPick"
                : "idle"
            : tried.includes(i)
              ? "tried"
              : "idle";
          return (
            <button
              key={i}
              type="button"
              disabled={!!resolved}
              aria-disabled={(!resolved && tried.includes(i)) || undefined}
              onClick={() => pick(i)}
              className={optionClass(state)}
            >
              <span className="min-w-0 flex-1">
                {renderInline(options[i])}
                <OptionState state={state} />
              </span>
              {state === "answer" && <CheckIcon className="h-4 w-4 shrink-0 text-mint-300" />}
            </button>
          );
        })}
      </div>
      {!resolved && nudge && <Nudge text={nudge} />}
    </>
  );
}

export function McqCheck({ step, index, resolved, onResolve, order }: CheckProps<McqStep>) {
  const pid = useId();
  return (
    <div>
      <Prompt id={pid}>{step.prompt}</Prompt>
      <ChoiceList
        options={step.options}
        answer={step.answer}
        order={order}
        resolved={resolved}
        feedbackFor={(i) => step.perOptionFeedback?.[i]}
        onResolve={onResolve}
        labelledBy={pid}
      />
      {resolved && (
        <Outcome index={index} resolved={resolved} answer={renderInline(step.options[step.answer])} explain={step.explain} />
      )}
    </div>
  );
}

export function StepCheck({ step, index, resolved, onResolve, order }: CheckProps<StepStep>) {
  const t = useT();
  const pid = useId();
  return (
    <div>
      <Prompt id={pid}>{step.prompt}</Prompt>
      <ChoiceList
        options={step.options}
        answer={step.answer}
        order={order}
        resolved={resolved}
        feedbackFor={(i) => step.perOptionFeedback?.[i]}
        onResolve={onResolve}
        labelledBy={pid}
      />
      {resolved && (
        <Outcome index={index} resolved={resolved} answer={renderInline(step.options[step.answer])} explain={step.explain}>
          <div className="rounded-xl border border-royal-400/30 bg-royal-500/10 px-4 py-3">
            <div className="t-eyebrow mb-1 text-royal-300">{t("player.theStep", "The step")}</div>
            <div className="text-base leading-relaxed text-white">{renderRich(step.reveal)}</div>
          </div>
        </Outcome>
      )}
    </div>
  );
}

export function PredictCheck({ step, index, resolved, onResolve, order }: CheckProps<PredictStep>) {
  const t = useT();
  const pid = useId();
  return (
    <div>
      <Prompt id={pid}>{step.prompt}</Prompt>
      <ChoiceList
        options={step.options}
        answer={step.answer}
        order={order}
        resolved={resolved}
        oneShot
        onResolve={onResolve}
        labelledBy={pid}
      />
      {resolved && (
        <Outcome
          index={index}
          resolved={resolved}
          explain={step.explain}
          // A wrong prediction is the point of a prediction, not a failure.
          revealedLabel={t("player.goodGuess", "Good guess. Here's what really happens.")}
        >
          <div className="rounded-xl border border-electric-400/30 bg-electric-500/10 px-4 py-3">
            <div className="t-eyebrow mb-1 text-royal-300">{t("player.whatHappens", "What actually happens")}</div>
            <div className="text-base leading-relaxed text-white">{renderRich(step.reveal)}</div>
          </div>
        </Outcome>
      )}
    </div>
  );
}

export function TrueFalseCheck({ step, index, resolved, onResolve }: CheckProps<TrueFalseStep>) {
  const t = useT();
  const pid = useId();
  const [tried, setTried] = useState<boolean[]>([]);
  // Two options means a second wrong try is impossible: one wrong pick shows the answer.
  function pick(v: boolean) {
    if (resolved || tried.includes(v)) return;
    if (v === step.answer) onResolve("right", tried.length === 0);
    else {
      setTried([v]);
      onResolve("revealed", false);
    }
  }
  const label = (v: boolean) => (v ? t("player.true", "True") : t("player.false", "False"));
  return (
    <div>
      <h2
        id={pid}
        tabIndex={-1}
        data-card-focus
        className="mb-4 rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-lg font-medium leading-relaxed text-white focus:outline-none"
      >
        {renderInline(step.statement)}
      </h2>
      <div className="grid grid-cols-2 gap-2.5" role="group" aria-labelledby={pid}>
        {[true, false].map((v) => {
          const state = resolved ? (v === step.answer ? "answer" : tried.includes(v) ? "wrongPick" : "idle") : "idle";
          return (
            <button key={String(v)} type="button" disabled={!!resolved} onClick={() => pick(v)} className={optionClass(state)}>
              <span className="flex-1 text-center font-semibold">
                {label(v)}
                <OptionState state={state} />
              </span>
            </button>
          );
        })}
      </div>
      {resolved && (
        <Outcome index={index} resolved={resolved} answer={<span className="font-semibold">{label(step.answer)}</span>} explain={step.explain}>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base leading-relaxed text-gray-200">
            <span className="font-semibold text-white">{t("player.why", "Why:")}</span> {renderInline(step.why)}
          </div>
        </Outcome>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ typed + order */

export function GapCheck({ step, index, resolved, onResolve }: CheckProps<GapStep>) {
  const t = useT();
  const pid = useId();
  const [given, setGiven] = useState("");
  const [tries, setTries] = useState(0);
  const [nudge, setNudge] = useState(false);

  function submit() {
    if (resolved || !given.trim()) return;
    if (gapCorrect(step, given)) {
      onResolve("right", tries === 0);
      return;
    }
    if (tries >= 1) {
      onResolve("revealed", false);
      return;
    }
    setTries(1);
    setNudge(true);
  }

  return (
    <div>
      <Prompt id={pid}>{step.prompt.replace(/_{3,}/g, "_____")}</Prompt>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          value={resolved ? given || step.accepted[0] : given}
          disabled={!!resolved}
          onChange={(e) => {
            setGiven(e.target.value);
            setNudge(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submit();
            }
          }}
          aria-label={t("player.yourAnswer", "Your answer")}
          aria-describedby={pid}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder={t("learn.typeAnswer", "Type your answer…")}
          className="min-h-11 w-full flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-gray-500 focus:border-royal-400 focus:outline-none"
        />
        {!resolved && (
          <button type="button" onClick={submit} disabled={!given.trim()} className="btn-primary min-h-11 sm:w-auto">
            {t("player.check", "Check")}
          </button>
        )}
      </div>
      {!resolved && nudge && <Nudge text={t("player.tryAgain", "Not quite — have another look and try again.")} />}
      {resolved && (
        <Outcome index={index} resolved={resolved} answer={<span className="font-semibold">{step.accepted[0]}</span>} explain={step.explain} />
      )}
    </div>
  );
}

export function OrderCheck({ step, index, resolved, onResolve }: CheckProps<OrderStep>) {
  const t = useT();
  const pid = useId();
  // Display order: shuffled, but never already correct (that would be a free answer).
  const pool = useMemo(() => {
    let o = shuffleIdx(step.items.length);
    for (let guard = 0; guard < 8 && o.every((v, i) => v === i); guard++) o = shuffleIdx(step.items.length);
    return o;
  }, [step.items]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [tries, setTries] = useState(0);
  const [nudge, setNudge] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);

  const remaining = pool.filter((i) => !placed.includes(i));

  // A tapped step moves out of the pool (its button unmounts): put focus on the
  // next step still to place, or on "Check order" once they are all placed.
  useEffect(() => {
    const box = boxRef.current;
    if (!interacted.current || resolved || !box) return;
    const active = document.activeElement;
    if (active && active !== document.body && box.contains(active)) return;
    const target = box.querySelector<HTMLElement>("[data-pool]") ?? box.querySelector<HTMLElement>("[data-check-order]");
    target?.focus();
  }, [placed, resolved]);

  function check() {
    if (resolved || placed.length !== step.items.length) return;
    if (placed.every((v, i) => v === i)) {
      onResolve("right", tries === 0);
      return;
    }
    if (tries >= 1) {
      onResolve("revealed", false);
      return;
    }
    // Keep the correct opening run in place; send the rest back to choose again.
    let keep = 0;
    while (keep < placed.length && placed[keep] === keep) keep++;
    interacted.current = true;
    setPlaced(placed.slice(0, keep));
    setTries(1);
    setNudge(true);
  }

  if (resolved) {
    return (
      <div>
        <Prompt id={pid}>{step.prompt}</Prompt>
        <ol className="space-y-2">
          {step.items.map((it, i) => (
            <li key={i} className="flex min-h-11 items-center gap-3 rounded-xl border border-mint-400/40 bg-mint-400/10 px-4 py-2.5 text-base text-white">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint-400/20 text-xs font-semibold text-mint-300">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">{renderInline(it)}</span>
            </li>
          ))}
        </ol>
        <Outcome index={index} resolved={resolved} explain={step.explain} />
      </div>
    );
  }

  return (
    <div ref={boxRef}>
      <Prompt id={pid}>{step.prompt}</Prompt>
      <p className="mb-3 text-sm text-gray-400">{t("player.orderTapHint", "Tap the steps in the order they happen. Tap a placed step to take it back.")}</p>
      <ol className="mb-3 space-y-2" aria-label={t("player.yourOrder", "Your order")}>
        {step.items.map((_, slot) => {
          const item = placed[slot];
          return item === undefined ? (
            <li
              key={slot}
              className="flex min-h-11 items-center gap-3 rounded-xl border border-dashed border-white/15 px-4 py-2.5 text-sm text-gray-500"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs font-semibold">{slot + 1}</span>
            </li>
          ) : (
            <li key={slot}>
              <button
                type="button"
                onClick={() => {
                  interacted.current = true;
                  setPlaced(placed.filter((p) => p !== item));
                  setNudge(false);
                }}
                className="flex min-h-11 w-full items-center gap-3 rounded-xl border border-royal-400/60 bg-royal-500/15 px-4 py-2.5 text-left text-base text-white"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-royal-500/30 text-xs font-semibold text-royal-200">
                  {slot + 1}
                </span>
                <span className="min-w-0 flex-1">{renderInline(step.items[item])}</span>
              </button>
            </li>
          );
        })}
      </ol>
      {remaining.length > 0 && (
        <div className="grid gap-2" role="group" aria-labelledby={pid}>
          {remaining.map((i) => (
            <button
              key={i}
              type="button"
              data-pool
              onClick={() => {
                interacted.current = true;
                setPlaced([...placed, i]);
                setNudge(false);
              }}
              className={optionClass("idle")}
            >
              <span className="min-w-0 flex-1">{renderInline(step.items[i])}</span>
            </button>
          ))}
        </div>
      )}
      {nudge && <Nudge text={t("player.orderNudge", "Not quite. The steps still in place are right — try the rest again.")} />}
      <div className="mt-4 flex gap-2.5">
        <button
          type="button"
          data-check-order
          onClick={check}
          disabled={placed.length !== step.items.length}
          className="btn-primary min-h-11 flex-1"
        >
          {t("player.checkOrder", "Check order")}
        </button>
        {placed.length > 0 && (
          <button
            type="button"
            onClick={() => {
              interacted.current = true;
              setPlaced([]);
              setNudge(false);
            }}
            className="btn-ghost min-h-11"
          >
            {t("player.clear", "Clear")}
          </button>
        )}
      </div>
    </div>
  );
}

/** Tap-to-reveal self-check (definitions, vocabulary). No right or wrong, no XP. */
export function RevealCheck({ step, index, resolved, onResolve }: CheckProps<RevealStep>) {
  const t = useT();
  const pid = useId();
  return (
    <div>
      <Prompt id={pid}>{step.prompt}</Prompt>
      {!resolved ? (
        <>
          <p className="mb-4 text-base text-gray-400">{t("player.thinkFirst", "Say your answer in your head first, then check it.")}</p>
          <button type="button" onClick={() => onResolve("seen", false)} className="btn-primary min-h-11 w-full">
            <EyeIcon className="h-4 w-4 shrink-0" />
            {t("player.showAnswer", "Show answer")}
          </button>
        </>
      ) : (
        <Outcome index={index} resolved={resolved} explain={step.explain}>
          <div className="rounded-xl border border-mint-400/30 bg-mint-400/10 px-4 py-3 text-base leading-relaxed text-white">
            {renderRich(step.answer)}
          </div>
        </Outcome>
      )}
    </div>
  );
}

function CheckBody(props: CheckProps<CheckStep>) {
  const { step } = props;
  switch (step.kind) {
    case "mcq":
      return <McqCheck {...props} step={step} />;
    case "step":
      return <StepCheck {...props} step={step} />;
    case "predict":
      return <PredictCheck {...props} step={step} />;
    case "truefalse":
      return <TrueFalseCheck {...props} step={step} />;
    case "gap":
      return <GapCheck {...props} step={step} />;
    case "order":
      return <OrderCheck {...props} step={step} />;
    case "reveal":
      return <RevealCheck {...props} step={step} />;
  }
}

/** Mount it with a `key` per card: whether the check was unanswered on mount decides if settling it takes focus. */
export function CheckView(props: CheckProps<CheckStep>) {
  return (
    <FreshScope resolved={props.resolved}>
      <CheckBody {...props} />
    </FreshScope>
  );
}

/**
 * Anything that settles like a check (a task widget, a widget's question) sits in
 * one of these, mounted with a `key` per card: unanswered on mount means settling
 * it now is news, so its Outcome takes focus and is announced.
 */
export function FreshScope({ resolved, children }: { resolved: Resolved | null; children: ReactNode }) {
  const [fresh] = useState(() => !resolved);
  return <FreshContext.Provider value={fresh}>{children}</FreshContext.Provider>;
}

/** Eyebrow label per check kind. */
export const CHECK_LABEL: Record<CheckStep["kind"], [string, string]> = {
  mcq: ["player.quickCheck", "Quick check"],
  gap: ["player.fillGap", "Fill the gap"],
  truefalse: ["player.trueFalse", "True or false?"],
  order: ["player.putInOrder", "Put in order"],
  predict: ["player.predict", "Predict"],
  reveal: ["player.keyWord", "Key word"],
  step: ["player.nextStep", "What's the next step?"],
};
