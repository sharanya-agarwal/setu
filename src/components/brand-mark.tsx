import Link from "next/link";

/**
 * The Setu mark: a bridge arch over water (सेतु means bridge). On Paper it sits
 * on a small tile of River; on a River surface pass `bare` and it sits straight on it.
 */
export function BrandMark({ bare = false, className = "" }: { bare?: boolean; className?: string }) {
  const mark = (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={bare ? className : "h-[18px] w-[18px]"}>
      <path d="M18 62 Q50 18 82 62" fill="none" stroke="var(--c-star)" strokeWidth="9" strokeLinecap="round" />
      <path d="M12 62 H88" stroke="var(--c-star)" strokeWidth="8" strokeLinecap="round" />
      <path d="M22 78 Q29 74 36 78 T50 78 T64 78 T78 78" fill="none" stroke="var(--c-sky-link)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
  if (bare) return mark;
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[var(--c-sky)] ring-1 ring-[var(--c-sky-border)] ${className}`}
    >
      {mark}
    </span>
  );
}

/** Mark plus the "Setu" wordmark, as one 44px-tall link. */
export function BrandLink({ href = "/", bare = false, label = "Setu, home" }: { href?: string; bare?: boolean; label?: string }) {
  const inner = (
    <>
      <BrandMark bare={bare} className="h-[22px] w-[22px] shrink-0" />
      <span className="font-display text-[1.375rem] leading-none text-white">Setu</span>
    </>
  );
  const cls = "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md";
  return href.startsWith("#") ? (
    <a href={href} aria-label={label} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} aria-label={label} className={cls}>
      {inner}
    </Link>
  );
}
