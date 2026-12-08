/**
 * Generates `public/Md_Miraj_Hossain_CV.pdf` from the single source of truth in
 * `src/data/cv.ts`. Nothing about the CV content is duplicated here — edit
 * `cvData` and re-run `npm run generate:cv`.
 *
 * Run with Node's built-in TypeScript type stripping (Node >= 22.6):
 *   npm run generate:cv
 */
import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import { cvData } from "../src/data/cv.ts";

const outDir = path.resolve("public");
fs.mkdirSync(outDir, { recursive: true });

const outFile = path.join(outDir, path.basename(cvData.personal.cvPdfPath));

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 44, bottom: 44, left: 48, right: 48 },
  bufferPages: true,
  info: {
    Title: `${cvData.personal.name} - CV`,
    Author: cvData.personal.name,
    Subject: cvData.personal.title,
  },
});

doc.pipe(fs.createWriteStream(outFile));

const NAVY = "#1D4E89";
const TEXT = "#1F2937";
const MUTED = "#4B5563";
const HEADING = "#0F172A";
const LINE = "#CBD5E1";

const left = () => doc.page.margins.left;
const pageWidth = () => doc.page.width - doc.page.margins.left - doc.page.margins.right;
const usableBottom = () => doc.page.height - doc.page.margins.bottom;

/** Start a new page when `needed` points would not fit in the remaining space. */
function ensureSpace(needed: number) {
  if (doc.y + needed > usableBottom()) {
    doc.addPage();
  }
}

function sectionHeader(title: string) {
  ensureSpace(46);
  doc.moveDown(0.55);
  const y = doc.y;
  doc
    .font("Helvetica-Bold")
    .fontSize(10.5)
    .fillColor(NAVY)
    .text(title.toUpperCase(), left(), y, { width: pageWidth() });
  const lineY = doc.y + 2;
  doc
    .strokeColor(NAVY)
    .lineWidth(0.9)
    .moveTo(left(), lineY)
    .lineTo(left() + pageWidth(), lineY)
    .stroke();
  doc.y = lineY + 7;
}

function bullet(label: string, text: string) {
  const indent = 10;
  const width = pageWidth() - indent;
  ensureSpace(24);
  const bulletY = doc.y + 4;
  doc.circle(left() + 3, bulletY, 1.5).fill(TEXT);
  doc.fontSize(9.2).fillColor(TEXT);
  if (label) {
    doc
      .font("Helvetica-Bold")
      .text(`${label}: `, left() + indent, doc.y, { continued: true, width })
      .font("Helvetica")
      .text(text, { width, lineGap: 1.5 });
  } else {
    doc.font("Helvetica").text(text, left() + indent, doc.y, { width, lineGap: 1.5 });
  }
  doc.moveDown(0.25);
}

function expHeader(role: string, period: string, company: string) {
  ensureSpace(46);
  const y = doc.y;
  doc.font("Helvetica-Bold").fontSize(10).fillColor(HEADING).text(role, left(), y);
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(MUTED)
    .text(period, left(), y, { width: pageWidth(), align: "right" });
  doc.font("Helvetica").fontSize(9).fillColor(MUTED).text(company, left(), doc.y + 1);
  doc.moveDown(0.35);
}

function projectBlock(title: string, meta: string, lines: [string, string][]) {
  ensureSpace(60);
  const y = doc.y;
  doc.font("Helvetica-Bold").fontSize(10).fillColor(HEADING).text(title, left(), y);
  doc.font("Helvetica").fontSize(9).fillColor(MUTED).text(meta, left(), y, { width: pageWidth(), align: "right" });
  doc.moveDown(0.25);
  for (const [label, detail] of lines) {
    bullet(label, detail);
  }
  doc.moveDown(0.25);
}

function drawFooter(pageNumber: number, totalPages: number) {
  const prevBottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  const footerY = doc.page.height - 34;
  const width = pageWidth();
  doc
    .strokeColor(LINE)
    .lineWidth(0.6)
    .moveTo(left(), footerY - 6)
    .lineTo(left() + width, footerY - 6)
    .stroke();
  doc.font("Helvetica").fontSize(8).fillColor(MUTED).text(cvData.personal.name, left(), footerY, {
    lineBreak: false,
  });
  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor(MUTED)
    .text(`Contact: ${cvData.personal.primaryPhone}  |  Page ${pageNumber} of ${totalPages}`, left(), footerY, {
      width,
      align: "right",
      lineBreak: false,
    });
  doc.page.margins.bottom = prevBottom;
}

// ---------------------------------------------------------------- header ----
const personal = cvData.personal;

/** `https://github.com/Ahmad-Miraz` -> `github.com/Ahmad-Miraz` */
const displayUrl = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

type Segment = { text: string; url?: string };

/**
 * Draws one line composed of segments and attaches a real PDF link annotation
 * over each segment that has a `url`, so the links are clickable in viewers.
 */
function drawLinkLine(segments: Segment[]) {
  const size = 9;
  const y = doc.y;
  let x = left();

  for (const segment of segments) {
    doc.font("Helvetica").fontSize(size).fillColor(segment.url ? NAVY : MUTED);
    const width = doc.widthOfString(segment.text);
    doc.text(segment.text, x, y, { lineBreak: false });
    if (segment.url) {
      doc.link(x, y - 1.5, width, size + 3.5, segment.url);
    }
    x += width;
  }

  doc.y = y + size + 3;
}

const photoWidth = 68;
const photoHeight = 76;
const photoX = left() + pageWidth() - photoWidth;
const photoY = 40;
const headerTextWidth = pageWidth() - 84;

doc
  .font("Helvetica-Bold")
  .fontSize(20)
  .fillColor(HEADING)
  .text(personal.name.toUpperCase(), left(), 44, { width: headerTextWidth });

doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(NAVY)
  .text(personal.title.toUpperCase(), { width: headerTextWidth, lineGap: 2 });

doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(MUTED)
  .text(`${personal.location}  |  ${personal.phones.join(" / ")}`, {
    width: headerTextWidth,
    lineGap: 1.5,
  });

// Contact details: the email and both profiles are clickable links.
drawLinkLine([{ text: personal.email, url: `mailto:${personal.email}` }]);

const profileSegments: Segment[] = [];
if (personal.githubUrl) {
  profileSegments.push({ text: `GitHub: ${displayUrl(personal.githubUrl)}`, url: personal.githubUrl });
}
if (personal.linkedinUrl) {
  profileSegments.push({
    text: `LinkedIn: ${displayUrl(personal.linkedinUrl)}`,
    url: personal.linkedinUrl,
  });
}

if (profileSegments.length > 0) {
  const withSeparators: Segment[] = [];
  profileSegments.forEach((segment, index) => {
    if (index > 0) withSeparators.push({ text: "   |   " });
    withSeparators.push(segment);
  });
  drawLinkLine(withSeparators);
}

const photoPath = path.join(outDir, personal.photoPath.replace(/^\//, ""));
if (fs.existsSync(photoPath)) {
  doc.save().rect(photoX, photoY, photoWidth, photoHeight).fillAndStroke("#F8FAFC", NAVY).restore();
  doc.image(photoPath, photoX + 2, photoY + 2, {
    fit: [photoWidth - 4, photoHeight - 4],
    align: "center",
    valign: "center",
  });
  doc.strokeColor(NAVY).lineWidth(1.2).rect(photoX, photoY, photoWidth, photoHeight).stroke();
}

doc.y = Math.max(doc.y, photoY + photoHeight + 4);

// ---------------------------------------------------------------- summary ---
sectionHeader("Professional Summary");
doc.font("Helvetica").fontSize(9.2).fillColor(TEXT).text(cvData.summary, {
  width: pageWidth(),
  align: "justify",
  lineGap: 1.8,
});

// ------------------------------------------------------ skills/competencies -
sectionHeader("Core Competencies & Technical Skills");
for (const group of cvData.skillGroups) {
  bullet(group.title, `${group.skills.join(", ")}.`);
}

// ------------------------------------------------------------ experience ----
sectionHeader("Professional Experience");
for (const job of cvData.experience) {
  const company = `${job.company}${job.companyNote ? ` (${job.companyNote})` : ""} | ${job.location}`;
  expHeader(job.role, job.period, company);
  for (const item of job.highlights) {
    bullet(item.label, item.detail);
  }
  doc.moveDown(0.35);
}

// -------------------------------------------------------------- projects ----
sectionHeader("Projects");
for (const project of cvData.projects) {
  projectBlock(
    `${project.title} – ${project.subtitle}`,
    `${project.organization}${project.client ? ` (${project.client})` : ""} | ${project.period}`,
    [
      ["Role", `${project.role}.`],
      ["Overview", project.summary],
      ["Tech", `${project.tech.join(", ")}.`],
    ]
  );
}

// ------------------------------------------------------------- education ----
sectionHeader("Education");
for (const edu of cvData.education) {
  ensureSpace(34);
  doc.font("Helvetica-Bold").fontSize(9.5).fillColor(HEADING).text(edu.degree, { width: pageWidth() });
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(TEXT)
    .text(`${edu.institution}, ${edu.location} (${edu.year})`, { width: pageWidth() });
  doc.moveDown(0.4);
}

// -------------------------------------------------------------- languages ---
sectionHeader("Languages");
for (const lang of cvData.languages) {
  bullet(lang.name, lang.level);
}

// ------------------------------------------------------------- references ---
sectionHeader("References");
const colGap = 24;
const colWidth = (pageWidth() - colGap) / 2;

for (let i = 0; i < cvData.references.length; i += 2) {
  const row = cvData.references.slice(i, i + 2);
  ensureSpace(56);
  const startY = doc.y;

  row.forEach((ref, column) => {
    const x = left() + column * (colWidth + colGap);
    doc.y = startY;
    doc.font("Helvetica-Bold").fontSize(9.5).fillColor(HEADING).text(ref.name, x, startY, { width: colWidth });
    doc.font("Helvetica").fontSize(9).fillColor(TEXT).text(ref.designation, x, doc.y, { width: colWidth });
    doc.text(ref.institution, x, doc.y, { width: colWidth });
    doc
      .fillColor(MUTED)
      .text(`Phone: ${ref.phone} | Email: ${ref.email}`, x, doc.y, { width: colWidth });
  });

  doc.y = Math.max(doc.y, startY + 48);
  doc.moveDown(0.4);
}

// ---------------------------------------------------------------- footers ---
const range = doc.bufferedPageRange();
for (let i = 0; i < range.count; i++) {
  doc.switchToPage(range.start + i);
  drawFooter(i + 1, range.count);
}

doc.end();

doc.on("end", () => {
  console.log(`Generated CV PDF at ${outFile}`);
});
