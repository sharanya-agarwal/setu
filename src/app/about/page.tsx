import type { Metadata } from "next";
import AboutSetu from "@/components/landing/about-setu";

export const metadata: Metadata = {
  title: "Setu in detail · evidence, worked example and how it works",
  description:
    "Who Setu is for, the sourced evidence behind each of its three tools, one word card traced from input to output, what is real and what is simulated, and the biggest risk.",
};

export default function AboutPage() {
  return <AboutSetu />;
}
