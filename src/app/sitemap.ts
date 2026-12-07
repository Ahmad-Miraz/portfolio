import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { siteUrl } from "@/lib/site";

/**
 * `new Date()` is a non-prerenderable value, so under Cache Components this
 * route would otherwise be generated on every request. `'use cache'` +
 * `cacheLife('max')` keeps `/sitemap.xml` static and refreshes it in the
 * background roughly monthly.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/cv`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
