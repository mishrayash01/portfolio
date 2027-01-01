import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..");
const SRC_DIR = path.join(ROOT, "src");
const INDEX_HTML = path.join(ROOT, "index.html");
const LLMS_TXT = path.join(ROOT, "public", "llms.txt");

function walk(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walk(full));
    } else if (/\.(ts|tsx|html)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const BANNED_LEGACY_STRINGS = [
  { pattern: /yashmshra/i, reason: "Typo GitHub handle (use mishrayash01)" },
  { pattern: /gravwee/i, reason: "Legacy spelling typo (use GroVize)" },
  { pattern: /Aryy Kumar/i, reason: "Typo college name (use Ajay Kumar Garg Engineering College)" },
  { pattern: /portfolio-9221\.ai\.studio/i, reason: "Dead 404 mirror link" },
  { pattern: /auction-squadx\.vercel\.app/i, reason: "Duplicate launch/staging URL (use squadx-alpha.vercel.app)" },
  { pattern: /linkedin\.com\/in\/yash-mishra["',\s]/i, reason: "Incomplete LinkedIn slug (use /in/yash-mishra-b90782332/)" },
  { pattern: /GroVize \(In Development\)/i, reason: "Stale GroVize status (must be documented as post-mortem)" },
  { pattern: /Currently in pre-launch/i, reason: "Stale GroVize status (must be documented as post-mortem)" },
];

const AUTH_GATED_HINTS = [
  { host: "linkedin.com", reason: "Auth-wall / HTTP 999 for automated requests (expected)" },
  { host: "complianceshield.cloud.run", reason: "Optional auth for persistent workspace sync; public demo available" },
  { host: "squadx-alpha.vercel.app", reason: "Host account required to create rooms; 0-login join for owners/spectators" },
];

const files = [...walk(SRC_DIR), INDEX_HTML, LLMS_TXT].filter((f) => fs.existsSync(f));
let errors = 0;
let targetBlankCount = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file);
  const content = fs.readFileSync(file, "utf8");

  // 1. Check banned legacy/conflicting strings
  for (const { pattern, reason } of BANNED_LEGACY_STRINGS) {
    if (pattern.test(content)) {
      console.error(`[ERROR] ${rel}: matched ${pattern} — ${reason}`);
      errors++;
    }
  }

  // 2. Check target="_blank" links for rel="noopener noreferrer"
  if (/\.(tsx|html)$/.test(file)) {
    for (const match of content.matchAll(/<a\b[\s\S]*?>/g)) {
      const tag = match[0];
      if (/target\s*=\s*["']_blank["']/.test(tag)) {
        targetBlankCount++;
        const hasNoopener = /rel\s*=\s*(?:["'][^"']*noopener[^"']*["']|\{[\s\S]*?noopener[\s\S]*?\})/.test(tag);
        const hasNoreferrer = /rel\s*=\s*(?:["'][^"']*noreferrer[^"']*["']|\{[\s\S]*?noreferrer[\s\S]*?\})/.test(tag);
        if (!hasNoopener || !hasNoreferrer) {
          const line = content.slice(0, match.index).split("\n").length;
          console.error(`[ERROR] ${rel}:${line}: target="_blank" missing rel="noopener noreferrer"`);
          errors++;
        }
      }
    }
  }
}

console.log(`[audit:links] Checked ${files.length} files (${targetBlankCount} target="_blank" links).`);
console.log("[audit:links] Auth-gated URLs (expected, see src/data/siteConstants.ts):");
for (const hint of AUTH_GATED_HINTS) {
  console.log(`  - ${hint.host}: ${hint.reason}`);
}

if (errors > 0) {
  console.error(`[audit:links] FAILED with ${errors} issue(s).`);
  process.exit(1);
}

console.log("[audit:links] PASSED with 0 issues.");
