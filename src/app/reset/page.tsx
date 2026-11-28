"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthFrame, FormError } from "@/components/auth-frame";
import { CheckCircleIcon } from "@/components/icons";

function ResetForm() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") ?? "";

  const [checking, setChecking] = useState(true);
  const [valid, setValid] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  // Check the link before asking anyone to type a new password into it.
  useEffect(() => {
    if (!token) {
      setError("This link is missing its token.");
      setChecking(false);
      return;
    }
    fetch(`/api/auth/reset?token=${encodeURIComponent(token)}`)
      .then((r) => r.json())
      .then((d) => {
        setValid(!!d.valid);
        setName(d.name ?? "");
        if (!d.valid) setError(d.error ?? "That link isn't valid.");
      })
      .catch(() => setError("Couldn't check that link. Try again."))
      .finally(() => setChecking(false));
  }, [token]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setError("Those two passwords don't match.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const d = await res.json();
      if (!res.ok) setError(d.error ?? "Couldn't reset that password.");
      else {
        setDone(true);
        setTimeout(() => router.replace("/login"), 2200);
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  }

  if (checking)
    return (
      <AuthFrame title="Choose a new password">
        <p className="t-body" role="status">
          Checking your link…
        </p>
      </AuthFrame>
    );

  if (done)
    return (
      <AuthFrame title="Password changed">
        <p className="flex gap-2.5 text-[0.875rem] leading-relaxed text-gray-200" role="status">
          <CheckCircleIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-mint-300" />
          <span>You&apos;ve been signed out everywhere else. Taking you to the log in page…</span>
        </p>
      </AuthFrame>
    );

  if (!valid)
    return (
      <AuthFrame title="This link doesn't work" topAction={LOGIN_LINK}>
        <div className="space-y-4">
          {error && <FormError>{error}</FormError>}
          <Link href="/forgot" className="btn-primary min-h-11 w-full">
            Get a new link
          </Link>
        </div>
      </AuthFrame>
    );

  return (
    <AuthFrame title="Choose a new password" intro={name ? `Signing back in as ${name}.` : "Almost done."} topAction={LOGIN_LINK}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="reset-password" className="t-label block">
            New password
          </label>
          <input
            id="reset-password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby="reset-help"
            className="field mt-1.5"
          />
          <p id="reset-help" className="t-meta mt-1.5">
            At least 8 characters.
          </p>
        </div>
        <div>
          <label htmlFor="reset-confirm" className="t-label block">
            Type it again
          </label>
          <input
            id="reset-confirm"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="field mt-1.5"
          />
        </div>
        {error && <FormError>{error}</FormError>}
        <button type="submit" disabled={busy} className="btn-primary min-h-11 w-full">
          {busy ? "Saving…" : "Set new password"}
        </button>
      </form>
    </AuthFrame>
  );
}

const LOGIN_LINK = (
  <Link href="/login" className="btn-text min-h-11 text-[var(--c-sky-link)]">
    Log in
  </Link>
);

export default function ResetPage() {
  return (
    <Suspense
      fallback={
        <AuthFrame title="Choose a new password">
          <p className="t-body">Loading…</p>
        </AuthFrame>
      }
    >
      <ResetForm />
    </Suspense>
  );
}
