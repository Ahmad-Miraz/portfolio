/**
 * GitHub Pages serves a project site from `https://<user>.github.io/<repo>/`,
 * so every absolute asset link needs that prefix. On Vercel the base path is
 * empty and these helpers are no-ops.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefixes an absolute public-asset path (e.g. `/profile.jpg`) with the base path. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!basePath) return path;
  return `${basePath}${path}`;
}
