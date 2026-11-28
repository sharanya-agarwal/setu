"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthFrame } from "@/components/auth-frame";
import { CheckCircleIcon } from "@/components/icons";

export default function ForgotPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const d = await res.json();
      setMessage(d.message ?? "If an account exists for that email, a reset link is on its way.");
    } catch {
      setMessage("Something went wrong. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthFrame
      title="Forgot your password?"
      intro="Type the email you signed up with and we'll send a link to set a new one."
      topAction={
        <Link href="/login" className="btn-text min-h-11 text-[var(--c-sky-link)]">
          Log in
        </Link>
      }
      below={
        <p>
          Remembered it?{" "}
          <Link href="/login" className="font-medium text-royal-300 underline-offset-2 hover:underline">
            Back to log in
          </Link>
        </p>
      }
    >
      {message ? (
        <div className="space-y-3">
          <p role="status" className="flex gap-2.5 text-[0.875rem] leading-relaxed text-gray-200">
            <CheckCircleIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-mint-300" />
            <span>{message}</span>
          </p>
          <p className="t-meta">
            Nothing arriving? This prototype may not have email set up. Ask your teacher to help you reset it.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label htmlFor="forgot-email" className="t-label block">
              Email
            </label>
            <input
              id="forgot-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="field mt-1.5"
            />
          </div>
          <button type="submit" disabled={busy} className="btn-primary min-h-11 w-full">
            {busy ? "Sending…" : "Send reset link"}
          </button>
        </form>
      )}
    </AuthFrame>
  );
}
