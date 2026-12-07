/**
 * Single place to resolve the canonical site origin. Set
 * `NEXT_PUBLIC_SITE_URL` in the deployment environment (e.g.
 * `https://mirajhossain.dev`) so canonical URLs, Open Graph images, the
 * sitemap and robots.txt all point at the real domain.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteTitle = "Md. Miraj Hossain | Software Support Engineer & IT Professional";

export const siteDescription =
  "Portfolio and CV of Md. Miraj Hossain — Software Support Engineer specializing in enterprise IT systems, VatExpert, Sales Care, MySQL data integrity, Flutter mobile apps, and Spring Boot.";
