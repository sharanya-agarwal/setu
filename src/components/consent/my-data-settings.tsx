"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSetu } from "@/lib/store";
import { useLanguage, type Lang } from "@/lib/i18n";
import { ArrowDownIcon, ShieldIcon, TrashIcon } from "@/components/icons";
import { consentErrorText } from "./error-copy";

/**
 * Settings > Your data, for a student's own account (/api/me/data):
 *  - every student can download what Setu keeps about them;
 *  - a student who is 18 or older on record can delete their own account (name and
 *    password asked again). Under 18, a parent deletes it from their parent page, so the
 *    card says that instead.
 * Not shown during an admin's "view as student" preview (that is not a student account).
 */

const COPY: Record<Lang, Record<string, string>> = {
  en: {
    title: "Your data",
    body: "Download a copy of everything Setu keeps about you, as a JSON file.",
    download: "Download my data (JSON)",
    minor: "If you want your account deleted, ask your parent: they can do it from their parent page.",
    del: "Delete my account",
    delConfirm: "This permanently deletes your account and progress. It can't be undone. Type {name} and your password to confirm.",
    nameLabel: "Type {name} to confirm",
    password: "Your password",
    delGo: "Delete for good",
    cancel: "Cancel",
    tryAgain: "That didn't work. Try again in a moment.",
    privacy: "Privacy notice",
  },
  hi: {
    title: "तुम्हारा डेटा",
    body: "सेतु तुम्हारे बारे में जो कुछ रखता है, उसकी एक कॉपी JSON फ़ाइल के रूप में डाउनलोड करो।",
    download: "मेरा डेटा डाउनलोड करें (JSON)",
    minor: "अगर तुम अपना खाता डिलीट करवाना चाहते हो, तो अपने माता-पिता से कहो: वे अपने पैरेंट पेज से यह कर सकते हैं।",
    del: "मेरा खाता डिलीट करें",
    delConfirm: "इससे तुम्हारा खाता और प्रगति हमेशा के लिए डिलीट हो जाएँगे। इसे वापस नहीं किया जा सकता। पुष्टि के लिए {name} और अपना पासवर्ड लिखो।",
    nameLabel: "पुष्टि के लिए {name} लिखो",
    password: "तुम्हारा पासवर्ड",
    delGo: "हमेशा के लिए डिलीट करें",
    cancel: "रद्द करें",
    tryAgain: "यह नहीं हुआ। थोड़ी देर में फिर कोशिश करो।",
    privacy: "गोपनीयता सूचना",
  },
};

export function MyDataSettings() {
  const { user } = useSetu();
  const { lang } = useLanguage();
  const c = COPY[lang] ?? COPY.en;
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const nameInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) nameInput.current?.focus();
  }, [open]);

  if (!user || (user.role ?? "student") !== "student") return null;
  const first = (user.name ?? "").trim().split(/\s+/)[0] ?? "";
  // Absent consent view means nothing is held back (an adult); "not-needed" says so too.
  const adult = !user.consent || user.consent.status === "not-needed";

  async function remove() {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/me/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ confirmName: typed.trim(), password }),
    }).catch(() => null);
    const d = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (!res || !res.ok) return setError(consentErrorText(d, lang, c.tryAgain));
    window.location.href = "/";
  }

  return (
    <section className="glass space-y-3 p-6" aria-labelledby="my-data-title">
      <div className="flex items-center gap-2">
        <ShieldIcon className="h-[18px] w-[18px] shrink-0 text-gray-500" />
        <h2 id="my-data-title" className="t-h2">
          {c.title}
        </h2>
      </div>
      <p className="t-meta">{c.body}</p>
      <div className="flex flex-wrap gap-2">
        <a href="/api/me/data" download className="btn-secondary">
          <ArrowDownIcon className="h-4 w-4" />
          {c.download}
        </a>
        {adult && first && (
          <button type="button" className="btn-secondary text-coral-300" onClick={() => setOpen(true)} aria-expanded={open}>
            <TrashIcon className="h-4 w-4" />
            {c.del}
          </button>
        )}
      </div>
      {!adult && <p className="t-meta">{c.minor}</p>}

      {adult && open && (
        <div className="glass-sunken space-y-3 rounded-[var(--radius-control)] p-4" role="alertdialog" aria-label={c.del} aria-describedby="my-data-del-q">
          <p id="my-data-del-q" className="text-sm text-gray-200">
            {c.delConfirm.replaceAll("{name}", first)}
          </p>
          <input
            ref={nameInput}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder={first}
            aria-label={c.nameLabel.replace("{name}", first)}
            autoComplete="off"
            className="field max-w-[240px]"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-label={c.password}
            placeholder={c.password}
            autoComplete="current-password"
            className="field max-w-[240px]"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setOpen(false);
                setTyped("");
                setPassword("");
                setError(null);
              }}
            >
              {c.cancel}
            </button>
            <button
              type="button"
              className="btn-danger"
              disabled={busy || !password || typed.trim().toLowerCase() !== first.toLowerCase()}
              onClick={remove}
            >
              {c.delGo}
            </button>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-coral-300">
          {error}
        </p>
      )}
      <Link href="/privacy" className="btn-text -ml-1 inline-flex">
        {c.privacy}
      </Link>
    </section>
  );
}
