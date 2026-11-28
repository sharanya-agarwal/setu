import type { MetadataRoute } from "next";

/** A prototype with children's data in it: nothing is offered to search engines. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: ["/"] }] };
}
