"use client";

import { useCallback, useContext, useEffect, useRef, useState, type ReactElement } from "react";
import { renderInline, renderRich } from "@/lib/rich";
import { useLanguage, useT } from "@/lib/i18n";
import { GlassCard } from "@/components/ui";
import { BoltIcon, BrainIcon, CameraIcon, CheckCircleIcon, HandIcon, PlayIcon, VideoIcon, WarningIcon, type IconProps } from "@/components/icons";
import { hushNarrator } from "@/components/lesson-narrator";
import { ExploreWidget } from "@/components/interactive/explore-widget";
import { FigureImage, MediaCreditLine } from "@/components/interactive/figure-image";
import { LabelDiagram } from "@/components/interactive/label-diagram";
import { NumberLine } from "@/components/interactive/number-line";
import { SortGroups } from "@/components/interactive/sort-groups";
import { AnnounceContext, CheckView, FreshScope, Nudge, Outcome, type Resolved } from "./checks";
import { ChallengePanel } from "./challenge-panel";
import { atTarget, challengeView, specAtTarget, type WidgetSetting } from "./challenge";
import type { CheckOutcome } from "./storage";
import { shortVideoTitle } from "./text";
import { hasChallenge, isTaskWidget, type ImageStep, type McqStep, type TaskWidget, type TrickStep, type VideoStep, type WidgetStep } from "./types";

/*
 * The format-2 cards: a trick, a picture, a video and a hands-on widget. They sit
 * between the read cards and the checks (types.ts has the media rules). Each one
 * focuses its own heading when it opens ([data-card-focus]), like every card.
 */

/* ------------------------------------------------------------------ trick */

const TRICK_STYLE: Record<TrickStep["style"], { Icon: (p: IconProps) => ReactElement; k: string; label: string; box: string; ink: string }> = {
  shortcut: { Icon: BoltIcon, k: "player.trickShortcut", label: "Quick trick", box: "border-gold-400/50 bg-gold-400/10", ink: "text-gold-300" },
  memory: { Icon: BrainIcon, k: "player.trickMemory", label: "Remember it", box: "border-electric-400/50 bg-electric-500/10", ink: "text-electric-400" },
  mistake: { Icon: WarningIcon, k: "player.trickMistake", label: "Watch out", box: "border-coral-400/50 bg-coral-400/10", ink: "text-coral-300" },
};

export function TrickCard({ step, body }: { step: TrickStep; /** Hindi where the card has it. */ body: string }) {
  const t = useT();
  const s = TRICK_STYLE[step.style] ?? TRICK_STYLE.shortcut;
  return (
    <GlassCard className="p-5 sm:p-7">
      <div className={`rounded-[var(--radius-control)] border p-4 sm:p-5 ${s.box}`}>
        <div className={`mb-2 flex items-center gap-2 ${s.ink}`}>
          <s.Icon className="h-5 w-5 shrink-0" />
          <span className="text-[0.78125rem] font-medium">{t(s.k, s.label)}</span>
        </div>
        <h2 tabIndex={-1} data-card-focus className={`t-h3 mb-2 focus:outline-none ${step.title ? "" : "sr-only"}`}>
          {step.title ?? t(s.k, s.label)}
        </h2>
        <div className="t-read">{renderRich(body)}</div>
      </div>
    </GlassCard>
  );
}

/* ------------------------------------------------------------------ image */

export function ImageCard({ step }: { step: ImageStep }) {
  const t = useT();
  const img = step.image;
  const setu = img.kind === "setu-diagram";
  return (
    <GlassCard className="p-5 sm:p-7">
      <div className="mb-3 flex items-center gap-2 text-royal-300">
        <CameraIcon className="h-[18px] w-[18px] shrink-0" />
        <span className="text-[0.78125rem] font-medium">{img.kind === "photo" ? t("media.picture", "Picture") : t("media.diagram", "Diagram")}</span>
      </div>
      <figure>
        <h2 tabIndex={-1} data-card-focus className="sr-only">
          {img.caption}
        </h2>
        <FigureImage image={img} className={setu ? "p-2 sm:p-3" : ""} />
        <figcaption className="mt-3 space-y-2">
          <p className="text-base leading-relaxed text-gray-200">{renderInline(img.caption)}</p>
          <MediaCreditLine image={img} />
        </figcaption>
      </figure>
    </GlassCard>
  );
}

/* ------------------------------------------------------------------ video */

function clock(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * Click to play. Until it is tapped, the card makes NO request to Google at all:
 * the "thumbnail" is a theme-coloured placeholder drawn here, not YouTube's
 * hqdefault.jpg (hotlinking that would send every child's IP and the video id to
 * i.ytimg.com just for reaching the card). The player comes from
 * youtube-nocookie.com (privacy-enhanced mode) only when the student asks for it,
 * and starting it hushes Setu Didi.
 */
export function VideoCard({ step }: { step: VideoStep }) {
  const t = useT();
  const v = step.video;
  const [playing, setPlaying] = useState(false);
  const from = v.start ?? 0;
  const to = v.end ?? v.duration;
  const title = shortVideoTitle(v.title);

  const params = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1", modestbranding: "1" });
  if (v.start) params.set("start", String(v.start));
  if (v.end) params.set("end", String(v.end));
  const embed = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?${params.toString()}`;

  function play() {
    hushNarrator();
    setPlaying(true);
  }

  return (
    <GlassCard className="p-5 sm:p-7">
      <div className="mb-3 flex items-center gap-2 text-royal-300">
        <VideoIcon className="h-[18px] w-[18px] shrink-0" />
        <span className="text-[0.78125rem] font-medium">{t("media.video", "Video")}</span>
      </div>
      <h2 tabIndex={-1} data-card-focus className="t-h3 mb-1 focus:outline-none">
        {title}
      </h2>
      <p className="t-meta mb-3">
        {v.channel}, {clock(to - from)}
        {v.start || v.end ? `, ${t("media.clip", "a clip from")} ${clock(from)}` : ""}
      </p>
      {step.caption && (
        <p className="mb-4 text-base leading-relaxed text-gray-200">
          <span className="font-semibold text-white">{t("media.watchFor", "Watch for:")}</span> {renderInline(step.caption)}
        </p>
      )}

      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-white/5" data-no-swipe>
        {playing ? (
          <iframe
            src={embed}
            title={v.title}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 flex h-full w-full items-center justify-center"
            aria-label={`${t("media.playVideo", "Play the video")}: ${title}, ${clock(to - from)}`}
          >
            {/* A local placeholder: nothing is fetched from YouTube before the tap. */}
            <span aria-hidden className="absolute inset-0 bg-[var(--c-sunken)]" />
            <span aria-hidden className="absolute left-3 right-3 top-2.5 truncate text-left text-xs font-semibold text-gray-300">
              {v.channel}
            </span>
            <span className="on-accent relative flex h-14 w-14 items-center justify-center rounded-full bg-royal-500 transition-colors group-hover:bg-royal-600">
              <PlayIcon className="ml-0.5 h-6 w-6" />
            </span>
            <span className="absolute bottom-2 right-2 rounded-md bg-[var(--c-surface)] px-2 py-0.5 text-xs font-semibold tabular-nums text-white">
              {clock(to - from)}
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-gray-500">
        {t("media.videoNote", "Plays from YouTube in privacy-enhanced mode. Can't play videos here? Carry on: the questions don't need the video.")}
      </p>
    </GlassCard>
  );
}

/* ------------------------------------------------------------------ widget */

/** A task widget settles like a check: right, or wrong (a specific nudge) then wrong again (the solution is shown). */
function TaskHost({
  step,
  spec,
  index,
  resolved,
  onResolve,
}: {
  step: WidgetStep;
  spec: TaskWidget;
  index: number;
  resolved: Resolved | null;
  onResolve: (outcome: CheckOutcome, firstTry: boolean) => void;
}) {
  const t = useT();
  const [tries, setTries] = useState(0);
  const [nudge, setNudge] = useState<string | null>(null);
  const settled = !!resolved;

  function onCheck(correct: boolean, hint?: string) {
    if (settled) return;
    if (correct) return onResolve("right", tries === 0);
    if (tries >= 1) return onResolve("revealed", false);
    setTries(1);
    setNudge(hint ?? t("player.tryAgain", "Not quite — have another look and try again."));
  }

  const body =
    spec.type === "number-line" ? (
      <NumberLine spec={spec} settled={settled} onCheck={onCheck} />
    ) : spec.type === "sort-groups" ? (
      <SortGroups spec={spec} settled={settled} onCheck={onCheck} />
    ) : (
      <LabelDiagram spec={spec} settled={settled} onCheck={onCheck} />
    );

  return (
    <div>
      {body}
      {!settled && nudge && <Nudge text={nudge} />}
      {resolved && (
        <Outcome
          index={index}
          resolved={resolved}
          explain={step.explain ?? ""}
          revealedLabel={t("widget.revealed", "Here's how it goes — have a look, then carry on.")}
        />
      )}
    </div>
  );
}

/**
 * A widget card. Task widgets settle like a check. Explore widgets are free play,
 * plus (optionally) a challenge solved by using the widget, then (optionally) a
 * question: with both, the challenge comes first and the question opens once it
 * is settled. `resolved` is the step's own outcome (task / question);
 * `challengeResolved` is the challenge's, saved in its own slot (lesson-player.tsx).
 */
export function WidgetCard({
  step,
  index,
  order,
  challengeOrder,
  resolved,
  onResolve,
  challengeResolved,
  onResolveChallenge,
}: {
  step: WidgetStep;
  index: number;
  order?: number[];
  /** A multiple-choice challenge ask: the on-screen order of its options. */
  challengeOrder?: number[];
  resolved: Resolved | null;
  onResolve: (outcome: CheckOutcome, firstTry: boolean) => void;
  challengeResolved?: Resolved | null;
  onResolveChallenge?: (outcome: CheckOutcome, firstTry: boolean) => void;
}) {
  const t = useT();
  const { lang } = useLanguage();
  const announce = useContext(AnnounceContext);
  const challenge = hasChallenge(step) ? step.challenge : null;
  const view = challenge ? challengeView(challenge, lang) : null;
  const question: McqStep | null = step.question
    ? { kind: "mcq", sectionIndex: step.sectionIndex, ...step.question }
    : null;
  // "Show it on the widget" restarts the widget at the challenge's target.
  const [spec, setSpec] = useState(step.widget);
  const [widgetKey, setWidgetKey] = useState(0);
  const [setting, setSetting] = useState<WidgetSetting | null>(null);
  const onSetting = useCallback((s: WidgetSetting) => setSetting(s), []);
  const matched = !!challenge && atTarget(setting, challenge.target);
  // The "That's the setting" cue would give the answer away (in many challenges the
  // answer IS the target value), so it stays hidden until the challenge is settled
  // or the student has opened every hint.
  const [hintsSeen, setHintsSeen] = useState(0);
  const hintCount = view?.hints.length ?? 0;
  const cueOpen = !!challengeResolved || (hintCount > 0 && hintsSeen >= hintCount);
  const showCue = matched && cueOpen;
  // Say it once each time the student ARRIVES at the setting (not on every move while there).
  const wasMatched = useRef(matched);
  useEffect(() => {
    if (matched && !wasMatched.current && cueOpen) announce(t("challenge.atSetting", "That's the setting."));
    wasMatched.current = matched;
  }, [matched, cueOpen, announce, t]);
  const widgetBox = useRef<HTMLDivElement>(null);
  const showSetting = useCallback(() => {
    if (!challenge) return;
    setSpec(specAtTarget(step.widget, challenge.target));
    setWidgetKey((k) => k + 1);
    // The button goes away once the widget is there: put focus on the widget's first
    // control (now at the target), so a keyboard user lands where the change is.
    requestAnimationFrame(() => {
      const box = widgetBox.current;
      box?.querySelector<HTMLElement>("input, button")?.focus({ preventScroll: true });
      const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      box?.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
    });
  }, [challenge, step.widget]);
  const questionOpen = !challenge || !!challengeResolved;

  return (
    <GlassCard className="p-5 sm:p-7">
      <div className="mb-3 flex items-center gap-2 text-[0.78125rem] font-medium text-royal-300">
        <HandIcon className="h-4 w-4 shrink-0" />
        {t("player.tryIt", "Try it")}
      </div>
      <h2 tabIndex={-1} data-card-focus className="t-h3 mb-1 focus:outline-none">
        {step.title}
      </h2>
      <p className="mb-5 text-base leading-relaxed text-gray-300">{renderInline(step.instructions)}</p>

      {isTaskWidget(spec) ? (
        <FreshScope resolved={resolved}>
          <TaskHost step={step} spec={spec} index={index} resolved={resolved} onResolve={onResolve} />
        </FreshScope>
      ) : (
        <>
          <div ref={widgetBox} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:p-4" data-no-swipe>
            <ExploreWidget key={widgetKey} spec={spec} onSetting={onSetting} />
            {challenge && (
              // A quiet cue, in a reserved row so nothing jumps when it appears.
              <div className="mt-3 flex min-h-7 items-center">
                {showCue && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-400/10 px-2.5 py-1 text-[0.8125rem] font-medium text-mint-300">
                    <CheckCircleIcon className="h-4 w-4 shrink-0" />
                    {t("challenge.atSetting", "That's the setting.")}
                  </span>
                )}
              </div>
            )}
          </div>
          {challenge && view && (
            <FreshScope resolved={challengeResolved ?? null}>
              <ChallengePanel
                challenge={challenge}
                view={view}
                index={index}
                order={challengeOrder}
                resolved={challengeResolved ?? null}
                onResolve={(o, first) => onResolveChallenge?.(o, first)}
                matched={matched}
                onShowSetting={showSetting}
                onHintsShown={setHintsSeen}
              />
            </FreshScope>
          )}
          {question && questionOpen && (
            <div className="mt-6 border-t border-white/10 pt-5">
              <CheckView step={question} index={index} order={order} resolved={resolved} onResolve={onResolve} />
            </div>
          )}
        </>
      )}
    </GlassCard>
  );
}
