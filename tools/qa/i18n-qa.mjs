#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function flatten(obj, prefix = "", out = []) {
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    for (const [k, v] of Object.entries(obj)) {
      flatten(v, prefix ? `${prefix}.${k}` : k, out);
    }
  } else {
    out.push(prefix);
  }
  return out;
}

function loadJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));
}

const en = loadJson("shared/i18n/en.json");
const ru = loadJson("shared/i18n/ru.json");
const ek = new Set(flatten(en));
const rk = new Set(flatten(ru));
const onlyEn = [...ek].filter((k) => !rk.has(k)).sort();
const onlyRu = [...rk].filter((k) => !ek.has(k)).sort();

const catalog = loadJson("shared/i18n/catalog.json");
const catCount = Object.keys(catalog.patterns || {}).length;

const cyr = /[А-Яа-яЁё]/;
const engWord = /\b(Header|Button|Card|Library|Foundation|Motion|Accessibility|Pattern|Ready|Preview|Planned|Desktop|Tablet|Mobile|Hover|Sticky|Drawer)\b/;

function scanJsonLeaves(obj, lang, hits, prefix = "") {
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    for (const [k, v] of Object.entries(obj)) scanJsonLeaves(v, lang, hits, prefix ? `${prefix}.${k}` : k);
  } else if (typeof obj === "string") {
    if (lang === "ru" && engWord.test(obj) && !prefix.startsWith("prompts.")) hits.push({ key: prefix, sample: obj.slice(0, 80) });
    if (lang === "en" && cyr.test(obj)) hits.push({ key: prefix, sample: obj.slice(0, 80) });
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => scanJsonLeaves(v, lang, hits, `${prefix}[${i}]`));
  }
}

const ruHits = [];
const enHits = [];
scanJsonLeaves(ru, "ru", ruHits);
scanJsonLeaves(en, "en", enHits);

console.log("=== LIM i18n QA ===");
console.log("en keys:", ek.size);
console.log("ru keys:", rk.size);
console.log("missing in ru:", onlyEn.length);
console.log("missing in en:", onlyRu.length);
if (onlyEn.length) console.log(onlyEn.slice(0, 20));
if (onlyRu.length) console.log(onlyRu.slice(0, 20));
console.log("catalog patterns:", catCount);
console.log("RU UI strings with EN terms (excl. prompts):", ruHits.length);
ruHits.slice(0, 25).forEach((h) => console.log(" -", h.key, "→", h.sample));
console.log("EN strings with Cyrillic:", enHits.length);
enHits.slice(0, 10).forEach((h) => console.log(" -", h.key, "→", h.sample));

const ok = onlyEn.length === 0 && onlyRu.length === 0 && catCount === 177 && enHits.length === 0;
process.exit(ok ? 0 : 1);
