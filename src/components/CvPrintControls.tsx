"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cvData } from "@/data/cv";
import { withBasePath } from "@/lib/base-path";

export function CvPrintControls() {
  return (
    <div className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            Print / Save PDF
          </button>
          <a
            href={withBasePath(cvData.personal.cvPdfPath)}
            download="Md_Miraj_Hossain_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-sky-600/20 transition hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/20 dark:hover:bg-sky-400"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF CV
          </a>
        </div>
      </div>
    </div>
  );
}
