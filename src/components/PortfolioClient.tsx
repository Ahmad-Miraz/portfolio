"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Copy,
  Database,
  Download,
  FileText,
  GraduationCap,
  Languages,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { cvData, type ProjectItem, type SkillGroup } from "@/data/cv";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { withBasePath } from "@/lib/base-path";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

/**
 * On a static host (GitHub Pages) there is no server. If a form-delivery key is
 * configured the form posts straight to the form service (no mail-client popup);
 * otherwise it falls back to the visitor's mail client.
 * On Vercel it posts to `/api/contact` and sends over SMTP.
 */
const STATIC_BUILD = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
const FORM_DELIVERY_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

function SkillIcon({ icon }: { icon: SkillGroup["icon"] }) {
  switch (icon) {
    case "server":
      return <Server className="h-5 w-5 text-sky-600 dark:text-sky-400" />;
    case "code":
      return <Code2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />;
    case "briefcase":
      return <Briefcase className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
    case "database":
      return <Database className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
    case "filetext":
      return <FileText className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />;
    case "qa":
      return <ClipboardCheck className="h-5 w-5 text-violet-600 dark:text-violet-400" />;
  }
}

export function PortfolioClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | "Enterprise Systems" | "Mobile Apps"
  >("All");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [messageText, setMessageText] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error" | "mailto">(
    "idle"
  );
  const [formError, setFormError] = useState("");

  const filteredProjects: ProjectItem[] =
    selectedCategory === "All"
      ? cvData.projects
      : cvData.projects.filter((project) => project.category === selectedCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cvData.personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${cvData.personal.email}`;
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formStatus === "sending") return;

    if (STATIC_BUILD) {
      // Preferred: hand the message to a form service that delivers it by email,
      // so nothing pops up on the visitor's machine.
      if (FORM_DELIVERY_KEY) {
        setFormStatus("sending");
        setFormError("");
        try {
          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: FORM_DELIVERY_KEY,
              subject: `Portfolio message from ${senderName || "a visitor"}`,
              from_name: "Portfolio Contact Form",
              name: senderName,
              email: senderEmail,
              message: messageText,
            }),
          });

          const data = (await response.json().catch(() => ({}))) as {
            success?: boolean;
            message?: string;
          };

          if (!response.ok || data.success === false) {
            throw new Error(data.message ?? "Your message could not be sent.");
          }

          setFormStatus("success");
          setSenderName("");
          setSenderEmail("");
          setMessageText("");
        } catch (error) {
          setFormStatus("error");
          setFormError(
            error instanceof Error ? error.message : "Something went wrong. Please try again."
          );
        }
        return;
      }

      // No delivery key configured: fall back to the mail client.
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${senderName || "Recruiter / Client"}`
      );
      const body = encodeURIComponent(
        `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageText}`
      );
      window.location.href = `mailto:${cvData.personal.email}?subject=${subject}&body=${body}`;
      setFormStatus("mailto");
      return;
    }

    setFormStatus("sending");
    setFormError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          message: messageText,
          website: honeypot,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "Your message could not be sent.");
      }

      setFormStatus("success");
      setSenderName("");
      setSenderEmail("");
      setMessageText("");
      setHoneypot("");
    } catch (error) {
      setFormStatus("error");
      setFormError(
        error instanceof Error ? error.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <main className="relative overflow-hidden">
      {/* Ambient Background Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(14,165,233,0.14),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(56,189,248,0.18),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-72 -z-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"
      />

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pt-9 lg:pb-20">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            {/* Technical Logo & Systems Design Strip */}
            <div className="mb-5 flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/60 dark:shadow-none">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-indigo-600 p-2 text-white shadow-md shadow-sky-600/20 dark:from-sky-500 dark:to-indigo-500">
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-7 w-7"
                    aria-hidden="true"
                  >
                    <path
                      d="M16 3L27.2583 9.5V22.5L16 29L4.74167 22.5V9.5L16 3Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 12.5L8.5 16L12 19.5M20 12.5L23.5 16L20 19.5M17.5 11L14.5 21"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
                    MIRAJ.OPS // SYSTEMS &amp; ENGINEERING
                  </p>
                  <p className="truncate text-xs text-slate-600 dark:text-slate-300">
                    Enterprise IT Support · Java &amp; Spring Boot · Flutter · MySQL
                  </p>
                </div>
              </div>
              <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-sky-600 dark:border-slate-800 dark:bg-slate-950 dark:text-sky-400">
                  <Server className="h-4 w-4" />
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-indigo-600 dark:border-slate-800 dark:bg-slate-950 dark:text-indigo-400">
                  <Code2 className="h-4 w-4" />
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-amber-600 dark:border-slate-800 dark:bg-slate-950 dark:text-amber-400">
                  <Database className="h-4 w-4" />
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-emerald-600 dark:border-slate-800 dark:bg-slate-950 dark:text-emerald-400">
                  <Smartphone className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-medium text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </span>
              {cvData.personal.availability}
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {cvData.personal.name}
            </h1>
            <p className="mt-3 text-lg font-semibold text-sky-600 sm:text-xl dark:font-medium dark:text-sky-400">
              {cvData.personal.title}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {cvData.personal.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={withBasePath(cvData.personal.cvPdfPath)}
                download="Md_Miraj_Hossain_CV.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:-translate-y-0.5 hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/25 dark:hover:bg-sky-400"
              >
                <Download className="h-4 w-4" />
                Download CV (PDF)
              </a>

              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
              >
                <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                Interactive CV
              </Link>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              >
                Get in Touch
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                {cvData.personal.location}
              </span>
              <a
                href={`tel:${cvData.personal.primaryPhone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 transition hover:text-slate-950 dark:hover:text-slate-200"
              >
                <Phone className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                {cvData.personal.primaryPhone}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 transition hover:text-slate-950 dark:hover:text-slate-200"
              >
                <Mail className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                {cvData.personal.email}
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                )}
              </button>
            </div>

            {(cvData.personal.githubUrl || cvData.personal.linkedinUrl) && (
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {cvData.personal.githubUrl && (
                  <a
                    href={cvData.personal.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="GitHub profile"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                )}
                {cvData.personal.linkedinUrl && (
                  <a
                    href={cvData.personal.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="LinkedIn profile"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </motion.div>

          {/* Hero Bento Snapshot Card */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-xl shadow-slate-200/70 backdrop-blur-xl dark:border-slate-800/90 dark:bg-slate-900/70 dark:shadow-2xl dark:shadow-slate-950/80">
              <div className="flex items-center justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-sky-500/40 bg-slate-100 shadow-md dark:bg-slate-800 dark:shadow-sky-500/15">
                    <Image
                      src={withBasePath(cvData.personal.photoPath)}
                      alt={cvData.personal.name}
                      fill
                      priority
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-slate-900 dark:text-white">
                      {cvData.personal.shortName}
                    </p>
                    <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                      Software Support Engineer
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      Enterprise Support &amp; Development
                    </p>
                  </div>
                </div>
                <span className="self-start rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                  Active
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {cvData.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/90 px-4 py-3 dark:border-slate-800/80 dark:bg-slate-950/60"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {metric.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                        {metric.value}
                      </p>
                    </div>
                    <p className="text-right text-xs font-medium text-sky-600 dark:text-sky-400">
                      {metric.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 dark:border-slate-800/80 dark:bg-slate-950/80">
                <span className="text-xs text-slate-500 dark:text-slate-400">Core Tech Stack</span>
                <div className="flex flex-wrap gap-1.5">
                  {cvData.coreTechStack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-transparent dark:bg-slate-800 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About / Executive Summary */}
      <section
        id="about"
        className="border-t border-slate-200/80 bg-slate-100/70 py-16 dark:border-slate-800/70 dark:bg-slate-900/30"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
            className="grid gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                <Sparkles className="h-3.5 w-3.5" />
                Professional Summary
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Bridging Enterprise Operations &amp; Reliable Software
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800/80 dark:bg-slate-950/60 dark:shadow-none">
                <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {cvData.summary}
                </p>
                <div className="mt-6 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3 dark:border-slate-800">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        System Reliability
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Root cause analysis &amp; high availability
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Database className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Data Integrity
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        MySQL monitoring &amp; statutory accuracy
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <FileText className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        SOPs &amp; Training
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        SRS docs, manuals &amp; user enablement
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Competencies & Technical Skills */}
      <section id="skills" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              Core Competencies
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Technical Skills &amp; Enterprise Expertise
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cvData.skillGroups.map((group, idx) => (
              <motion.div
                key={group.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-sky-300 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/50 dark:shadow-none dark:hover:border-sky-500/40 dark:hover:bg-slate-900/80"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                    <SkillIcon icon={group.icon} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section
        id="experience"
        className="border-t border-slate-200/80 bg-slate-100/70 py-16 sm:py-20 dark:border-slate-800/70 dark:bg-slate-900/30"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              Career Journey
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Professional Experience
            </h2>
          </div>

          <div className="mt-10 space-y-6">
            {cvData.experience.map((job, idx) => (
              <motion.article
                key={`${job.company}-${job.role}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800/90 dark:bg-slate-950/70 dark:shadow-none"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800/80">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {job.role}
                      </h3>
                      {job.current && (
                        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-sky-600 dark:text-sky-400">
                      {job.company}
                      {job.companyNote ? (
                        <span className="text-slate-500 dark:text-slate-400">
                          {" "}
                          ({job.companyNote})
                        </span>
                      ) : null}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono text-xs font-medium text-slate-800 sm:text-sm dark:text-slate-200">
                      {job.period}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {job.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {job.highlights.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                      <span>
                        <strong className="font-semibold text-slate-900 dark:text-white">
                          {item.label}:
                        </strong>{" "}
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Enterprise &amp; Mobile Projects
              </h2>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900/80">
              {(["All", "Enterprise Systems", "Mobile Apps"] as const).map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                    selectedCategory === category
                      ? "bg-sky-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-sky-300 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/50 dark:shadow-none dark:hover:border-sky-500/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sky-600 dark:border-slate-800 dark:bg-slate-950 dark:text-sky-400">
                        {project.category === "Enterprise Systems" ? (
                          <Server className="h-5 w-5" />
                        ) : (
                          <Smartphone className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {project.title}
                        </h3>
                        <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                      {project.period}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {project.organization}
                    {project.client ? ` (${project.client})` : ""} ·{" "}
                    <span className="text-slate-700 dark:text-slate-300">{project.role}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-transparent dark:bg-slate-950 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Education, Languages & References */}
      <section
        id="education"
        className="border-t border-slate-200/80 bg-slate-100/70 py-16 sm:py-20 dark:border-slate-800/70 dark:bg-slate-900/30"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Education & Languages */}
            <div className="space-y-8 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                  Academic Background
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                  Education &amp; Languages
                </h2>
              </div>

              <div className="space-y-4">
                {cvData.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800/90 dark:bg-slate-950/70 dark:shadow-none"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-sky-400">
                          <GraduationCap className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                            {edu.degree}
                          </h3>
                          <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">
                            {edu.institution}
                          </p>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {edu.location}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono text-[11px] text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-sky-300">
                        {edu.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800/90 dark:bg-slate-950/70 dark:shadow-none">
                <div className="flex items-center gap-2.5">
                  <Languages className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Languages
                  </h3>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {cvData.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/60"
                    >
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {lang.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{lang.level}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Academic References */}
            <div className="space-y-8 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                  Endorsements
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                  Academic References
                </h2>
              </div>

              <div className="space-y-4">
                {cvData.references.map((ref) => (
                  <div
                    key={ref.email}
                    className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800/90 dark:bg-slate-950/70 dark:shadow-none"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-400">
                        <UserCheck className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                          {ref.name}
                        </h3>
                        <p className="mt-0.5 text-sm text-sky-600 dark:text-sky-400">
                          {ref.designation}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {ref.institution}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-700 dark:text-slate-300">
                          <a
                            href={`tel:${ref.phone}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 transition hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:text-white"
                          >
                            <Phone className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                            {ref.phone}
                          </a>
                          <a
                            href={`mailto:${ref.email}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 transition hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:text-white"
                          >
                            <Mail className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                            {ref.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Download CV Banner */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-sky-50/60 p-6 shadow-lg shadow-slate-200/60 sm:p-10 lg:grid-cols-12 dark:border-slate-800 dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 dark:shadow-none">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                  Contact
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                  Let&apos;s Work Together
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Looking for a dedicated Software Support Engineer, IT Systems Specialist, or
                  Flutter / Spring Boot Developer? Download my CV or send me a direct message.
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <Mail className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    <a
                      href={`mailto:${cvData.personal.email}`}
                      className="hover:text-slate-950 dark:hover:text-white"
                    >
                      {cvData.personal.email}
                    </a>
                  </div>
                  {cvData.personal.phones.map((phone) => (
                    <div
                      key={phone}
                      className="flex items-center gap-3 text-slate-700 dark:text-slate-300"
                    >
                      <Phone className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                      <a
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="hover:text-slate-950 dark:hover:text-white"
                      >
                        {phone}
                      </a>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <MapPin className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    <span>{cvData.personal.location}</span>
                  </div>
                  {(cvData.personal.linkedinUrl || cvData.personal.githubUrl) && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
                      {cvData.personal.githubUrl && (
                        <a
                          href={cvData.personal.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label="GitHub profile"
                          className="inline-flex items-center gap-1.5 font-medium text-sky-600 hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          GitHub
                        </a>
                      )}
                      {cvData.personal.linkedinUrl && (
                        <a
                          href={cvData.personal.linkedinUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label="LinkedIn profile"
                          className="inline-flex items-center gap-1.5 font-medium text-sky-600 hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
                        >
                          <LinkedInIcon className="h-4 w-4" />
                          LinkedIn
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={withBasePath(cvData.personal.cvPdfPath)}
                  download="Md_Miraj_Hossain_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/20 dark:hover:bg-sky-400"
                >
                  <Download className="h-4 w-4" />
                  Download CV (PDF)
                </a>
                <Link
                  href="/cv"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  Print CV
                </Link>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7 dark:border-slate-800/90 dark:bg-slate-950/70 dark:shadow-none"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Rahim Uddin"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-sky-500 dark:focus:bg-slate-900"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-sky-500 dark:focus:bg-slate-900"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share details about the opportunity or project..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-sky-500 dark:focus:bg-slate-900"
                />
              </div>

              {/* Honeypot: hidden from humans and assistive tech, filled by bots. */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
              />

              <div aria-live="polite" aria-atomic="true">
                {formStatus === "success" && (
                  <p className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Message sent — thank you. I&apos;ll get back to you shortly.
                  </p>
                )}
                {formStatus === "error" && (
                  <p className="flex items-start gap-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {formError}
                  </p>
                )}
                {formStatus === "mailto" && (
                  <p className="flex items-start gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    Your email app is opening with the message ready — press send there to deliver it.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={formStatus === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-600/20 bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-70 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-300 dark:hover:bg-sky-500 dark:hover:text-slate-950"
              >
                {formStatus === "sending" ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {formStatus === "sending"
                  ? "Sending…"
                  : STATIC_BUILD && !FORM_DELIVERY_KEY
                    ? "Open Email App"
                    : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
