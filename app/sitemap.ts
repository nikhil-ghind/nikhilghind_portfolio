import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { selectedWork } from "@/content/work";

/** Generated from the content files, so it can't drift like a static XML file. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, "");
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/resume`, priority: 0.8 },
    ...selectedWork.map((c) => ({
      url: `${base}/work/${c.slug}`,
      priority: 0.7,
    })),
  ];
}
