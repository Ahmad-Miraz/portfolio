import type { Metadata } from "next";
import Image from "next/image";
import { CvPrintControls } from "@/components/CvPrintControls";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { cvData } from "@/data/cv";
import { withBasePath } from "@/lib/base-path";

/** `https://github.com/Ahmad-Miraz` -> `github.com/Ahmad-Miraz` */
const displayUrl = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export const metadata: Metadata = {
  title: { absolute: "CV | Md. Miraj Hossain — Software Support Engineer" },
  description:
    "Printable and downloadable Curriculum Vitae of Md. Miraj Hossain, Software Support Engineer / IT Professional.",
  alternates: {
    canonical: "/cv",
  },
  openGraph: {
    type: "profile",
    url: "/cv",
    title: "CV | Md. Miraj Hossain — Software Support Engineer",
    description:
      "Printable and downloadable Curriculum Vitae of Md. Miraj Hossain, Software Support Engineer / IT Professional.",
  },
};

export default function CvPage() {
  return (
    <div className="min-h-screen bg-slate-100 pb-16 transition-colors dark:bg-slate-950 print:bg-white print:pb-0">
      <CvPrintControls />

      <div className="mx-auto mt-8 max-w-4xl px-4 print:mt-0 print:max-w-none print:px-0">
        <article className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-xl sm:p-12 dark:border-slate-800 dark:shadow-2xl print:rounded-none print:border-0 print:p-0 print:shadow-none">
          {/* Header */}
          <header className="flex items-start justify-between gap-6 border-b border-slate-200 pb-5">
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-bold tracking-tight text-slate-950 uppercase">
                {cvData.personal.name}
              </h1>
              <p className="mt-1 text-sm font-bold tracking-wide text-[#1D4E89] uppercase">
                {cvData.personal.title}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
                <span>{cvData.personal.location}</span>
                <span>|</span>
                <span>{cvData.personal.phones.join(" / ")}</span>
                <span>|</span>
                <a href={`mailto:${cvData.personal.email}`} className="text-[#1D4E89] hover:underline">
                  {cvData.personal.email}
                </a>
                {cvData.personal.githubUrl && (
                  <>
                    <span>|</span>
                    <a
                      href={cvData.personal.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-[#1D4E89] hover:underline"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      {displayUrl(cvData.personal.githubUrl)}
                    </a>
                  </>
                )}
                {cvData.personal.linkedinUrl && (
                  <>
                    <span>|</span>
                    <a
                      href={cvData.personal.linkedinUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-[#1D4E89] hover:underline"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5" />
                      {displayUrl(cvData.personal.linkedinUrl)}
                    </a>
                  </>
                )}
              </div>
            </div>
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-sm border-2 border-[#1D4E89] bg-slate-100">
              <Image
                src={withBasePath(cvData.personal.photoPath)}
                alt={cvData.personal.name}
                fill
                priority
                sizes="96px"
                className="object-cover object-top"
              />
            </div>
          </header>

          {/* Professional Summary */}
          <section className="mt-6">
            <h2 className="border-b border-[#1D4E89] pb-1 text-xs font-bold tracking-wider text-[#1D4E89] uppercase">
              Professional Summary
            </h2>
            <p className="mt-2.5 text-justify text-xs leading-relaxed text-slate-800 sm:text-[13px]">
              {cvData.summary}
            </p>
          </section>

          {/* Core Competencies */}
          <section className="mt-6">
            <h2 className="border-b border-[#1D4E89] pb-1 text-xs font-bold tracking-wider text-[#1D4E89] uppercase">
              Core Competencies &amp; Technical Skills
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-xs text-slate-800 sm:text-[13px]">
              {cvData.skillGroups.map((group) => (
                <li key={group.title} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-800" />
                  <span>
                    <strong className="font-semibold text-slate-950">{group.title}:</strong>{" "}
                    {group.skills.join(", ")}.
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Professional Experience */}
          <section className="mt-6">
            <h2 className="border-b border-[#1D4E89] pb-1 text-xs font-bold tracking-wider text-[#1D4E89] uppercase">
              Professional Experience
            </h2>
            <div className="mt-3 space-y-5">
              {cvData.experience.map((job) => (
                <div key={`${job.company}-${job.role}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-950">{job.role}</h3>
                    <span className="text-xs font-medium text-slate-600">{job.period}</span>
                  </div>
                  <p className="text-xs font-medium text-slate-600">
                    {job.company}
                    {job.companyNote ? ` (${job.companyNote})` : ""} | {job.location}
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-slate-800 sm:text-[13px]">
                    {job.highlights.map((item) => (
                      <li key={item.label} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-700" />
                        <span>
                          <strong className="font-semibold text-slate-950">{item.label}:</strong>{" "}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-6">
            <h2 className="border-b border-[#1D4E89] pb-1 text-xs font-bold tracking-wider text-[#1D4E89] uppercase">
              Projects
            </h2>
            <div className="mt-3 space-y-4">
              {cvData.projects.map((project) => (
                <div key={project.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-950">
                      {project.title} – {project.subtitle}
                    </h3>
                    <span className="text-xs font-medium text-slate-600">
                      {project.organization}
                      {project.client ? ` (${project.client})` : ""} | {project.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-800 sm:text-[13px]">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-700" />
                      <span>
                        <strong className="font-semibold text-slate-950">Role:</strong>{" "}
                        {project.role}.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-700" />
                      <span>
                        <strong className="font-semibold text-slate-950">Overview:</strong>{" "}
                        {project.summary}
                      </span>
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Languages */}
          <section className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="border-b border-[#1D4E89] pb-1 text-xs font-bold tracking-wider text-[#1D4E89] uppercase">
                Education
              </h2>
              <div className="mt-2.5 space-y-3 text-xs text-slate-800 sm:text-[13px]">
                {cvData.education.map((edu) => (
                  <div key={edu.degree}>
                    <p className="font-bold text-slate-950">{edu.degree}</p>
                    <p>
                      {edu.institution}, {edu.location} ({edu.year})
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="border-b border-[#1D4E89] pb-1 text-xs font-bold tracking-wider text-[#1D4E89] uppercase">
                Languages
              </h2>
              <div className="mt-2.5 space-y-1.5 text-xs text-slate-800 sm:text-[13px]">
                {cvData.languages.map((lang) => (
                  <p key={lang.name}>
                    <strong className="font-semibold text-slate-950">{lang.name}:</strong>{" "}
                    {lang.level}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* References */}
          <section className="mt-6">
            <h2 className="border-b border-[#1D4E89] pb-1 text-xs font-bold tracking-wider text-[#1D4E89] uppercase">
              References
            </h2>
            <div className="mt-3 grid gap-6 sm:grid-cols-2">
              {cvData.references.map((ref) => (
                <div key={ref.email} className="text-xs text-slate-800 sm:text-[13px]">
                  <p className="font-bold text-slate-950">{ref.name}</p>
                  <p>{ref.designation}</p>
                  <p>{ref.institution}</p>
                  <p className="mt-0.5 text-slate-600">
                    Phone: {ref.phone} | Email: {ref.email}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
