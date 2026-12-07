# Md. Miraj Hossain — Portfolio & CV

Personal portfolio and printable CV for **Md. Miraj Hossain**, Software Support Engineer & IT
Professional. Built as a static-first Next.js App Router site with a single typed content source.

## Stack

- **Next.js 16.5** (App Router, Turbopack, Cache Components + Partial Prefetching)
- **React 19** / **TypeScript 5**
- **Tailwind CSS v4** via `@tailwindcss/turbopack`
- **framer-motion** for entrance animations (respects `prefers-reduced-motion`)
- **lucide-react** icons
- **PDFKit** for generating the downloadable CV PDF

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The home page lives at `/`, the printable CV at `/cv`.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (`eslint-config-next`) |
| `npm run generate:cv` | Regenerate `public/Md_Miraj_Hossain_CV.pdf` from `src/data/cv.ts` |

`generate:cv` runs `scripts/generate-cv.ts` with Node's built-in TypeScript type stripping, so it
needs **Node >= 22.6**.

## Project structure

```
src/
  app/
    layout.tsx        Root layout: fonts, metadata, theme bootstrap
    page.tsx          Home page
    cv/page.tsx       Print-optimised A4 CV
    api/contact/route.ts  POST endpoint that emails the contact form
    api/chat/route.ts     POST endpoint for the portfolio chatbot
    not-found.tsx     404 page
    sitemap.ts        /sitemap.xml
    robots.ts         /robots.txt
    globals.css       Tailwind v4 theme, print rules, reduced-motion rules
    fonts.ts          next/font definitions (Inter + JetBrains Mono)
  components/
    Navbar.tsx            Sticky header + mobile drawer
    PortfolioClient.tsx   All home-page sections
    ThemeToggle.tsx       Light/dark toggle
    CvPrintControls.tsx   Print / download bar for /cv
    ReducedMotionProvider.tsx  Applies MotionConfig to all animations
    ChatWidget.tsx        Floating "ask about Miraj" chat panel
    BrandIcons.tsx        Inlined GitHub / LinkedIn marks
  data/cv.ts          Single source of truth for every CV fact
  lib/site.ts         Canonical site URL, title, description
  lib/chat-brain.ts   Chatbot answers, built only from cvData
scripts/
  generate-cv.ts      Builds the PDF from src/data/cv.ts
public/
  profile.jpg, og-image.png, Md_Miraj_Hossain_CV.pdf
```

## Editing content

All CV content lives in [`src/data/cv.ts`](src/data/cv.ts) — experience, projects, skills,
education, languages and references. The site, the `/cv` page and the PDF all read from it.

After editing `cvData`, regenerate the PDF so the download stays in sync:

```bash
npm run generate:cv
```

Set `linkedinUrl` / `githubUrl` in `cvData.personal` to surface those links in the contact section
and in the PDF header. While they are empty, no placeholder links are rendered.

## Deployment

See **[DEPLOY.md](DEPLOY.md)** for the full free-hosting walkthrough (Vercel Hobby, environment
variables, and free domain options) and **[PUSH-TO-GITHUB.md](PUSH-TO-GITHUB.md)** for uploading this
project to a new GitHub repository. Short version:

```bash
npx vercel login
npx vercel --prod
```

Then add the variables from the table in DEPLOY.md in the Vercel dashboard and redeploy.

## Portfolio chatbot

A floating assistant ("Ask about Miraj") answers visitor questions using **only** the data in
[`src/data/cv.ts`](src/data/cv.ts). It is deliberately *not* an LLM:

- **No hallucination** — every answer is composed from `cvData` fields, so it cannot invent employers,
  dates or skills.
- **No API key, no cost, no network** — matching runs locally in `src/lib/chat-brain.ts`.
- **Stays in sync** — edit `cvData` and the chatbot's knowledge updates automatically, no retraining.
- **Guardrails** — personal or unrelated questions (salary, age, weather, prompt-injection attempts)
  get a polite "that's outside what I can answer" reply.

How it works:

1. `ChatWidget.tsx` posts the question to `/api/chat` (rate limited to 30 messages/minute per IP).
2. `chat-brain.ts` normalises the text, checks the out-of-scope list, then scores the question
   against keyword topics (experience, skills, projects, education, contact, …).
3. The best matching topic builds an answer from `cvData`; anything unmatched returns the scope
   message.

To teach it a new topic, add an entry to the `TOPICS` array in `chat-brain.ts` with keywords and a
`build()` function. To point it at a real LLM instead, replace the body of `getReply()` — the API
route and UI need no changes.

## Contact form email

The contact form does **not** open a mail client. It `POST`s to `/api/contact`, which sends the
message over SMTP and delivers it to `CONTACT_TO_EMAIL` (default `ahmad.miraz642@gmail.com`).
The visitor's address is set as `Reply-To`, so hitting Reply in Gmail answers them directly.

Copy the template and fill in your credentials:

```bash
cp .env.example .env.local
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `CONTACT_TO_EMAIL` | `ahmad.miraz642@gmail.com` | Inbox that receives every message |
| `SMTP_HOST` | `smtp.gmail.com` | SMTP server |
| `SMTP_PORT` | `465` | 465 (TLS) or 587 (STARTTLS) |
| `SMTP_SECURE` | `true` | `true` for port 465, `false` for 587 |
| `SMTP_USER` | — | Sending account |
| `SMTP_PASS` | — | **Gmail App Password**, not your normal password |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical origin for Open Graph, sitemap, robots |

### Getting a Gmail App Password

1. Enable 2-Step Verification: <https://myaccount.google.com/security>
2. Create an app password: <https://myaccount.google.com/apppasswords>
3. Paste the 16-character value into `SMTP_PASS` in `.env.local` and restart the dev server.

Until `SMTP_USER`/`SMTP_PASS` are set, the endpoint returns HTTP 503 with a clear message and the
form shows that error instead of pretending the message was sent.

If you deploy elsewhere, add the same variables to that host's environment (e.g. Vercel project
settings) — `.env.local` is never deployed.

## Behaviour notes

- **Theme** — resolved before first paint by an inline script: a saved choice in
  `localStorage` wins, otherwise the OS `prefers-color-scheme` is used.
- **Fonts** — Inter and JetBrains Mono are self-hosted at build time by `next/font`; no
  third-party font requests at runtime.
- **Motion** — `ReducedMotionProvider` wraps the page in `MotionConfig reducedMotion="user"`, and
  `globals.css` also neutralises CSS transitions when the OS requests reduced motion.
- **Contact form** — sends real email through `/api/contact` (SMTP); includes a hidden honeypot
  field and a per-IP rate limit as basic spam protection.
