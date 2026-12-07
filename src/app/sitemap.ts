import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * Bump this when the CV content changes. Using a fixed date instead of
 * `new Date()` keeps the sitemap prerenderable in both build modes — with
 * Cache Components (Vercel) *and* a plain static export (GitHub Pages), where
 * `'use cache'` is unavailable.
 */
const LAST_MODIFIED = "2026-12-07";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/cv`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
