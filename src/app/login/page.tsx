"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthFrame, FormError } from "@/components/auth-frame";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Login failed. Try again?");
        setBusy(false);
        return;
      }
      window.location.href = "/";
    } catch {
      setError("Couldn't reach the server. Is the app running?");
      setBusy(false);
    }
  }

  return (
    <AuthFrame
      title="Welcome back"
      intro="Log in to pick up where you left off."
      topAction={
        <Link href="/signup" className="btn-text min-h-11 text-[var(--c-sky-link)]">
          Create account
        </Link>
      }
      below={
        <p>
          New to Setu?{" "}
          <Link href="/signup" className="font-medium text-royal-300 underline-offset-2 hover:underline">
            Create your free account
          </Link>
          <br />
          {/* A family phone a parent or teacher set up: children tap their name, no password. */}
          <Link href="/who" className="font-medium text-royal-300 underline-offset-2 hover:underline">
            Shared family phone? Who is learning
          </Link>
        </p>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="t-label block">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="field mt-1.5"
          />
        </div>
        <div>
          <div className="-mt-2.5 flex items-center justify-between gap-3">
            <label htmlFor="login-password" className="t-label block">
              Password
            </label>
            <Link href="/forgot" className="inline-flex min-h-11 items-center text-[0.78125rem] font-medium text-royal-300 underline-offset-2 hover:underline">
              Forgot your password?
            </Link>
          </div>
          <input
            id="login-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="field"
          />
        </div>
        {error && <FormError>{error}</FormError>}
        <button type="submit" disabled={busy} className="btn-primary min-h-11 w-full">
          {busy ? "Logging in…" : "Log in"}
        </button>
      </form>
    </AuthFrame>
  );
}
