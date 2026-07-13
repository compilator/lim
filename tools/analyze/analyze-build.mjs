#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const dist = path.join(root, "dist");

function sizeOf(p) {
  if (!fs.existsSync(p)) return 0;
  const st = fs.statSync(p);
  if (st.isFile()) return st.size;
  let n = 0;
  for (const e of fs.readdirSync(p)) {
    if (e === ".DS_Store") continue;
    n += sizeOf(path.join(p, e));
  }
  return n;
}

function kb(n) {
  return (n / 1024).toFixed(1) + " KB";
}

if (!fs.existsSync(dist)) {
  console.error("dist/ missing — run npm run build first");
  process.exit(1);
}

const report = {
  total: sizeOf(dist),
  css: sizeOf(path.join(dist, "assets", "css")),
  js: sizeOf(path.join(dist, "assets", "js")),
  i18n: sizeOf(path.join(dist, "assets", "i18n")),
  media: sizeOf(path.join(dist, "assets", "media")),
  vendor: sizeOf(path.join(dist, "assets", "vendor")),
};

console.log("=== LIM build analyze ===");
for (const [k, v] of Object.entries(report)) {
  console.log(k.padEnd(18), kb(v));
}

const md = `# LIM Performance / Build Size Report

Generated: ${new Date().toISOString()}

## Bundle sizes (from \`dist/\`)

| Asset group | Size |
|-------------|------|
| Total dist | ${kb(report.total)} |
| CSS | ${kb(report.css)} |
| JS (docs modules) | ${kb(report.js)} |
| i18n JSON | ${kb(report.i18n)} |
| Media | ${kb(report.media)} |
| Vendor (Font Awesome) | ${kb(report.vendor)} |

## Lighthouse

Automated Lighthouse requires Chrome on the runner. Run locally after \`npm run build\` + static server:

\`\`\`bash
npx serve dist -p 4173
npx lighthouse http://localhost:4173/ --view --preset=desktop
npx lighthouse http://localhost:4173/ --view --form-factor=mobile
\`\`\`

Or: \`npm run lighthouse\` (skips gracefully if Chrome/Lighthouse unavailable).

### Targets (acceptance)

| | Performance | Accessibility | Best Practices | SEO |
|--|-------------|---------------|----------------|-----|
| Desktop | ≥ 99 | 100 | 100 | 100 |
| Mobile | ≥ 95 | 100 | 100 | 100 |

**Honesty note:** scores must be measured on the deployed HTTPS origin or a local production build. This report records sizes; live Lighthouse numbers should be pasted after measurement.

## Optimizations shipped in MVP

- Static Runtime hero (CSS scene — no Living Mountain bundle)
- Locale JSON loaded on demand (current language + EN for prompts)
- Catalog localization fetched for library/detail only
- Pattern demos loaded per page, not all 177 on home
- Lab and Philosophy excluded from production dist/
- Legacy spatial HTML / PSD / originals excluded from dist
- .htaccess cache hints for Beget

## Known weight drivers

- Font Awesome vendor package (largest CSS/font weight)
- 177 interface HTML shells + premium content JS
- Dual-language chapter HTML bodies
`;

fs.mkdirSync(path.join(root, "docs/reports"), { recursive: true });
fs.writeFileSync(path.join(root, "docs/reports/performance-report.md"), md);
console.log("Wrote docs/reports/performance-report.md");
