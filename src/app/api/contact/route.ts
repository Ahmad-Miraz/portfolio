import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Cache Components requires the Node.js runtime (the default), so no
// `runtime` segment export here — and Nodemailer needs net/tls anyway.

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "ahmad.miraz642@gmail.com";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_NAME = 120;
const MAX_EMAIL = 200;
const MAX_MESSAGE = 5000;

/** Crude per-IP throttle. Good enough for a personal site on a single instance. */
const RATE_WINDOW_MS = 60_000;
const lastRequestByIp = new Map<string, number>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const previous = lastRequestByIp.get(ip);

  if (previous && now - previous < RATE_WINDOW_MS) {
    return true;
  }

  lastRequestByIp.set(ip, now);

  if (lastRequestByIp.size > 500) {
    for (const [key, timestamp] of lastRequestByIp) {
      if (now - timestamp > RATE_WINDOW_MS) {
        lastRequestByIp.delete(key);
      }
    }
  }

  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

type Mailer = ReturnType<typeof nodemailer.createTransport>;

let transporter: Mailer | null = null;

function getTransporter(): Mailer {
  if (!transporter) {
    const secure = (process.env.SMTP_SECURE ?? "true") !== "false";
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT ?? (secure ? "465" : "587")),
      secure,
      auth: {
        user: process.env.SMTP_USER ?? "",
        // Gmail shows App Passwords space-separated ("abcd efgh …"); strip any
        // whitespace so a copy-paste into a host's dashboard still works.
        pass: (process.env.SMTP_PASS ?? "").replace(/\s+/g, ""),
      },
    });
  }
  return transporter;
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real users never fill a hidden field. Pretend success so bots
  // do not learn they were filtered.
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || name.length > MAX_NAME) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!email || email.length > MAX_EMAIL || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 5 || message.length > MAX_MESSAGE) {
    return NextResponse.json({ ok: false, error: "Please write a slightly longer message." }, { status: 400 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages. Please try again in a minute." },
      { status: 429 }
    );
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");

  if (!user || !pass) {
    console.error(
      "[contact] SMTP is not configured. Set SMTP_USER and SMTP_PASS in .env.local (for Gmail use a 16-character App Password)."
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email sending is not configured yet. Add SMTP_USER and SMTP_PASS to .env.local and restart the server.",
      },
      { status: 503 }
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  try {
    await getTransporter().sendMail({
      // Gmail rewrites From to the authenticated account, so send as the owner
      // and put the visitor in Reply-To so replies reach them directly.
      from: `"Portfolio Contact" <${user}>`,
      to: TO_EMAIL,
      replyTo: `${name} <${email}>`,
      subject: `Portfolio message from ${name}`,
      text: `New message from your portfolio contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`,
      html: `
        <div style="font-family:Segoe UI,Arial,sans-serif;font-size:14px;color:#0f172a;line-height:1.6">
          <h2 style="margin:0 0 12px;font-size:16px;color:#0369a1">New portfolio message</h2>
          <p style="margin:0 0 4px"><strong>Name:</strong> ${safeName}</p>
          <p style="margin:0 0 4px"><strong>Email:</strong> ${safeEmail}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:12px 0" />
          <p style="margin:0;white-space:pre-wrap">${safeMessage}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] Failed to send email:", error);
    return NextResponse.json(
      { ok: false, error: "The message could not be sent right now. Please try again later." },
      { status: 500 }
    );
  }
}
