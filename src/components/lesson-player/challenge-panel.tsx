"use client";

import { useContext, useEffect, useId, useState } from "react";
import { renderInline } from "@/lib/rich";
import { useT } from "@/lib/i18n";
import { FlagIcon, LightbulbIcon, SlidersIcon } from "@/components/icons";
import { AnnounceContext, ChoiceList, Nudge, Outcome, type Resolved } from "./checks";
import { numberAnswerCorrect, type ChallengeView } from "./challenge";
import type { CheckOutcome } from "./storage";
import { isChoiceAsk, type ChallengeNumberAsk, type WidgetChallenge } from "./types";

/**
 * The challenge under an explore widget (types.ts has the format and the rules):
 * a real-world scenario, then the ask. The ask is open from the start. The widget
 * above shows "That's the setting" at the target only once the challenge is settled
 * or every hint is open (onHintsShown tells it), so the cue never gives the answer
 * away; the first wrong-answer nudge is the same wherever the widget is.
 *
 * Rhythm, like every check: right -> praise + the worked explanation; wrong -> a
 * nudge (pointing back at the widget) and another go; wrong again -> the answer
 * and the worked explanation, plus "Show it on the widget". Hints open one at a
 * time; any hint used means the 1-XP rate (lesson-player.tsx pays it).
 *
 * Mount it inside a FreshScope, keyed per card, like CheckView.
 */
export function ChallengePanel({
  challenge,
  view,
  index,
  order,
  resolved,
  onResolve,
  matched,
  onShowSetting,
  onHintsShown,
}: {
  challenge: WidgetChallenge;
  /** The display text, in the student's language (challengeView). */
  view: ChallengeView;
  index: number;
  /** Multiple-choice asks: the on-screen order of the options. */
  order?: number[];
  resolved: Resolved | null;
  onResolve: (outcome: CheckOutcome, firstTry: boolean) => void;
  /** The widget is at the target setting right now. */
  matched: boolean;
  /** Puts the widget at the target (offered once settled, while it is not there). */
  onShowSetting: () => void;
  /** How many hints are open (the card unlocks the at-the-setting cue when all are). */
  onHintsShown?: (n: number) => void;
}) {
  const t = useT();
  const announce = useContext(AnnounceContext);
  const hid = useId();
  const sid = useId();
  const pid = useId();
  const ask = challenge.ask;
  const choice = isChoiceAsk(ask) ? ask : null;
  const num = choice ? null : (ask as ChallengeNumberAsk);
  const [given, setGiven] = useState("");
  const [tries, setTries] = useState(0);
  const [nudge, setNudge] = useState<string | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const hints = view.hints;
  const hintsLeft = hints.length - hintsShown;
  useEffect(() => {
    onHintsShown?.(hintsShown);
  }, [hintsShown, onHintsShown]);

  function settle(outcome: CheckOutcome, firstTry: boolean) {
    // A hint is help: right after one is still right, at the second-try rate.
    onResolve(outcome, firstTry && hintsShown === 0);
  }

  function submitNumber() {
    if (resolved || !num || !given.trim()) return;
    if (numberAnswerCorrect(num, given, view.unit)) return settle("right", tries === 0);
    if (tries >= 1) return settle("revealed", false);
    setTries(1);
    // The same words whether or not the widget is at the target: saying so would give it away.
    setNudge(t("challenge.wrongUseWidget", "Not quite. Set the widget to match the story, then read the answer off it."));
  }

  function showHint() {
    if (resolved || hintsLeft <= 0) return;
    const n = hintsShown + 1;
    setHintsShown(n);
    announce(`${t("learn.hint", "Hint")} ${n}: ${hints[n - 1]}`);
  }

  const shownAnswer = choice
    ? (view.options ?? choice.options)[choice.answer]
    : `${num?.answer}${view.unit ? ` ${view.unit}` : ""}`;

  return (
    <section aria-labelledby={hid} className="mt-6 border-t border-[var(--hairline)] pt-5">
      <h3 id={hid} className="mb-2 flex items-center gap-2 text-[0.78125rem] font-medium text-royal-300">
        <FlagIcon className="h-4 w-4 shrink-0" />
        {t("challenge.label", "Challenge")}
      </h3>
      <p id={sid} className="t-read">
        {renderInline(view.scenario)}
      </p>
      <p id={pid} className="mb-4 mt-3 text-lg font-medium leading-relaxed text-white">
        {renderInline(view.prompt)}
      </p>

      {choice ? (
        <ChoiceList
          options={view.options ?? choice.options}
          answer={choice.answer}
          order={order}
          resolved={resolved}
          feedbackFor={(i) => choice.perOptionFeedback?.[i]}
          onResolve={settle}
          labelledBy={pid}
        />
      ) : (
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex w-full items-center gap-2.5 sm:w-auto sm:shrink-0">
            <input
              value={resolved ? given || String(num?.answer ?? "") : given}
              disabled={!!resolved}
              onChange={(e) => {
                setGiven(e.target.value);
                setNudge(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submitNumber();
                }
              }}
              inputMode="decimal"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-labelledby={pid}
              aria-describedby={sid}
              placeholder={t("challenge.typeNumber", "Type a number")}
              className="field !min-h-12 min-w-0 flex-1 !text-base tabular-nums sm:!w-56 sm:flex-none"
            />
            {view.unit && <span className="shrink-0 text-base text-gray-300">{view.unit}</span>}
          </div>
          {!resolved && (
            <button type="button" onClick={submitNumber} disabled={!given.trim()} className="btn-primary min-h-12 flex-1 sm:ml-1 sm:flex-none sm:px-6">
              {t("player.check", "Check")}
            </button>
          )}
        </div>
      )}

      {!resolved && hints.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={showHint}
            aria-disabled={hintsLeft <= 0 || undefined}
            className="btn-secondary min-h-11 aria-disabled:opacity-60"
          >
            <LightbulbIcon className="h-4 w-4 shrink-0 text-gold-300" />
            {hintsShown === 0
              ? t("challenge.hint", "Hint")
              : hintsLeft > 0
                ? t("challenge.anotherHint", "Another hint")
                : t("challenge.noMoreHints", "That's every hint")}
            {hintsLeft > 0 && (
              <span className="tabular text-gray-500">
                {hintsLeft}
                <span className="sr-only"> {t("challenge.hintsLeft", "left")}</span>
              </span>
            )}
          </button>
        </div>
      )}
      {hintsShown > 0 && (
        <ol className="mt-3 space-y-2" aria-label={t("challenge.hints", "Hints")}>
          {hints.slice(0, hintsShown).map((h, i) => (
            <li key={i} className="glass-sunken px-4 py-3 text-[0.9375rem] leading-relaxed text-gray-300">
              <span className="font-semibold text-gold-300">
                {t("learn.hint", "Hint")} {i + 1}:
              </span>{" "}
              {renderInline(h)}
            </li>
          ))}
        </ol>
      )}

      {!resolved && nudge && <Nudge text={nudge} />}
      {resolved && (
        <Outcome index={index} resolved={resolved} answer={<span className="font-semibold">{renderInline(shownAnswer)}</span>} explain={view.explain}>
          {!matched && (
            <button type="button" onClick={onShowSetting} className="btn-secondary min-h-11">
              <SlidersIcon className="h-4 w-4 shrink-0" />
              {t("challenge.showOnWidget", "Show it on the widget")}
            </button>
          )}
        </Outcome>
      )}
    </section>
  );
}
