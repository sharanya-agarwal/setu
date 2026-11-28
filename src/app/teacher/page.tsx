"use client";

import { useEffect, useState } from "react";
import { useSetu } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { EmptyState } from "@/components/ui";
import { UsersIcon } from "@/components/icons";
import { TeacherWordBridgeCard } from "@/components/word-bridge/teacher-word-bridge-card";
import { GentleLook } from "@/components/teacher/gentle-look";
import { SchoolClosedCard } from "@/components/teacher/school-closed-card";

interface StudentLine {
  id: string;
  name: string;
  grade: string;
  demo: boolean;
  daysSinceActive: number | null;
  lessonsDone: number;
  accuracy: number | null;
  attempts: number;
}
interface ClassView {
  id: string;
  name: string;
  demo: boolean;
  students: StudentLine[];
}

/** The teacher's home: their class, one row per child, quietest first. */
export default function TeacherPage() {
  const { user } = useSetu();
  const t = useT();
  const [classes, setClasses] = useState<ClassView[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/teacher/class", { cache: "no-store" })
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d?.error || "error");
        setClasses(d.classes ?? []);
      })
      .catch((e: Error) => setError(e.message));
  }, []);

  if (user && user.role !== "educator")
    return <EmptyState title={t("teacher.onlyTitle", "For teachers")} body={t("teacher.onlyBody", "This page is for teacher accounts.")} />;
  if (error) return <EmptyState title={t("teacher.errorTitle", "Couldn't load your class")} body={error} />;
  if (!classes) return <p className="t-meta">{t("common.loading", "Loading…")}</p>;
  if (classes.length === 0)
    return (
      <EmptyState
        icon={<UsersIcon className="h-6 w-6" />}
        title={t("teacher.noClassTitle", "No class yet")}
        body={t("teacher.noClassBody", "Run npm run seed:demo to create the demo class, or ask for a class to be set up.")}
      />
    );

  return (
    <div className="max-w-[960px] space-y-10">
      <TeacherWordBridgeCard />
      <SchoolClosedCard />
      {classes.map((k) => {
        const rows = [...k.students].sort((a, b) => (b.daysSinceActive ?? 999) - (a.daysSinceActive ?? 999));
        return (
          <section key={k.id} aria-labelledby={`class-${k.id}`}>
            <h1 id={`class-${k.id}`} className="t-h1">
              {k.name}
            </h1>
            <p className="t-meta mt-1.5">
              {t("teacher.childrenCount", "{n} children").replace("{n}", String(k.students.length))}
              {k.demo && <> · {t("teacher.demoNote", "Demo class: every name and number here is made up.")}</>}
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="t-label border-b border-[var(--hairline)]">
                  <tr>
                    <th className="py-2 pr-3 font-medium">{t("teacher.colName", "Child")}</th>
                    <th className="py-2 pr-3 font-medium">{t("teacher.colGrade", "Class")}</th>
                    <th className="py-2 pr-3 font-medium">{t("teacher.colLast", "Last studied")}</th>
                    <th className="py-2 pr-3 font-medium">{t("teacher.colLessons", "Lessons done")}</th>
                    <th className="py-2 font-medium">{t("teacher.colAccuracy", "Correct answers")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((s) => (
                    <tr key={s.id} className="border-b border-[var(--hairline)]">
                      <td className="py-2.5 pr-3 font-medium text-white">{s.name}</td>
                      <td className="py-2.5 pr-3 text-gray-300">{s.grade}</td>
                      <td className={`py-2.5 pr-3 ${s.daysSinceActive !== null && s.daysSinceActive >= 7 ? "font-medium text-gold-300" : "text-gray-300"}`}>
                        {s.daysSinceActive === null
                          ? t("teacher.never", "Not yet")
                          : s.daysSinceActive === 0
                            ? t("teacher.today", "Today")
                            : t("teacher.daysAgo", "{n} days ago").replace("{n}", String(s.daysSinceActive))}
                      </td>
                      <td className="tabular py-2.5 pr-3 text-gray-300">{s.lessonsDone}</td>
                      <td className="tabular py-2.5 text-gray-300">
                        {s.accuracy === null ? "–" : `${s.accuracy}% (${s.attempts})`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
      {/* Teacher-only reading notes (4.3). Prototype on demo data. */}
      <GentleLook />
    </div>
  );
}
