import type { Metadata } from "next";

/**
 * Not for search engines: the free practice pages link here once per lesson (with a
 * ?via= tag and a ?next= page), and those hundreds of near-identical URLs must not
 * be listed or compete with the pages that should rank. Links to it carry nofollow.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
