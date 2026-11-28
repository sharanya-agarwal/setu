import type { Metadata } from "next";
import { LegalPage } from "@/components/consent/legal-page";

export const metadata: Metadata = {
  title: "Terms of use · Setu",
  description: "The rules for using Setu, in plain words, for parents and for students.",
};

export default function TermsPage() {
  return <LegalPage doc="terms" />;
}
