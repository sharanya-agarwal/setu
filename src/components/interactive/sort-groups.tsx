"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { renderInline } from "@/lib/rich";
import { useT } from "@/lib/i18n";
import { CheckIcon } from "@/components/icons";
import { AnnounceContext } from "@/components/lesson-player/checks";
import type { SortGroupsWidget } from "@/components/lesson-player/types";
import type { TaskWidgetProps } from "./number-line";

export function shuffled(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * TASK: sort items into 2-3 groups. Tap an item, then tap the group it belongs
 * in; tap a sorted item to send it back. On a wrong check only the misplaced
 * items go back, so the student keeps what they got right.
 *
 * Keyboard and screen readers: every move unmounts the button that was pressed (the
 * item changes list) or disables it (the group heading), so focus is sent on to a
 * stable next place: the next item still to sort, the moved item back in the pool,
 * or "Check my groups" once everything is placed. The move itself is spoken through
 * the player's live region (AnnounceContext; a no-op outside the lesson player).
 */
export function SortGroups({ spec, settled, onCheck }: TaskWidgetProps<SortGroupsWidget>) {
  const t = useT();
  const announce = useContext(AnnounceContext);
  const [order] = useState(() => shuffled(spec.items.length));
  const [placed, setPlaced] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const poolRefs = useRef(new Map<number, HTMLButtonElement>());
  const checkRef = useRef<HTMLButtonElement>(null);
  /** Where focus goes after the next re-render: a pool item, or the check button. */
  const pendingFocus = useRef<number | "check" | null>(null);

  useEffect(() => {
    const p = pendingFocus.current;
    if (p === null) return;
    pendingFocus.current = null;
    (p === "check" ? checkRef.current : poolRefs.current.get(p))?.focus();
  }, [placed]);

  const where = (i: number): string | undefined => (settled ? spec.items[i].group : placed[i]);
  const pool = order.filter((i) => where(i) === undefined);
  const allPlaced = pool.length === 0;
  const plain = (i: number) => spec.items[i].text.replace(/[*`]/g, "");

  function drop(group: string) {
    if (settled || selected === null) return;
    const at = pool.indexOf(selected);
    const rest = pool.filter((i) => i !== selected);
    pendingFocus.current = rest.length > 0 ? rest[Math.min(Math.max(at, 0), rest.length - 1)] : "check";
    setPlaced((p) => ({ ...p, [selected]: group }));
    const label = spec.groups.find((g) => g.id === group)?.label ?? group;
    announce(t("widget.movedTo", "{item} moved to {group}.").replace("{item}", plain(selected)).replace("{group}", label));
    setSelected(null);
  }

  function moveBack(i: number) {
    if (settled) return;
    pendingFocus.current = i;
    setPlaced((p) => {
      const next = { ...p };
      delete next[i];
      return next;
    });
    announce(t("widget.movedBack", "{item} moved back to the items still to sort.").replace("{item}", plain(i)));
    setSelected(null);
  }

  function check() {
    if (settled || !allPlaced) return;
    const wrong = order.filter((i) => placed[i] !== spec.items[i].group);
    if (wrong.length === 0) return onCheck(true);
    // The check button is disabled again once items go back: start from the first of them.
    pendingFocus.current = wrong[0];
    setPlaced((p) => {
      const next = { ...p };
      for (const i of wrong) delete next[i];
      return next;
    });
    onCheck(
      false,
      wrong.length === 1
        ? t("widget.sortOneBack", "One item was in the wrong group and has gone back. Have another look.")
        : t("widget.sortSomeBack", "{n} items were in the wrong group and have gone back. Have another look.").replace("{n}", String(wrong.length))
    );
  }

  const chip = "flex min-h-11 w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-base transition motion-reduce:transition-none";

  return (
    <div className="space-y-4">
      {!settled && (
        <div>
          <p className="mb-2 text-sm text-gray-400">
            {pool.length > 0
              ? selected === null
                ? t("widget.sortPick", "Tap an item, then tap the group it belongs in.")
                : t("widget.sortDrop", "Now tap a group for it.")
              : t("widget.sortDone", "All sorted. Check your groups, or tap an item to move it back.")}
          </p>
          {pool.length > 0 && (
            <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label={t("widget.toSort", "Still to sort")}>
              {pool.map((i) => (
                <button
                  key={i}
                  ref={(el) => {
                    if (el) poolRefs.current.set(i, el);
                    else poolRefs.current.delete(i);
                  }}
                  type="button"
                  aria-pressed={selected === i}
                  onClick={() => setSelected(selected === i ? null : i)}
                  className={`${chip} ${selected === i ? "border-royal-400 bg-royal-500/20 text-white" : "border-white/10 bg-white/5 text-gray-200 hover:border-royal-400/60"}`}
                >
                  {renderInline(spec.items[i].text)}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className={`grid gap-3 ${spec.groups.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {spec.groups.map((g) => {
          const members = order.filter((i) => where(i) === g.id);
          const target = !settled && selected !== null;
          return (
            <div
              key={g.id}
              className={`rounded-xl border p-3 ${settled ? "border-mint-400/40 bg-mint-400/5" : target ? "border-royal-400/70 bg-royal-500/10" : "border-white/10 bg-white/[0.03]"}`}
            >
              <button
                type="button"
                onClick={() => drop(g.id)}
                disabled={!target}
                className="mb-2 flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-1 text-left text-sm font-semibold text-white disabled:cursor-default"
              >
                <span>{g.label}</span>
                {target && <span className="shrink-0 text-xs font-medium text-royal-300">{t("widget.putHere", "Put it here")}</span>}
              </button>
              <ul className="space-y-1.5">
                {members.map((i) => (
                  <li key={i}>
                    {settled ? (
                      <div className={`${chip} border-mint-400/40 bg-mint-400/10 text-white`}>
                        <CheckIcon className="h-4 w-4 shrink-0 text-mint-300" />
                        <span className="min-w-0 flex-1">{renderInline(spec.items[i].text)}</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => moveBack(i)}
                        className={`${chip} border-royal-400/40 bg-royal-500/10 text-gray-200`}
                        aria-label={`${plain(i)} (${t("widget.tapToMoveBack", "tap to move back")})`}
                      >
                        {renderInline(spec.items[i].text)}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {!settled && (
        <button ref={checkRef} type="button" onClick={check} disabled={!allPlaced} className="btn-primary min-h-11 w-full">
          {t("widget.checkGroups", "Check my groups")}
        </button>
      )}
    </div>
  );
}
