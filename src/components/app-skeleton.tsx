"use client";

/**
 * What Setu shows while the profile loads.
 *
 * A skeleton in the shape of the real layout (DESIGN.md v2): the Night rail, the
 * slim top bar, a page title, the Night "Up next" panel and a list of rows. The eye
 * already knows where things will be, so the content lands rather than appears.
 *
 * Deliberately not animated per-element — one slow shimmer across the whole page
 * reads as loading, while twenty independently pulsing boxes read as broken.
 */
export function AppSkeleton() {
  return (
    <div className="setu-skeleton flex min-h-screen" aria-hidden>
      {/* the Night rail */}
      <aside className="sticky top-0 hidden h-screen w-[232px] shrink-0 flex-col gap-2 overflow-hidden bg-[var(--c-sky-rail)] px-3 pb-4 pt-6 lg:flex">
        <div className="mb-5 flex items-center gap-2 px-2">
          <NightBlock className="h-[18px] w-[18px] rounded-md" />
          <NightBlock className="h-4 w-16" />
        </div>
        {[1, 3, 4, 3, 4].map((n, gi) => (
          <div key={gi} className="mb-4">
            {gi > 0 && <NightBlock className="mb-2.5 ml-3 h-2.5 w-14" />}
            {Array.from({ length: n }).map((_, i) => (
              <div key={i} className="mb-3 flex items-center gap-2.5 px-4">
                <NightBlock className="h-4 w-4 rounded" />
                <NightBlock className="h-2.5 flex-1" style={{ maxWidth: `${55 + ((i * 17) % 35)}%` }} />
              </div>
            ))}
          </div>
        ))}
      </aside>

      {/* the compact Night rail (iPad portrait) */}
      <aside className="sticky top-0 hidden h-screen w-20 shrink-0 flex-col items-center gap-5 bg-[var(--c-sky-rail)] pt-4 md:flex lg:hidden">
        <NightBlock className="mb-2 h-5 w-5 rounded-md" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <NightBlock className="h-5 w-5 rounded" />
            <NightBlock className="h-2 w-10" />
          </div>
        ))}
      </aside>

      <div className="min-w-0 flex-1">
        {/* phone top bar */}
        <div className="h-14 bg-[var(--c-sky-rail)] md:hidden" />
        {/* iPad and laptop top bar */}
        <div className="hidden h-14 border-b border-[var(--hairline)] md:block">
          <div className="mx-auto flex h-full max-w-[1184px] items-center px-6 lg:px-8">
            <Block className="h-10 w-[360px] max-w-full rounded-[var(--radius-control)]" />
          </div>
        </div>

        <div className="px-4 pb-32 pt-6 sm:px-6 md:pb-12 md:pt-7 lg:px-8 lg:pt-8">
          <div className="mx-auto w-full max-w-[1120px]">
            <Block className="h-8 w-[20rem] max-w-full" />
            <Block className="mt-3 h-3.5 w-[26rem] max-w-full" />

            <div className="panel-night mt-7 h-[8.5rem] w-full" />

            <Block className="mt-10 h-5 w-32" />
            <div className="mt-4 border-y border-[var(--hairline)]">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 border-t border-[var(--hairline)] py-3 first:border-t-0">
                  <div className="h-10 w-14 rounded-[var(--radius-control)] bg-[var(--c-sky)]" />
                  <div className="flex-1">
                    <Block className="h-3.5 w-40" />
                    <Block className="mt-2 h-2.5 w-56 max-w-full" />
                  </div>
                  <Block className="hidden h-1.5 w-24 sm:block" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* phone bottom bar */}
        <div className="fixed inset-x-0 bottom-0 h-16 border-t border-[var(--hairline-strong)] bg-ink-800 md:hidden" />
      </div>
    </div>
  );
}

function Block({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <div className={`rounded bg-[var(--c-faint-2)] ${className}`} style={style} />;
}

function NightBlock({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <div className={`rounded bg-[rgba(255,255,255,0.08)] ${className}`} style={style} />;
}
