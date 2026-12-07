import type { NextConfig } from "next";

/**
 * Two build targets share this config:
 *
 * - Default (Vercel / `next dev`): full Next.js server — API routes, caching.
 * - `STATIC_EXPORT=1`: a fully static build for GitHub Pages, served from
 *   `/portfolio/`, with no server routes.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const turbopack = {
  rules: {
    "*.css": {
      loaders: ["@tailwindcss/turbopack"],
      as: "*.css",
    },
  },
};

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      basePath: "/portfolio",
      trailingSlash: true,
      images: { unoptimized: true },
      turbopack,
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
      experimental: {
        turbopackPluginRuntimeStrategy: "workerThreads",
      },
      turbopack,
    };

export default nextConfig;
