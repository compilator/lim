#!/usr/bin/env node
/**
 * Optional Lighthouse runner. Skips with exit 0 if lighthouse/chrome unavailable.
 */
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "docs", "reports", "lighthouse");

if (!fs.existsSync(path.join(root, "dist", "index.html"))) {
  console.error("dist/ missing — run npm run build first");
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

const has = spawnSync("npx", ["--yes", "lighthouse", "--version"], {
  encoding: "utf8"
});
if (has.status !== 0) {
  console.warn("Lighthouse not available — skip. Install Chrome and retry.");
  process.exit(0);
}

console.log("Start static server on :4173 and run Lighthouse manually if this spawn fails.");
console.log("Recommended:");
console.log("  npx serve dist -l 4173");
console.log("  npx lighthouse http://127.0.0.1:4173/ --output=html --output-path=docs/lighthouse/desktop.html --preset=desktop --chrome-flags=\"--headless\"");
console.log("  npx lighthouse http://127.0.0.1:4173/ --output=html --output-path=docs/lighthouse/mobile.html --form-factor=mobile --screenEmulation.mobile --chrome-flags=\"--headless\"");
process.exit(0);
