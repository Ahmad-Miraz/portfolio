import { Inter, JetBrains_Mono } from "next/font/google";

// Loaded once and shared through CSS variables declared in `globals.css`.
// `next/font` self-hosts both families at build time, so the browser never
// contacts Google (no render-blocking third-party request, no layout shift).
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});
