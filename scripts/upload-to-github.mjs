/**
 * Uploads this project to GitHub using the REST API — no Git installation needed.
 *
 * Usage:
 *   node scripts/upload-to-github.mjs --dry-run
 *   node scripts/upload-to-github.mjs --token-file C:\temp\gh.txt [--repo miraj-portfolio] [--private]
 *
 * The token needs (fine-grained): Administration read/write + Contents read/write.
 * A classic token needs the `repo` scope.
 */
import fs from "node:fs";
import path from "node:path";

const API = "https://api.github.com";
const ROOT = process.cwd();

const SKIP_DIRS = new Set(["node_modules", ".next", ".git", ".vercel", ".npm-cache", "out", "build"]);
const SKIP_FILES = new Set([
  ".env.local",
  ".env.development.local",
  ".env.production.local",
  ".DS_Store",
  "Thumbs.db",
  "tsconfig.tsbuildinfo",
]);

function parseArgs(argv) {
  const args = { dryRun: false, tokenFile: null, repo: "miraj-portfolio", private: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") args.dryRun = true;
    else if (arg === "--private") args.private = true;
    else if (arg === "--token-file") args.tokenFile = argv[++i];
    else if (arg === "--repo") args.repo = argv[++i];
  }
  return args;
}

function walk(dir, base = "") {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      out.push(...walk(path.join(dir, entry.name), rel));
      continue;
    }

    if (!entry.isFile()) continue;
    if (SKIP_FILES.has(entry.name)) continue;
    if (/^\.env\..*\.local$/.test(entry.name)) continue;
    out.push(rel);
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
const files = walk(ROOT).sort();

if (args.dryRun) {
  console.log(`Would upload ${files.length} files:\n`);
  for (const file of files) console.log(`  ${file}`);
  const bytes = files.reduce((total, file) => total + fs.statSync(path.join(ROOT, file)).size, 0);
  console.log(`\nTotal size: ${(bytes / 1024).toFixed(1)} KB`);
  process.exit(0);
}

const token = args.tokenFile
  ? fs.readFileSync(args.tokenFile, "utf8").trim()
  : process.env.GITHUB_TOKEN?.trim();

if (!token) {
  console.error("No token. Pass --token-file <path> or set GITHUB_TOKEN.");
  process.exit(1);
}

const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "miraj-portfolio-uploader",
};

async function api(method, url, body) {
  const response = await fetch(`${API}${url}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = text;
  }
  if (!response.ok) {
    const detail = typeof json === "object" && json?.message ? json.message : String(json).slice(0, 300);
    const error = new Error(`${method} ${url} -> ${response.status}: ${detail}`);
    error.status = response.status;
    throw error;
  }
  return json;
}

const user = await api("GET", "/user");
const owner = user.login;
console.log(`Authenticated as ${owner}`);

// 1. Create the repository (idempotent).
let repoUrl;
try {
  const repo = await api("POST", "/user/repos", {
    name: args.repo,
    private: args.private,
    description: "Portfolio & CV of Md. Miraj Hossain — Next.js 16, Tailwind v4, grounded chatbot, SMTP contact form.",
    auto_init: false,
  });
  repoUrl = repo.html_url;
  console.log(`Created repository: ${repoUrl}`);
} catch (error) {
  if (error.status === 422) {
    const existing = await api("GET", `/repos/${owner}/${args.repo}`);
    repoUrl = existing.html_url;
    console.log(`Repository already exists, reusing it: ${repoUrl}`);
  } else {
    throw error;
  }
}

// 2. Upload every file as a blob.
console.log(`Uploading ${files.length} files…`);
const tree = [];
for (const file of files) {
  const content = fs.readFileSync(path.join(ROOT, file)).toString("base64");
  const blob = await api("POST", `/repos/${owner}/${args.repo}/git/blobs`, {
    content,
    encoding: "base64",
  });
  tree.push({ path: file, mode: "100644", type: "blob", sha: blob.sha });
  process.stdout.write(".");
}
console.log("");

// 3. Build a tree, a commit, and point `main` at it.
const createdTree = await api("POST", `/repos/${owner}/${args.repo}/git/trees`, { tree });

let parents = [];
try {
  const existingRef = await api("GET", `/repos/${owner}/${args.repo}/git/ref/heads/main`);
  parents = [existingRef.object.sha];
  console.log("Updating the existing main branch.");
} catch {
  console.log("Creating the main branch.");
}

const commit = await api("POST", `/repos/${owner}/${args.repo}/git/commits`, {
  message: "Upload portfolio project",
  tree: createdTree.sha,
  parents,
});

try {
  await api("PATCH", `/repos/${owner}/${args.repo}/git/refs/heads/main`, { sha: commit.sha, force: true });
} catch {
  await api("POST", `/repos/${owner}/${args.repo}/git/refs`, {
    ref: "refs/heads/main",
    sha: commit.sha,
  });
}

await api("PATCH", `/repos/${owner}/${args.repo}`, { default_branch: "main" });

console.log(`\nDone: ${repoUrl}`);
console.log(`Commit: ${commit.sha}`);
