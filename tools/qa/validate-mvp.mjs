#!/usr/bin/env node
/**
 * Lightweight MVP validation gate for LIM.
 */
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function run(cmd, args) {
  console.log(`\n▸ ${cmd} ${args.join(" ")}`);
  const res = spawnSync(cmd, args, { cwd: root, stdio: "inherit", shell: false });
  if (res.status !== 0) {
    console.error(`Failed: ${cmd} ${args.join(" ")}`);
    process.exit(res.status || 1);
  }
}

function checkExists(rel) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) {
    console.error(`Missing required file: ${rel}`);
    process.exit(1);
  }
  console.log(`OK ${rel}`);
}

console.log("=== LIM validate:mvp ===");

checkExists("runtime/web/index.html");
checkExists("runtime/web/documentation.html");
checkExists("runtime/web/interface-library.html");
checkExists("runtime/web/404.html");
checkExists("runtime/web/robots.txt");
checkExists("runtime/web/sitemap.xml");
checkExists("runtime/web/.htaccess");
checkExists("shared/i18n/en.json");
checkExists("shared/i18n/ru.json");
checkExists("shared/i18n/catalog.json");
checkExists("shared/logo/favicon.svg");

run("node", ["tools/qa/check-i18n.mjs"]);
run("node", ["tools/qa/check-links.mjs"]);
run("node", ["tools/build/build.mjs"]);

for (const rel of [
  "dist/index.html",
  "dist/404.html",
  "dist/robots.txt",
  "dist/sitemap.xml",
  "dist/.htaccess",
  "dist/assets/i18n/en.json",
  "dist/assets/i18n/catalog.json",
  "dist/assets/favicon.svg"
]) {
  checkExists(rel);
}

// No Living Mountain artifacts in dist
function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir)) {
    const full = path.join(dir, e);
    if (fs.statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

const bad = walk(path.join(root, "dist")).filter((f) =>
  /mountain|living_mountain|hero-atmosphere|\.psd$|main\.tsx|\/src\//i.test(f)
);
if (bad.length) {
  console.error("Forbidden artifacts in dist:", bad.map((f) => path.relative(root, f)).join(", "));
  process.exit(1);
}

console.log("\nvalidate:mvp passed");
