"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GlassCard, SectionTitle } from "@/components/ui";
import { useSetu } from "@/lib/store";
import { useT } from "@/lib/i18n";

const inputCls =
  "field mt-1.5";

/**
 * Settings, "Password and sign-in": change the password (needs the current one) and
 * sign out of every device. Both end every other session on the server
 * (src/app/api/auth/password, src/app/api/auth/sessions).
 */
export function AccountSecurity() {
  const t = useT();
  const router = useRouter();
  const { logout } = useSetu();
  const [devices, setDevices] = useState<number | null>(null);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [busy, setBusy] = useState<"pw" | "all" | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmAll, setConfirmAll] = useState(false);

  useEffect(() => {
    fetch("/api/auth/sessions", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => typeof d.devices === "number" && setDevices(d.devices))
      .catch(() => {});
  }, []);

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    if (!current || !next) return;
    setBusy("pw");
    setMsg(null);
    try {
      const res = await fetch("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ current, next }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || d.error) {
        setMsg({ ok: false, text: d.error ?? t("security.failed", "That didn't work. Please try again.") });
        return;
      }
      setCurrent("");
      setNext("");
      setDevices(1);
      setMsg({ ok: true, text: t("security.changed", "Password changed. Every other device has been signed out.") });
    } catch {
      setMsg({ ok: false, text: t("security.failed", "That didn't work. Please try again.") });
    } finally {
      setBusy(null);
    }
  }

  async function signOutEverywhere() {
    setBusy("all");
    try {
      await fetch("/api/auth/sessions", { method: "DELETE" });
    } catch {
      /* the cookie may already be gone; either way, go to sign-in */
    }
    // Clears this browser's copy of the account too.
    await logout();
    router.replace("/login");
  }

  return (
    <GlassCard className="space-y-4 p-6">
      <SectionTitle>{t("security.title", "Password and sign-in")}</SectionTitle>

      <form onSubmit={changePassword} className="space-y-3">
        <label className="block text-sm text-gray-400">
          {t("security.current", "Current password")}
          <input
            type="password"
            autoComplete="current-password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className="block text-sm text-gray-400">
          {t("security.new", "New password")}
          <input
            type="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={256}
            value={next}
            onChange={(e) => setNext(e.target.value)}
            className={inputCls}
            aria-describedby="security-rule"
          />
        </label>
        <p id="security-rule" className="text-xs text-gray-500">
          {t("security.rule", "At least 8 characters. A short phrase is easier to remember and harder to guess.")}
        </p>
        {msg && (
          <p role="status" className={`text-sm ${msg.ok ? "text-mint-300" : "text-coral-300"}`}>
            {msg.text}
          </p>
        )}
        <button type="submit" disabled={busy !== null || !current || next.length < 8} className="btn-primary">
          {busy === "pw" ? t("security.saving", "Changing…") : t("security.change", "Change password")}
        </button>
      </form>

      <div className="space-y-2 border-t border-[var(--hairline)] pt-4">
        <p className="text-sm text-gray-400">
          {devices !== null && devices > 1
            ? t("security.devicesMany", "You are signed in on {n} devices or browsers.").replace("{n}", String(devices))
            : t("security.devicesOne", "Signed in somewhere you don't recognise? Sign out everywhere, then sign back in here.")}
        </p>
        {confirmAll ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-300">{t("security.confirm", "Sign out of every device, this one too?")}</span>
            <button onClick={signOutEverywhere} disabled={busy !== null} className="btn-primary min-h-11 !px-4 text-sm">
              {busy === "all" ? t("security.signingOut", "Signing out…") : t("security.yes", "Yes, sign out everywhere")}
            </button>
            <button onClick={() => setConfirmAll(false)} className="btn-ghost min-h-11 !px-4 text-sm">
              {t("common.cancel", "Cancel")}
            </button>
          </div>
        ) : (
          <button onClick={() => setConfirmAll(true)} className="btn-ghost min-h-11 !px-4 text-sm">
            {t("security.everywhere", "Sign out everywhere")}
          </button>
        )}
      </div>
    </GlassCard>
  );
}
