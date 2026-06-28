import type { MetadataRoute } from "next";
import { site, nav } from "@/data/site";
import { researchAreas } from "@/data/research";

// Static export requires this to be fully resolvable at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = ["", ...nav.map((n) => n.href)].map((href) => ({
    url: `${base}${href}`,
    lastModified: now,
  }));

  const researchRoutes = researchAreas.map((a) => ({
    url: `${base}/research/${a.slug}`,
    lastModified: now,
  }));

  // Blog routes are temporarily disabled. To restore, re-add:
  //   const blogRoutes = getPostSlugs().map((slug) => ({
  //     url: `${base}/blog/${slug}`, lastModified: now,
  //   }));
  return [...staticRoutes, ...researchRoutes];
}
