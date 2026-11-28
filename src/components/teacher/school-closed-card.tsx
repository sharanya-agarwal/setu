"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PhoneCall, School, Smartphone } from "lucide-react";
import { useRT } from "@/lib/reach-i18n";
import { NOT_REACHED_DAYS } from "@/lib/levels";
import type { RosterClass } from "@/lib/reach";

/**
 * Teacher home: "When school stops". How many children nobody has reached in 7+ days,
 * and the way into the class view, the School-closed kit and the SMS simulator.
 */
export function SchoolClosedCard() {
  const r = useRT();
  const [names, setNames] = useState<string[] | null>(null);

  useEffect(() => {
    fetch("/api/teacher/roster", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { classes: [] }))
      .then((d: { classes?: RosterClass[] }) => setNames((d.classes ?? []).flatMap((k) => k.children.filter((c) => c.notReached).map((c) => c.name))))
      .catch(() => setNames(null));
  }, []);

  return (
    <section className="glass rounded-[14px] p-4 sm:p-5" aria-labelledby="school-closed-card">
      <div className="flex items-center gap-2">
        <School className="h-5 w-5 text-gray-300" aria-hidden />
        <h2 id="school-closed-card" className="t-h2">
          {r("home.closedTitle", "When school stops")}
        </h2>
      </div>
      <p className="t-meta mt-1">
        {r("home.closedBody", "See who has not been reached, log calls, and send each level group one SMS and a call script in the parents' language (sending is simulated).")}
      </p>
      {names && (
        <p className={`mt-3 text-sm font-medium ${names.length ? "text-gold-300" : "text-gray-300"}`}>
          {names.length
            ? r("home.notReached", "Not reached in {d}+ days: {n} ({names})", { d: NOT_REACHED_DAYS, n: names.length, names: names.slice(0, 4).join(", ") + (names.length > 4 ? "…" : "") })
            : r("home.allReached", "Everyone has been reached in the last {d} days.", { d: NOT_REACHED_DAYS })}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <Link href="/teacher/class" className="btn-primary">
          <PhoneCall className="h-4 w-4" aria-hidden />
          {r("home.openClass", "Not reached and School-closed kit")}
        </Link>
        <Link href="/phone" className="btn-secondary">
          <Smartphone className="h-4 w-4" aria-hidden />
          {r("home.openPhone", "Basic-phone simulator")}
        </Link>
      </div>
    </section>
  );
}
