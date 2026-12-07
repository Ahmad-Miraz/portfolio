/**
 * Builds a fully static version of the site for GitHub Pages.
 *
 * GitHub Pages cannot run a server, so this build:
 *   - enables `output: "export"` (see next.config.ts, keyed off STATIC_EXPORT)
 *   - serves everything from the `/portfolio/` base path
 *   - temporarily stashes server-only routes (`src/app/api`) and the metadata
 *     route handlers (`sitemap.ts`, `robots.ts`), which `output: export` rejects,
 *     then writes equivalent static files into the export
 *
 * The chatbot already runs in the browser, and the contact form falls back to
 * the visitor's mail client when NEXT_PUBLIC_STATIC_EXPORT is set.
 *
 * Usage: npm run build:static   → outputs to `out/`
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const appDir = path.join(root, "src", "app");
const outDir = path.join(root, "out");
const stashRoot = path.join(root, ".static-stash");

const SITE = "https://ahmad-miraz.github.io/portfolio";
const LAST_MODIFIED = "2026-12-07";

/** Server-only sources that are illegal in a static export. */
const STASH = [
  { from: path.join(appDir, "api"), name: "api" },
  { from: path.join(appDir, "sitemap.ts"), name: "sitemap.ts" },
  { from: path.join(appDir, "robots.ts"), name: "robots.ts" },
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.rmSync(stashRoot, { recursive: true, force: true });
fs.mkdirSync(stashRoot, { recursive: true });

const stashed = [];
for (const item of STASH) {
  if (fs.existsSync(item.from)) {
    fs.renameSync(item.from, path.join(stashRoot, item.name));
    stashed.push(item);
  }
}

let failed = false;

try {
  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    shell: true,
    env: {
      ...process.env,
      STATIC_EXPORT: "1",
      NEXT_PUBLIC_STATIC_EXPORT: "1",
      NEXT_PUBLIC_BASE_PATH: "/portfolio",
      NEXT_PUBLIC_SITE_URL: SITE,
    },
  });

  if (result.status !== 0) failed = true;
} finally {
  for (const item of stashed) {
    const back = path.join(stashRoot, item.name);
    if (fs.existsSync(back)) fs.renameSync(back, item.from);
  }
  fs.rmSync(stashRoot, { recursive: true, force: true });
}

if (failed) {
  process.exitCode = 1;
} else {
  // `output: export` cannot emit metadata routes, so write them as plain files.
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url>
<loc>${SITE}/</loc>
<lastmod>${LAST_MODIFIED}</lastmod>
<changefreq>monthly</changefreq>
<priority>1</priority>
</url>
<url>
<loc>${SITE}/cv/</loc>
<lastmod>${LAST_MODIFIED}</lastmod>
<changefreq>monthly</changefreq>
<priority>0.8</priority>
</url>
</urlset>
`;

  const robots = `User-Agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;

  fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(outDir, "robots.txt"), robots);

  // GitHub Pages runs Jekyll by default, which strips folders beginning with an
  // underscore — that would 404 every `_next/` asset (all CSS and JS).
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "");

  const entries = fs.readdirSync(outDir);
  console.log(`\nStatic export ready in out/ (${entries.length} entries)`);
}
