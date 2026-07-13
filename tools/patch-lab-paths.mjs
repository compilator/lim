#!/usr/bin/env node
/** Patch lab HTML asset paths for standalone development. */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const labDir = join(root, "lab/mobile-navigation");

const cssMap = [
  ["../assets/css/tokens.css", "../../shared/tokens/tokens.css"],
  ["../assets/css/", "../../runtime/assets/css/"],
  ["../assets/vendor/", "../../shared/vendor/"],
  ["../assets/favicon.svg", "../../shared/logo/favicon.svg"]
];

const linkMap = [
  ["../index.html", "../../runtime/web/index.html"],
  ["../documentation.html", "../../runtime/web/documentation.html"],
  ["../interface-library.html", "../../runtime/web/interface-library.html"],
  ["../pages/", "../../runtime/web/pages/"]
];

const jsMap = [
  ["../assets/js/", "../../runtime/assets/js/"],
  ["../assets/js/mobile-navigation-lab.js", "./mobile-navigation-lab.js"]
];

for (const file of readdirSync(labDir).filter((f) => f.endsWith(".html"))) {
  let html = readFileSync(join(labDir, file), "utf8");
  for (const [from, to] of cssMap) html = html.split(from).join(to);
  for (const [from, to] of linkMap) html = html.split(from).join(to);
  for (const [from, to] of jsMap) html = html.split(from).join(to);
  html = html.replace(
    "../../runtime/assets/css/mobile-navigation-lab.css",
    "./mobile-navigation-lab.css"
  );
  writeFileSync(join(labDir, file), html);
  console.log("patched", file);
}
