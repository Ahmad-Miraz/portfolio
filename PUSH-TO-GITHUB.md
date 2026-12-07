# Pushing this project to GitHub

This machine has **no Git installed** and I can't sign in as you, so the repo can't be created from
here without one of the two paths below. Everything else is prepared: the uploader script is written
and its dry run is verified (39 files, 634 KB, `.env.local` correctly excluded).

---

## Path A — use the uploader (no Git needed, no admin rights)

`scripts/upload-to-github.mjs` creates the repository over the GitHub REST API and uploads every file
as a commit. It skips `node_modules`, `.next`, `.env.local`, `.vercel` and build caches automatically.

### 1. Create a token

Go to <https://github.com/settings/tokens/new> and create a **classic** token with the **`repo`**
scope. (A fine-grained token also works but needs `Administration: Read and write` **and**
`Contents: Read and write`, with access set to **All repositories**.)

> Classic `repo` scope is recommended here because it can create a brand-new repository. Fine-grained
> tokens are more restrictive about repository creation and are easier to misconfigure.

### 2. Run it

**Option 1 — you run it (the token never leaves your machine):**

```powershell
cd "C:\Users\newge\Documents\spring project\miraj-portfolio"
$env:GITHUB_TOKEN = "ghp_your_token_here"
node scripts/upload-to-github.mjs
```

**Option 2 — I run it for you (token stays out of this chat):**

Save the token into a file, then tell me to go:

```powershell
New-Item -ItemType Directory -Force C:\temp | Out-Null
Set-Content -Path C:\temp\gh.txt -Value "ghp_your_token_here" -NoNewline
```

Then I run:

```powershell
node scripts/upload-to-github.mjs --token-file C:\temp\gh.txt
```

Either way, the result is `https://github.com/Ahmad-Miraz/miraj-portfolio` with a single commit on
`main`.

### 3. Revoke the token

Go to <https://github.com/settings/tokens> and delete it once the upload finishes. If you used
Option 2, also delete `C:\temp\gh.txt` — I'll do that as part of the run.

### Useful flags

| Flag | Meaning |
| --- | --- |
| `--dry-run` | List exactly what would be uploaded; makes no network calls |
| `--repo my-name` | Use a different repository name (default `miraj-portfolio`) |
| `--private` | Create the repository as private instead of public |

---

## Path B — install Git and publish with GitHub Desktop (no secrets shared)

GitHub Desktop is already installed but ships no Git binary, so install Git first:

```powershell
winget install --id Git.Git -e --source winget
```

Then either:

**Desktop:** open GitHub Desktop → **File → Add local repository** → choose
`C:\Users\newge\Documents\spring project\miraj-portfolio` → it offers to **create a repository
here** → then click **Publish repository**.

**Or the command line:**

```powershell
cd "C:\Users\newge\Documents\spring project\miraj-portfolio"
git init -b main
git add .
git commit -m "Portfolio and CV: Next.js 16, Tailwind v4, grounded chatbot, SMTP contact form"
git remote add origin https://github.com/Ahmad-Miraz/miraj-portfolio.git
git push -u origin main
```

(Create the empty repo at <https://github.com/new> first — do **not** initialise it with a README,
otherwise the first push is rejected and you would need `git pull --rebase`.)

---

## After the repo exists

1. Vercel → **Add New → Project → Import Git Repository** → pick `miraj-portfolio`. From then on every
   `git push` redeploys automatically.
2. Add the environment variables from [DEPLOY.md](DEPLOY.md) — especially `SMTP_PASS`.
3. Confirm `.env.local` is **not** in the repository:

```powershell
# should print nothing
git ls-files | Select-String "env.local"
```

`.gitignore` and `.vercelignore` both exclude it, so this should already be clean.
