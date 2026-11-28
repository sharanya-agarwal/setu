import type { Metadata } from "next";
import { LegalPage } from "@/components/consent/legal-page";

export const metadata: Metadata = {
  title: "Privacy notice · Setu",
  description: "What Setu keeps about students and parents, why, who helps run Setu, how long it is kept, and how to stay in control.",
};

export default function PrivacyPage() {
  return <LegalPage doc="privacy" />;
}
