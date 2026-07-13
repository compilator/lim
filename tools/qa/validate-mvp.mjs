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

function formatKb(bytes) {
  return Math.round(bytes / 1024) + " KB";
}

function checkLandscapeAssetBudgets() {
  const heroDir = path.join(root, "runtime/assets/media/hero");
  if (!fs.existsSync(heroDir)) return;

  const budgets = {
    mobile: { target: 350 * 1024, warn: 500 * 1024 },
    tablet: { target: 650 * 1024, warn: 900 * 1024 },
    desktop: { target: 1200 * 1024, warn: 1500 * 1024 },
    legacy: { target: 1200 * 1024, warn: 1500 * 1024 }
  };

  const tierPattern =
    /^mountain_(day|night)-layer-(mobile|tablet|desktop)\.webp$/i;
  const legacyPattern = /^mountain_(day|night)-layer\.webp$/i;
  const warnings = [];

  for (const name of fs.readdirSync(heroDir)) {
    if (!name.endsWith(".webp")) continue;
    const full = path.join(heroDir, name);
    const size = fs.statSync(full).size;
    let tier = null;

    const responsive = name.match(tierPattern);
    if (responsive) {
      tier = responsive[2].toLowerCase();
    } else if (legacyPattern.test(name)) {
      tier = "legacy";
    } else {
      continue;
    }

    const budget = budgets[tier];
    if (size > budget.warn) {
      warnings.push(
        `WARN landscape asset over budget: ${name} (${formatKb(size)}, ${tier} warn > ${formatKb(budget.warn)}, target ≤ ${formatKb(budget.target)})`
      );
    } else if (tier !== "legacy" && size > budget.target) {
      warnings.push(
        `NOTE landscape asset above target: ${name} (${formatKb(size)}, ${tier} target ≤ ${formatKb(budget.target)})`
      );
    }
  }

  const expected = [
    "mountain_day-layer-mobile.webp",
    "mountain_day-layer-tablet.webp",
    "mountain_day-layer-desktop.webp",
    "mountain_night-layer-mobile.webp",
    "mountain_night-layer-tablet.webp",
    "mountain_night-layer-desktop.webp"
  ];

  const missing = expected.filter((name) => !fs.existsSync(path.join(heroDir, name)));
  if (missing.length) {
    warnings.push(
      `NOTE responsive landscape files not yet in Runtime (${missing.length}/6): legacy fallback active`
    );
  }

  if (warnings.length) {
    console.log("\n▸ Landscape asset budgets");
    for (const line of warnings) console.log(line);
  }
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

checkLandscapeAssetBudgets();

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

const allowedHeroLayers =
  /assets\/media\/hero\/mountain_(day|night)-layer(-(mobile|tablet|desktop))?\.webp$/i;
const bad = walk(path.join(root, "dist")).filter((f) => {
  if (allowedHeroLayers.test(f)) return false;
  return /living_mountain|hero-atmosphere|\.psd$|main\.tsx|\/src\//i.test(f);
});
if (bad.length) {
  console.error("Forbidden artifacts in dist:", bad.map((f) => path.relative(root, f)).join(", "));
  process.exit(1);
}

console.log("\nvalidate:mvp passed");
