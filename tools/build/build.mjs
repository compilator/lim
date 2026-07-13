#!/usr/bin/env node
/**
 * LIM production build — Runtime + Shared → dist/
 * Lab, Philosophy, and repo docs are excluded by default.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");

function copyDir(src, dest, filter) {
  if (!existsSync(src)) return;
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    if (entry === ".DS_Store") continue;
    const from = join(src, entry);
    const to = join(dest, entry);
    if (statSync(from).isDirectory()) {
      if (entry === "originals" || entry === "node_modules") continue;
      copyDir(from, to, filter);
    } else if (!filter || filter(from, entry)) {
      cpSync(from, to);
    }
  }
}

function copyFile(src, dest) {
  if (!existsSync(src)) return;
  mkdirSync(join(dest, ".."), { recursive: true });
  cpSync(src, dest);
}

function rm(p) {
  if (existsSync(p)) rmSync(p, { recursive: true, force: true });
}

console.log("▸ Cleaning dist/…");
rm(dist);
mkdirSync(dist, { recursive: true });

console.log("▸ Copying runtime/web → dist/…");
copyDir(join(root, "runtime/web"), dist);

console.log("▸ Merging runtime/assets + shared → dist/assets/…");
const assets = join(dist, "assets");
mkdirSync(join(assets, "css"), { recursive: true });
mkdirSync(join(assets, "js"), { recursive: true });
mkdirSync(join(assets, "media"), { recursive: true });

copyDir(join(root, "runtime/assets/css"), join(assets, "css"));
copyDir(join(root, "runtime/assets/js"), join(assets, "js"));
copyDir(join(root, "runtime/assets/media"), join(assets, "media"));

copyFile(join(root, "shared/tokens/tokens.css"), join(assets, "css/tokens.css"));
copyDir(join(root, "shared/i18n"), join(assets, "i18n"));
copyDir(join(root, "shared/icons"), join(assets, "icons"));
copyDir(join(root, "shared/vendor"), join(assets, "vendor"));
copyFile(join(root, "shared/logo/favicon.svg"), join(assets, "favicon.svg"));

// Strip artifacts that must never ship
const junkPatterns = [
  /\.psd$/i,
  /01_living_mountain/i,
  /02_living_mountain/i,
  /03_living_mountain/i,
  /mountain_day/i,
  /mountain_night/i,
  /hero-atmosphere/i,
  /day\.jpe?g$/i,
  /night\.jpe?g$/i,
  /-layer\.webp$/i,
  /preview\.webp$/i,
  /Архив\.zip$/i,
  /main\.tsx$/i
];

function walkPrune(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "originals") {
        rm(full);
        continue;
      }
      walkPrune(full);
    } else if (junkPatterns.some((re) => re.test(entry) || re.test(full))) {
      rm(full);
    }
  }
}

walkPrune(dist);

console.log("✓ Build complete → dist/");
