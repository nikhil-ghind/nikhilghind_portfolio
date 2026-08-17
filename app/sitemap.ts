import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { caseStudies } from "@/content/work";

/** Generated from the content files, so it can't drift like the old static XML. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, "");
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/resume`, priority: 0.8 },
    ...caseStudies.map((c) => ({
      url: `${base}/work/${c.slug}`,
      priority: 0.7,
    })),
  ];
}
