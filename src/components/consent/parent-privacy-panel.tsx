"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage, type Lang } from "@/lib/i18n";
import { ArrowDownIcon, CheckIcon, InfoIcon, ShieldIcon, TrashIcon } from "@/components/icons";
import { CONSENT_RESUME_KEY, OPTIONAL_FEATURES, formatCode, normaliseCode, type OptionalFeature } from "@/lib/consent-shared";
import { FEATURE_COPY } from "./feature-copy";
import { BirthFields } from "./consent-card";
import { consentErrorText } from "./error-copy";

/**
 * The parent's privacy controls for one linked child (src/lib/consent.ts): the consent
 * record, the optional-feature switches, Download data, Withdraw, Delete account, and
 * correcting the birth month and year. Also: a code box for a child who isn't linked
 * yet, and the hand-back to /consent for a parent who signed in from there.
 *
 * A student who is 18 or older manages their own data: the panel then offers nothing
 * but that explanation (the server refuses export and delete too).
 */

const COPY: Record<Lang, Record<string, string>> = {
  en: {
    title: "Privacy and consent",
    pending: "{name} is waiting for your yes. Until then Setu keeps only their account and learning progress, and the extras stay off.",
    sayYes: "Say yes to Setu",
    sayYesAgain: "Say yes again",
    withdrawn: "You withdrew your yes on {date}. The extras are off; lessons and progress continue.",
    given: "You said yes on {date} (notice version {v}).",
    notNeeded: "{name} is 18 or older and manages their own data from their own account.",
    ageNeeded: "{name} hasn't told Setu their birth month and year yet. You can say yes for them now.",
    outdated: "Setu updated its Privacy notice (version {v}). Please read it and confirm your yes. Until you do, what you already switched on stays as it is.",
    review: "Review and confirm",
    awaitingEmail: "Setu sent a confirmation link to your parent account's email address. Your yes counts once you open it.",
    features: "What's switched on",
    saved: "Saved",
    download: "Download data (JSON)",
    withdraw: "Withdraw my yes",
    withdrawConfirm: "Withdraw your yes? The extras switch off at once. Lessons and progress stay.",
    withdrawGo: "Withdraw",
    cancel: "Cancel",
    del: "Delete {name}'s account",
    delConfirm: "This permanently deletes {name}'s account and progress. It can't be undone. Type {name} to confirm.",
    delLabel: "Type {name} to confirm",
    delGo: "Delete for good",
    deleted: "The account was deleted.",
    tryAgain: "That didn't work. Try again in a moment.",
    birthTitle: "Correct {name}'s birth month and year",
    birthHelp: "Only the month and year are kept. Setu uses them to know whether a parent's yes is needed.",
    birthSave: "Save birth month and year",
    birthSaved: "Birth month and year saved.",
    codeTitle: "Have a code from your child?",
    codeHelp: "If your child showed you an Setu code, enter it to say yes for them.",
    codeGo: "Continue",
    badCode: "That doesn't look like a code. It has 8 letters and numbers.",
    privacyLink: "Privacy notice",
  },
  hi: {
    title: "गोपनीयता और सहमति",
    pending: "{name} आपकी हाँ का इंतज़ार कर रहे हैं। तब तक सेतु केवल उनका खाता और पढ़ाई की प्रगति रखता है, और अतिरिक्त सुविधाएँ बंद रहती हैं।",
    sayYes: "सेतु को हाँ कहें",
    sayYesAgain: "फिर से हाँ कहें",
    withdrawn: "आपने {date} को अपनी हाँ वापस ली। अतिरिक्त सुविधाएँ बंद हैं; पाठ और प्रगति जारी हैं।",
    given: "आपने {date} को हाँ कहा (सूचना संस्करण {v})।",
    notNeeded: "{name} 18 साल या उससे बड़े हैं और अपने डेटा को अपने खाते से ख़ुद संभालते हैं।",
    ageNeeded: "{name} ने अभी सेतु को अपने जन्म का महीना और साल नहीं बताया है। आप अभी उनके लिए हाँ कह सकते हैं।",
    outdated: "सेतु ने अपनी गोपनीयता सूचना बदली है (संस्करण {v})। कृपया उसे पढ़कर अपनी हाँ की पुष्टि करें। तब तक, आपने जो चालू किया है वह वैसा ही रहेगा।",
    review: "देखें और पुष्टि करें",
    awaitingEmail: "सेतु ने आपके पैरेंट खाते के ईमेल पते पर पुष्टि का लिंक भेजा है। लिंक खोलते ही आपकी हाँ गिनी जाएगी।",
    features: "क्या चालू है",
    saved: "सेव हो गया",
    download: "डेटा डाउनलोड करें (JSON)",
    withdraw: "मेरी हाँ वापस लें",
    withdrawConfirm: "अपनी हाँ वापस लें? अतिरिक्त सुविधाएँ तुरंत बंद हो जाएँगी। पाठ और प्रगति बनी रहेगी।",
    withdrawGo: "वापस लें",
    cancel: "रद्द करें",
    del: "{name} का खाता डिलीट करें",
    delConfirm: "इससे {name} का खाता और प्रगति हमेशा के लिए डिलीट हो जाएँगे। इसे वापस नहीं किया जा सकता। पुष्टि के लिए {name} लिखें।",
    delLabel: "पुष्टि के लिए {name} लिखें",
    delGo: "हमेशा के लिए डिलीट करें",
    deleted: "खाता डिलीट हो गया।",
    tryAgain: "यह नहीं हुआ। थोड़ी देर में फिर कोशिश करें।",
    birthTitle: "{name} के जन्म का महीना और साल ठीक करें",
    birthHelp: "केवल महीना और साल रखे जाते हैं। सेतु इनसे जानता है कि माता-पिता की हाँ ज़रूरी है या नहीं।",
    birthSave: "जन्म का महीना और साल सेव करें",
    birthSaved: "जन्म का महीना और साल सेव हो गए।",
    codeTitle: "क्या आपके बच्चे ने आपको कोड दिया है?",
    codeHelp: "अगर आपके बच्चे ने आपको सेतु कोड दिखाया है, तो उनके लिए हाँ कहने के लिए उसे लिखें।",
    codeGo: "आगे बढ़ें",
    badCode: "यह कोड जैसा नहीं लगता। इसमें 8 अक्षर और अंक होते हैं।",
    privacyLink: "गोपनीयता सूचना",
  },
};

function useCopy() {
  const { lang } = useLanguage();
  return { c: COPY[lang] ?? COPY.en, lang };
}

/** A signed-out parent who started on /consent goes back there after signing in. */
export function ConsentResume() {
  const router = useRouter();
  useEffect(() => {
    try {
      const to = sessionStorage.getItem(CONSENT_RESUME_KEY);
      if (to && /^\/consent\?(code|t|child)=[\w%.-]{1,200}$/.test(to)) {
        sessionStorage.removeItem(CONSENT_RESUME_KEY);
        router.replace(to);
      }
    } catch {
      /* ignore */
    }
  }, [router]);
  return null;
}

/** "Have a code from your child?": goes to /consent with it. */
export function ConsentCodeEntry({ className = "" }: { className?: string }) {
  const { c } = useCopy();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      className={`glass space-y-2 p-5 ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        const n = normaliseCode(code);
        if (!n) return setError(c.badCode);
        router.push(`/consent?code=${encodeURIComponent(formatCode(n))}`);
      }}
    >
      <label htmlFor="parent-consent-code" className="t-h3 block">
        {c.codeTitle}
      </label>
      <p id="parent-consent-code-help" className="t-meta">
        {c.codeHelp}
      </p>
      <div className="flex flex-wrap gap-2">
        <input
          id="parent-consent-code"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (error) setError(null);
          }}
          placeholder="K7M2-Q9XD"
          autoComplete="off"
          aria-describedby={error ? "parent-consent-code-help parent-consent-code-error" : "parent-consent-code-help"}
          aria-invalid={!!error}
          className="field min-w-0 max-w-[220px] flex-1 font-mono tracking-[0.1em]"
        />
        <button type="submit" className="btn-secondary">
          {c.codeGo}
        </button>
      </div>
      {error && (
        <p id="parent-consent-code-error" role="alert" className="text-sm text-coral-300">
          {error}
        </p>
      )}
    </form>
  );
}

type Info = {
  child: { firstName: string };
  status: "not-needed" | "age-needed" | "pending" | "given" | "withdrawn";
  choices: Record<OptionalFeature, boolean>;
  record: { givenAt: number | null; noticeVersion: string | null; withdrawnAt: number | null } | null;
  noticeVersion?: string;
  outdated?: boolean;
  awaitingEmail?: boolean;
};

export function ParentPrivacyPanel({ childId, onDeleted }: { childId: string; onDeleted: () => void }) {
  const { c, lang } = useCopy();
  const fc = FEATURE_COPY[lang] ?? FEATURE_COPY.en;
  const [info, setInfo] = useState<Info | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [confirm, setConfirm] = useState<"" | "withdraw" | "delete">("");
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [birthOpen, setBirthOpen] = useState(false);
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [birthSaved, setBirthSaved] = useState(false);
  const withdrawFirst = useRef<HTMLButtonElement>(null);
  const deleteInput = useRef<HTMLInputElement>(null);
  const errText = useCallback((d: unknown) => consentErrorText(d, lang, c.tryAgain), [lang, c.tryAgain]);

  const load = useCallback(async () => {
    const res = await fetch(`/api/consent/parent?childId=${encodeURIComponent(childId)}`, { cache: "no-store" }).catch(() => null);
    const d = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) setInfo(d as Info);
    else setError(errText(d));
  }, [childId, errText]);

  useEffect(() => {
    setInfo(null);
    setConfirm("");
    setTyped("");
    setError(null);
    load();
  }, [load]);

  // A confirm block takes focus when it opens, so keyboard and screen-reader users
  // land in it (and hear its question through aria-describedby).
  useEffect(() => {
    if (confirm === "withdraw") withdrawFirst.current?.focus();
    if (confirm === "delete") deleteInput.current?.focus();
  }, [confirm]);

  async function post(body: Record<string, unknown>): Promise<boolean> {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/consent/parent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ childId, ...body }),
    }).catch(() => null);
    const d = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (!res || !res.ok) {
      setError(errText(d));
      return false;
    }
    setInfo(d as Info);
    return true;
  }

  async function toggle(f: OptionalFeature, on: boolean) {
    if (!info) return;
    setInfo({ ...info, choices: { ...info.choices, [f]: on } });
    if (await post({ action: "features", features: { [f]: on } })) {
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } else load();
  }

  async function saveBirth() {
    if (!month || !year) return setError(consentErrorText({ code: "bad-birth" }, lang, c.tryAgain));
    if (await post({ action: "birth", birthMonth: Number(month), birthYear: Number(year) })) {
      setBirthSaved(true);
      setBirthOpen(false);
      setTimeout(() => setBirthSaved(false), 2500);
    }
  }

  async function deleteAccount() {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/parent/child-data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ childId, confirmName: typed.trim() }),
    }).catch(() => null);
    const d = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (!res || !res.ok) return setError(errText(d));
    onDeleted();
  }

  if (!info)
    return error ? (
      <p role="alert" className="text-sm text-coral-300">
        {error}
      </p>
    ) : null;
  const name = info.child.firstName;
  const adult = info.status === "not-needed";
  const fmt = (ts: number | null) => (ts ? new Date(ts).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" }) : "");
  const consentHref = `/consent?child=${encodeURIComponent(childId)}`;

  return (
    <section className="glass space-y-4 p-5" aria-labelledby={`privacy-${childId}`}>
      <div className="flex items-center gap-2.5">
        <ShieldIcon className="h-5 w-5 shrink-0 text-royal-300" />
        <h2 id={`privacy-${childId}`} className="t-h2">
          {c.title}
        </h2>
      </div>

      {info.status === "given" && info.record ? (
        <p className="t-body">{c.given.replace("{date}", fmt(info.record.givenAt)).replace("{v}", info.record.noticeVersion ?? "")}</p>
      ) : info.status === "withdrawn" ? (
        <p className="t-body">{c.withdrawn.replace("{date}", fmt(info.record?.withdrawnAt ?? null))}</p>
      ) : adult ? (
        <p className="t-body">{c.notNeeded.replace("{name}", name)}</p>
      ) : (
        <p className="t-body">{(info.status === "age-needed" ? c.ageNeeded : c.pending).replace("{name}", name)}</p>
      )}

      {info.outdated && (
        <div className="glass-sunken flex items-start gap-3 rounded-[var(--radius-control)] p-4">
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-royal-300" />
          <div className="min-w-0 space-y-2">
            <p className="text-sm text-gray-200">{c.outdated.replace("{v}", info.noticeVersion ?? "")}</p>
            <Link href={consentHref} className="btn-primary btn-sm">
              {c.review}
            </Link>
          </div>
        </div>
      )}

      {info.awaitingEmail && info.status !== "given" && (
        <p role="status" className="flex items-start gap-2 text-sm text-gray-300">
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-royal-300" />
          {c.awaitingEmail}
        </p>
      )}

      {(info.status === "pending" || info.status === "age-needed" || info.status === "withdrawn") && (
        <Link href={consentHref} className="btn-primary">
          {info.status === "withdrawn" ? c.sayYesAgain : c.sayYes}
        </Link>
      )}

      {info.status === "given" && (
        <div>
          <div className="flex items-center gap-2">
            <h3 className="t-label">{c.features}</h3>
            {saved && (
              <span role="status" className="flex items-center gap-1 text-xs text-mint-300">
                <CheckIcon className="h-3.5 w-3.5" />
                {c.saved}
              </span>
            )}
          </div>
          <ul className="row-list mt-2 border-y border-[var(--hairline)]">
            {OPTIONAL_FEATURES.map((f) => (
              <li key={f}>
                <label className="flex min-h-12 cursor-pointer items-start gap-3 py-3">
                  <input
                    type="checkbox"
                    checked={info.choices[f] !== false}
                    disabled={busy}
                    onChange={(e) => toggle(f, e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-white">{fc[f].label}</span>
                    <span className="t-meta block">{fc[f].body}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!adult && (
        <div className="flex flex-wrap gap-2">
          <a href={`/api/parent/child-data?childId=${encodeURIComponent(childId)}`} download className="btn-secondary">
            <ArrowDownIcon className="h-4 w-4" />
            {c.download}
          </a>
          {info.status === "given" && (
            <button type="button" className="btn-secondary" onClick={() => setConfirm("withdraw")} aria-expanded={confirm === "withdraw"}>
              {c.withdraw}
            </button>
          )}
          <button type="button" className="btn-secondary text-coral-300" onClick={() => setConfirm("delete")} aria-expanded={confirm === "delete"}>
            <TrashIcon className="h-4 w-4" />
            {c.del.replace("{name}", name)}
          </button>
        </div>
      )}

      {confirm === "withdraw" && (
        <div
          className="glass-sunken space-y-3 rounded-[var(--radius-control)] p-4"
          role="alertdialog"
          aria-label={c.withdraw}
          aria-describedby={`withdraw-q-${childId}`}
        >
          <p id={`withdraw-q-${childId}`} className="text-sm text-gray-200">
            {c.withdrawConfirm}
          </p>
          <div className="flex flex-wrap gap-2">
            <button ref={withdrawFirst} type="button" className="btn-secondary" onClick={() => setConfirm("")}>
              {c.cancel}
            </button>
            <button
              type="button"
              className="btn-danger"
              disabled={busy}
              onClick={async () => {
                if (await post({ action: "withdraw" })) setConfirm("");
              }}
            >
              {c.withdrawGo}
            </button>
          </div>
        </div>
      )}

      {confirm === "delete" && (
        <div
          className="glass-sunken space-y-3 rounded-[var(--radius-control)] p-4"
          role="alertdialog"
          aria-label={c.del.replace("{name}", name)}
          aria-describedby={`delete-q-${childId}`}
        >
          <p id={`delete-q-${childId}`} className="text-sm text-gray-200">
            {c.delConfirm.replaceAll("{name}", name)}
          </p>
          <input
            ref={deleteInput}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder={name}
            aria-label={c.delLabel.replace("{name}", name)}
            className="field max-w-[240px]"
            autoComplete="off"
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-secondary" onClick={() => setConfirm("")}>
              {c.cancel}
            </button>
            <button type="button" className="btn-danger" disabled={busy || typed.trim().toLowerCase() !== name.toLowerCase()} onClick={deleteAccount}>
              {c.delGo}
            </button>
          </div>
        </div>
      )}

      {!adult && (
        <div>
          {birthSaved && (
            <p role="status" className="mb-2 flex items-center gap-1.5 text-sm text-mint-300">
              <CheckIcon className="h-4 w-4 shrink-0" />
              {c.birthSaved}
            </p>
          )}
          {!birthOpen ? (
            <button type="button" className="btn-text -ml-1" onClick={() => setBirthOpen(true)} aria-expanded={false}>
              {c.birthTitle.replace("{name}", name)}
            </button>
          ) : (
            <div className="glass-sunken space-y-3 rounded-[var(--radius-control)] p-4">
              <h3 className="t-label">{c.birthTitle.replace("{name}", name)}</h3>
              <p className="t-meta">{c.birthHelp}</p>
              <BirthFields month={month} year={year} onMonth={setMonth} onYear={setYear} idPrefix={`parent-birth-${childId}`} className="max-w-sm" />
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn-secondary" onClick={() => setBirthOpen(false)}>
                  {c.cancel}
                </button>
                <button type="button" className="btn-primary" disabled={busy} onClick={saveBirth}>
                  {c.birthSave}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-coral-300">
          {error}
        </p>
      )}
      <Link href="/privacy" className="btn-text -ml-1 inline-flex">
        {c.privacyLink}
      </Link>
    </section>
  );
}
