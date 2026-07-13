#!/usr/bin/env node
/**
 * Production packaging for Beget upload.
 * Uses existing `npm run build`, then lightly minifies HTML/CSS/JS/JSON in dist/
 * without changing architecture. Falls back gracefully if optional tools missing.
 */
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const dist = path.join(root, "dist");
const require = createRequire(import.meta.url);

function run(cmd, args) {
  const res = spawnSync(cmd, args, { cwd: root, stdio: "inherit" });
  if (res.status !== 0) process.exit(res.status || 1);
}

console.log("▸ npm run build");
run("npm", ["run", "build"]);

function walk(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir)) {
    if (e === ".DS_Store") continue;
    const full = path.join(dir, e);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, exts, out);
    else if (exts.some((x) => e.endsWith(x))) out.push(full);
  }
  return out;
}

let htmlMin = 0;
let cssMin = 0;
let jsMin = 0;
let jsonMin = 0;

// JSON minify (always available)
for (const file of walk(dist, [".json"])) {
  if (file.includes("node_modules")) continue;
  try {
    const raw = fs.readFileSync(file, "utf8");
    const parsed = JSON.parse(raw);
    const out = JSON.stringify(parsed);
    if (out.length < raw.length) {
      fs.writeFileSync(file, out);
      jsonMin += 1;
    }
  } catch (_) {}
}

// Optional esbuild minify for JS (skip already-min vendor)
try {
  const esbuild = require("esbuild");
  const files = walk(dist, [".js"]).filter(
    (f) => !f.includes("/vendor/") && !f.includes(".min.")
  );
  for (const file of files) {
    const code = fs.readFileSync(file, "utf8");
    if (code.length < 40) continue;
    const result = esbuild.transformSync(code, {
      loader: "js",
      minify: true,
      target: ["es2018"]
    });
    if (result.code && result.code.length < code.length) {
      fs.writeFileSync(file, result.code);
      jsMin += 1;
    }
  }
} catch (err) {
  console.warn("esbuild minify skipped:", err.message || err);
}

// Optional lightningcss
try {
  const lightning = require("lightningcss");
  for (const file of walk(dist, [".css"]).filter((f) => !f.includes("/vendor/"))) {
    const code = fs.readFileSync(file);
    const result = lightning.transform({
      filename: file,
      code,
      minify: true,
      targets: { browsers: [">= 0.5%", "not dead"] }
    });
    if (result.code) {
      fs.writeFileSync(file, result.code);
      cssMin += 1;
    }
  }
} catch (err) {
  console.warn("lightningcss minify skipped:", err.message || err);
}

// Optional html minify
try {
  const { minify } = require("html-minifier-terser");
  for (const file of walk(dist, [".html"])) {
    const html = fs.readFileSync(file, "utf8");
    // sync minify via transform not available — use child async workaround: dynamic import in top level not sync
  }
} catch (_) {}

// Lightweight HTML whitespace collapse (safe-ish for LIM docs)
for (const file of walk(dist, [".html"])) {
  let html = fs.readFileSync(file, "utf8");
  const before = html.length;
  html = html
    .replace(/<!--(?!\[if)[\s\S]*?-->/g, "")
    .replace(/\n{3,}/g, "\n\n");
  if (html.length < before) {
    fs.writeFileSync(file, html);
    htmlMin += 1;
  }
}

const sizes = {};
function dirSize(dir) {
  let n = 0;
  if (!fs.existsSync(dir)) return 0;
  for (const e of fs.readdirSync(dir)) {
    const full = path.join(dir, e);
    const st = fs.statSync(full);
    n += st.isDirectory() ? dirSize(full) : st.size;
  }
  return n;
}

sizes.distBytes = dirSize(dist);
sizes.htmlMin = htmlMin;
sizes.cssMin = cssMin;
sizes.jsMin = jsMin;
sizes.jsonMin = jsonMin;

fs.mkdirSync(path.join(root, "docs"), { recursive: true });
fs.writeFileSync(
  path.join(root, "docs", "build-size.json"),
  JSON.stringify(sizes, null, 2)
);

console.log("Production packaging complete:", sizes);
console.log("Upload the contents of dist/ to Beget site root.");
