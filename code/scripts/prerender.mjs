import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const viteRequire = createRequire(require.resolve("vite"));
const { build: esbuild } = viteRequire("esbuild");

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..");
const DIST_DIR = path.join(ROOT, "dist");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");
const ENTRY_TS = path.join(ROOT, "src", "prerender", "buildHtml.ts");
const TMP_BUNDLE = path.join(ROOT, "node_modules", ".tmp", "prerender-bundle.mjs");

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceMeta(html, page) {
  let out = html;

  // Title
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(page.title)}</title>`);

  // Description
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeAttr(page.description)}" />`
  );

  // Robots
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${page.noIndex ? "noindex, nofollow" : "index, follow"}" />`
  );

  // Canonical
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeAttr(page.canonicalUrl)}" />`
  );

  // Open Graph
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeAttr(page.canonicalUrl)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(page.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeAttr(page.description)}" />`
  );

  // Twitter / X
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`
  );

  // JSON-LD (replace existing Person script block with route-specific structured data)
  const ldScripts = page.jsonLd
    .map(
      (obj) =>
        `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`
    )
    .join("\n    ");
  out = out.replace(
    /<!-- Structured Data \(JSON-LD\) -->[\s\S]*?<\/script>/,
    `<!-- Structured Data (JSON-LD) -->\n    ${ldScripts}`
  );

  // Replace the full <div id="root">...</div> container safely even with nested <div> elements
  const rootOpen = '<div id="root">';
  const rootStart = out.indexOf(rootOpen);
  if (rootStart === -1) {
    throw new Error('Could not find <div id="root"> in dist/index.html template.');
  }
  const scriptAfterRoot = out.indexOf('<script type="module"', rootStart);
  const bodyCloseAfterRoot = out.indexOf("</body>", rootStart);
  const boundary =
    scriptAfterRoot !== -1 && scriptAfterRoot < bodyCloseAfterRoot
      ? scriptAfterRoot
      : bodyCloseAfterRoot;
  if (boundary === -1) {
    throw new Error("Could not find closing boundary after #root in dist/index.html template.");
  }
  const rootCloseEnd = out.lastIndexOf("</div>", boundary);
  if (rootCloseEnd === -1 || rootCloseEnd < rootStart) {
    throw new Error("Could not find closing </div> for #root in dist/index.html template.");
  }
  out =
    out.slice(0, rootStart) +
    `<div id="root">${page.bodyHtml}</div>` +
    out.slice(rootCloseEnd + "</div>".length);

  return out;
}

async function run() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing built template at ${TEMPLATE_PATH}. Run vite build first.`);
  }

  fs.mkdirSync(path.dirname(TMP_BUNDLE), { recursive: true });

  await esbuild({
    entryPoints: [ENTRY_TS],
    outfile: TMP_BUNDLE,
    bundle: true,
    platform: "node",
    format: "esm",
    target: "node20",
    loader: { ".ts": "ts" },
    alias: { "@": path.join(ROOT, "src") },
    logLevel: "silent",
  });

  const { buildAllPrerenderPages } = await import(`file://${TMP_BUNDLE}?t=${Date.now()}`);
  const pages = buildAllPrerenderPages();
  const template = fs.readFileSync(TEMPLATE_PATH, "utf8");

  for (const page of pages) {
    const html = replaceMeta(template, page);
    const outPath = path.join(DIST_DIR, page.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf8");
  }

  console.log(`[prerender] Generated ${pages.length} static crawler-readable HTML routes in dist/:`);
  for (const page of pages) {
    console.log(`  - ${page.route} -> dist/${page.outFile}`);
  }
}

run().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
