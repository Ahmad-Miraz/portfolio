import type { Metadata } from "next";
import { inter, jetbrainsMono } from "./fonts";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Md. Miraj Hossain",
  },
  description: siteDescription,
  applicationName: "Md. Miraj Hossain — Portfolio",
  authors: [{ name: "Md. Miraj Hossain" }],
  creator: "Md. Miraj Hossain",
  keywords: [
    "Md. Miraj Hossain",
    "Software Support Engineer",
    "IT Professional",
    "Flutter Developer",
    "VatExpert",
    "Sales Care",
    "MySQL",
    "Java",
    "Spring Boot",
    "Dhaka",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Md. Miraj Hossain — Portfolio",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Md. Miraj Hossain — Software Support Engineer & IT Professional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
};

const themeInitScript = `
(function () {
  var isDark = false;
  try {
    var saved = localStorage.getItem('miraj-portfolio-theme');
    if (saved === 'dark') {
      isDark = true;
    } else if (saved === 'light') {
      isDark = false;
    } else {
      isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
  } catch (e) {
    try {
      isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (e2) {
      isDark = false;
    }
  }
  document.documentElement.classList.toggle('dark', isDark);
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 selection:bg-sky-500/25 selection:text-sky-900 dark:bg-slate-950 dark:text-slate-100 dark:selection:bg-sky-500/30 dark:selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
