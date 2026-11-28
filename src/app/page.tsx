"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSetu } from "@/lib/store";
import StudentDashboard from "@/components/student-dashboard";
import HomePublic from "@/components/home-public";

/**
 * Root route:
 *  - signed out -> the public home page
 *  - student    -> learning dashboard
 *  - parent     -> /parent
 *  - teacher    -> /teacher
 */
export default function Home() {
  const { user, ready } = useSetu();
  const router = useRouter();

  useEffect(() => {
    if (!ready || !user) return;
    if (user.role === "parent") router.replace("/parent");
    else if (user.role === "educator") router.replace("/teacher");
  }, [ready, user, router]);

  if (!ready) return null;
  if (!user) return <HomePublic />;
  if (user.role !== "student") return null; // redirecting
  return <StudentDashboard />;
}
