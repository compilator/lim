#!/usr/bin/env node
/**
 * Local internal link + asset audit for LIM (no heavy deps).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const ORIGIN = "https://design.iprompter.ru";
const SKIP_DIRS = new Set(["node_modules", "dist", ".git", "archive", "philosophy"]);
const WALK_ROOTS = ["runtime/web", "lab", "dist"];
const IGNORE_HTML = new Set([
  "spatial_interface_language.html",
  "spatial_interface_language_static_backup.html"
]);

const rows = [];
let broken = 0;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir)) {
    if (entry === ".DS_Store") continue;
    const full = path.join(dir, entry);
    const st = fs.statSync(full);
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(entry)) continue;
      walk(full, out);
    } else if (entry.endsWith(".html") && !IGNORE_HTML.has(entry)) {
      out.push(full);
    }
  }
  return out;
}

function resolveAsset(clean) {
  const distFile = path.join(root, "dist", clean);
  if (fs.existsSync(distFile)) return distFile;

  const rel = clean.replace(/^assets\//, "");
  const runtimeAsset = path.join(root, "runtime/assets", rel);
  if (fs.existsSync(runtimeAsset)) return runtimeAsset;

  if (rel === "css/tokens.css") return path.join(root, "shared/tokens/tokens.css");
  if (rel.startsWith("i18n/")) return path.join(root, "shared", rel);
  if (rel.startsWith("icons/")) return path.join(root, "shared", rel);
  if (rel.startsWith("vendor/")) return path.join(root, "shared", rel);
  if (rel === "favicon.svg" || rel === "media/favicon.svg") {
    return path.join(root, "shared/logo/favicon.svg");
  }

  return path.join(root, "runtime/web", clean);
}

function resolveLocal(fromFile, href) {
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return { kind: "skip" };
  }
  if (/^https?:\/\//i.test(href)) {
    const insecure = /^http:\/\//i.test(href);
    return { kind: "external", href, insecure };
  }
  if (href.startsWith("//")) return { kind: "external", href: "https:" + href, insecure: false };

  let clean = href.split("#")[0].split("?")[0];
  if (!clean) return { kind: "skip" };

  const assetPath = clean.match(/(?:^|\/)assets\/(.+)$/);
  if (assetPath) {
    return { kind: "local", file: resolveAsset(`assets/${assetPath[1]}`), href };
  }

  if (clean.startsWith("/")) {
    clean = clean.slice(1);
    if (!clean || clean.endsWith("/")) clean = (clean || "") + "index.html";
    const distFile = path.join(root, "dist", clean);
    if (fs.existsSync(distFile)) return { kind: "local", file: distFile, href };
    return { kind: "local", file: path.join(root, "runtime/web", clean), href };
  }
  const base = path.dirname(fromFile);
  return { kind: "local", file: path.normalize(path.join(base, clean)), href };
}

function extractAttrs(html, attr) {
  const re = new RegExp(`${attr}\\s*=\\s*("([^"]*)"|'([^']*)')`, "gi");
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m[2] || m[3] || "");
  return out;
}

const htmlFiles = WALK_ROOTS.flatMap((r) => walk(path.join(root, r)));
for (const file of htmlFiles) {
  const rel = path.relative(root, file);
  const html = fs.readFileSync(file, "utf8");
  const hrefs = [
    ...extractAttrs(html, "href"),
    ...extractAttrs(html, "src"),
    ...extractAttrs(html, "srcset").flatMap((s) =>
      s.split(",").map((part) => part.trim().split(/\s+/)[0]).filter(Boolean)
    )
  ];

  for (const href of hrefs) {
    const res = resolveLocal(file, href);
    if (res.kind === "skip") continue;
    if (res.kind === "external") {
      rows.push({ file: rel, href, status: res.insecure ? "insecure-http" : "external" });
      continue;
    }
    const exists = fs.existsSync(res.file);
    if (!exists) {
      broken += 1;
      rows.push({ file: rel, href, status: "broken", expected: path.relative(root, res.file) });
    }
  }
}

const reportPath = path.join(root, "docs/reports/link-audit.md");
const brokenRows = rows.filter((r) => r.status === "broken");
const md = [
  "# Link audit",
  "",
  `Generated: ${new Date().toISOString()}`,
  "",
  `- HTML files scanned: ${htmlFiles.length}`,
  `- Broken links: ${brokenRows.length}`,
  "",
  brokenRows.length
    ? brokenRows.map((r) => `- **${r.file}** → \`${r.href}\` (expected \`${r.expected}\`)`).join("\n")
    : "No broken internal links.",
  ""
].join("\n");

fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, md);

console.log(`Scanned ${htmlFiles.length} HTML files`);
console.log(`Broken: ${brokenRows.length}`);
if (brokenRows.length) {
  brokenRows.slice(0, 20).forEach((r) => console.log(`  ${r.file} → ${r.href}`));
  process.exit(1);
}
console.log("check:links passed");
