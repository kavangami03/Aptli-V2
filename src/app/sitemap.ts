import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { launchPages, site } from "@/lib/site";

/**
 * Built from launchPages in src/lib/site.ts. Uses a fixed date (site.lastUpdated), never new Date() (Cache Components).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return launchPages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: site.lastUpdated,
    changeFrequency: p.path === "/" ? "weekly" : "monthly",
    priority: p.priority,
  }));
}
