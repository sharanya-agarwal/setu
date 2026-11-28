"use client";

import Link from "next/link";
import { BrandLink } from "@/components/brand-mark";
import { useSetu } from "@/lib/store";
import { useLanguage, useT } from "@/lib/i18n";

/**
 * The frame for public pages that work without an account (home, privacy, terms,
 * consent, credits). Flat Paper, one hairline. Signed in, the action is "Open Setu";
 * signed out, "Log in" and "Create an account".
 */
export function PublicHeader({ signupHref = "/signup" }: { signupHref?: string }) {
  const { user, ready } = useSetu();
  const t = useT();
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--hairline)] bg-[var(--c-bg)]">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-3 px-4 md:px-6 lg:px-8">
        <BrandLink href="/" label={t("home.brandLabel", "Setu, home")} />
        <nav aria-label="Setu" className="flex shrink-0 items-center gap-2">
          {ready && user ? (
            <Link href="/" className="btn-primary min-h-11 px-4">
              {t("home.open", "Open Setu")}
            </Link>
          ) : (
            <>
              <Link href="/login" rel="nofollow" className="btn-secondary min-h-11 px-3.5 sm:px-4">
                {t("home.login", "Log in")}
              </Link>
              <Link href={signupHref} rel="nofollow" className="btn-primary min-h-11 px-3.5 sm:px-4">
                {t("home.signup", "Create an account")}
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function PublicFooter() {
  const t = useT();
  const { lang } = useLanguage();
  return (
    <footer className="mt-16 border-t border-[var(--hairline)] bg-[var(--c-bg-deep)]">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-4 py-8 md:px-6 lg:px-8">
        <nav aria-label={t("home.footerNav", "About Setu")} className="flex flex-wrap gap-x-5">
          <Link href="/about" className="inline-flex min-h-11 items-center text-[0.8125rem] text-gray-400 hover:text-white">
            {t("home.about", "About Setu")}
          </Link>
          <Link href="/credits" className="inline-flex min-h-11 items-center text-[0.8125rem] text-gray-400 hover:text-white">
            {t("credits.title", "Photo credits")}
          </Link>
          <Link href="/privacy" className="inline-flex min-h-11 items-center text-[0.8125rem] text-gray-400 hover:text-white">
            {t("legal.privacy", lang === "hi" ? "गोपनीयता" : "Privacy")}
          </Link>
          <Link href="/terms" className="inline-flex min-h-11 items-center text-[0.8125rem] text-gray-400 hover:text-white">
            {t("legal.terms", lang === "hi" ? "शर्तें" : "Terms")}
          </Link>
        </nav>
        <p className="t-meta max-w-[60ch]">
          {t(
            "home.footerNote",
            "Setu is a prototype. Lessons and questions are written for practice; they are not official textbook or board material, and Setu is not affiliated with any exam board."
          )}
        </p>
      </div>
    </footer>
  );
}
