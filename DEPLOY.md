# Deploying for free

This app is **not** purely static: `/api/contact` (SMTP) and `/api/chat` need a Node.js server.
That rules out GitHub Pages and Cloudflare Workers/Pages, where Nodemailer's `net`/`tls` sockets
cannot run. The right free host is **Vercel Hobby**.

> Vercel's own knowledge base confirms port 25 is blocked but **465 and 587 are open**, and
> Nodemailer works there with no extra configuration — which is exactly how this project is set up.
> See <https://vercel.com/kb/guide/serverless-functions-and-smtp>.

Already verified locally: production `next build` + `next start` serves every route, the chatbot
answers, and the contact form really sent an email from the production bundle.

---

## Step 1 — Deploy (no Git required)

This machine has no Git installed, so use the Vercel CLI. It uploads the folder directly.

```powershell
cd "C:\Users\newge\Documents\spring project\miraj-portfolio"
npx vercel login
npx vercel --prod
```

Answer the first-run prompts:

| Prompt | Answer |
| --- | --- |
| Set up "~" | `Y` (or just press Enter) |
| Which scope | your personal account |
| Link to existing project? | `N` |
| What's your project's name? | `miraj-portfolio` |
| In which directory is your code located? | `./` |
| Want to modify these settings? | `N` |

You get a URL such as `https://miraj-portfolio.vercel.app` (the exact name depends on availability).

**Optional, if you want Git + auto-deploy on push:** install Git
(`winget install --id Git.Git -e --source winget`), create a GitHub repo, push, then import the repo
in the Vercel dashboard. Every later `git push` then redeploys automatically.

---

## Step 2 — Environment variables (required)

`.env.local` is **not** uploaded (it is gitignored and also excluded by `.vercelignore`), so set these in
**Vercel → your project → Settings → Environment Variables** (scope: Production):

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://miraj-portfolio.vercel.app` (your real URL, no trailing slash) |
| `CONTACT_TO_EMAIL` | `ahmad.miraz642@gmail.com` |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | `ahmad.miraz642@gmail.com` |
| `SMTP_PASS` | your 16-character Gmail App Password |

Or from the CLI:

```powershell
npx vercel env add NEXT_PUBLIC_SITE_URL production
npx vercel env add SMTP_PASS production
```

Then redeploy, because `NEXT_PUBLIC_*` values are baked in at build time:

```powershell
npx vercel --prod
```

> If you skip `NEXT_PUBLIC_SITE_URL`, the site still works but `sitemap.xml`, the canonical tag and
> the Open Graph URLs will point at `localhost:3000`.

---

## Step 3 — Verify the live site

- `/` loads and the "Ask about Miraj" chat button appears
- `/cv` renders and **Print / Save PDF** works
- `/sitemap.xml` and `/robots.txt` show your real domain
- Ask the chatbot "what is his experience?" → answers from the CV
- Submit the contact form → the message arrives at ahmad.miraz642@gmail.com
- Share the link in a chat app → the OG card (`og-image.png`) should preview

---

## Free domain options

### 1. The Vercel subdomain (instant, free)

`https://<project>.vercel.app` — works immediately, no DNS work.

### 2. A free `*.is-a.dev` subdomain (e.g. `miraj.is-a.dev`)

Free, but reviewed by humans via a GitHub pull request — expect a wait of hours to days.

1. In Vercel: **Settings → Domains → Add Domain** → enter `miraj.is-a.dev`.
2. Choose **Continue manually** and copy the **TXT** value Vercel shows (and the A record it wants).
3. Fork <https://github.com/is-a-dev/register>.
4. Add `domains/miraj.json`:

```json
{
  "owner": { "username": "Ahmad-Miraz" },
  "records": { "A": ["216.198.79.1"] }
}
```

5. Add `domains/_vercel.miraj.json` with the TXT value from Vercel:

```json
{
  "owner": { "username": "Ahmad-Miraz" },
  "records": { "TXT": "PASTE-THE-TXT-VALUE-VERCEL-GAVE-YOU" }
}
```

6. Open a pull request. Once merged, `miraj.is-a.dev` points at the deployment.
7. Back in Vercel, set `NEXT_PUBLIC_SITE_URL=https://miraj.is-a.dev` and redeploy.

Use the A record Vercel actually shows you — `216.198.79.1` is only the common default. See
<https://docs.is-a.dev/guides/vercel/>.

### 3. A real domain (the only paid option)

A `.com` like `mirajhossain.com` costs roughly $10/year. Vercel hosts custom domains on the free
plan, so you would only pay the registrar. This is the only way to get a domain you truly own.

---

## Plan limits to be aware of

Vercel **Hobby** is free for **personal, non-commercial** projects. A job-hunting portfolio qualifies.
If you later use this site to sell freelance services, that becomes commercial and needs Pro.

The in-memory rate limiter in `/api/chat` and `/api/contact` is per server instance, so on serverless
it is best-effort rather than a hard guarantee. It still stops casual spam bursts.

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Contact form returns "Email sending is not configured" | `SMTP_USER` / `SMTP_PASS` missing → add them, then redeploy |
| Gmail rejects login | Use an **App Password** (2-Step Verification must be on), not your normal password |
| SMTP times out on the host | Set `SMTP_PORT=587` and `SMTP_SECURE=false` |
| Sitemap/canonical still shows `localhost` | Set `NEXT_PUBLIC_SITE_URL` and redeploy (it is baked at build time) |
| `.is-a.dev` PR sits unmerged | That is normal; it is volunteer-reviewed. The `vercel.app` URL works meanwhile |
| PDF 404 after deploy | Make sure `public/Md_Miraj_Hossain_CV.pdf` was committed (it is not gitignored) |
