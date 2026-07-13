#!/usr/bin/env node
/**
 * i18n parity + mix checks for LIM.
 * Extends scripts/i18n-qa.mjs with empty-value and identical-string heuristics.
 */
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
    out.push([prefix, obj]);
  }
  return out;
}

function load(rel) {
  return JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));
}

const en = load("shared/i18n/en.json");
const ru = load("shared/i18n/ru.json");
const enLeaves = flatten(en);
const ruLeaves = flatten(ru);
const enMap = Object.fromEntries(enLeaves);
const ruMap = Object.fromEntries(ruLeaves);
const ek = new Set(Object.keys(enMap));
const rk = new Set(Object.keys(ruMap));

const onlyEn = [...ek].filter((k) => !rk.has(k)).sort();
const onlyRu = [...rk].filter((k) => !ek.has(k)).sort();
const empty = [...ek].filter((k) => {
  const a = enMap[k];
  const b = ruMap[k];
  return a === "" || b === "" || a == null || b == null;
});

const allowSame = new Set([
  "language.en",
  "language.ru",
  "footer.github",
  "navigation.github",
  "brand.abbrev",
  "brand.short",
  "meta.canonicalOrigin"
]);

const identical = [...ek].filter((k) => {
  if (allowSame.has(k)) return false;
  if (k.startsWith("prompts.")) return false; // optional RU overlays; EN may match intentionally for tokens
  if (typeof enMap[k] !== "string" || typeof ruMap[k] !== "string") return false;
  if (enMap[k].length < 3) return false;
  return enMap[k] === ruMap[k];
});

const cyr = /[А-Яа-яЁё]/;
const engUi =
  /\b(Header|Button|Library|Foundation|Accessibility|Ready|Preview|Planned|Desktop|Tablet|Mobile|Hover|Sticky)\b/;

const ruMix = [];
const enMix = [];
for (const k of ek) {
  const ev = enMap[k];
  const rv = ruMap[k];
  if (typeof rv === "string" && engUi.test(rv) && !k.startsWith("prompts.")) {
    ruMix.push(k);
  }
  if (typeof ev === "string" && cyr.test(ev)) enMix.push(k);
}

const catalog = load("shared/i18n/catalog.json");
const catN = Object.keys(catalog.patterns || {}).length;

console.log("=== LIM i18n check ===");
console.log("en keys:", ek.size);
console.log("ru keys:", rk.size);
console.log("missing in ru:", onlyEn.length);
console.log("missing in en:", onlyRu.length);
console.log("empty values:", empty.length);
console.log("identical EN=RU (review):", identical.length);
console.log("RU UI EN-term hits:", ruMix.length);
console.log("EN Cyrillic hits:", enMix.length);
console.log("catalog patterns:", catN);

if (onlyEn.length) console.log("onlyEn", onlyEn.slice(0, 20));
if (onlyRu.length) console.log("onlyRu", onlyRu.slice(0, 20));
if (empty.length) console.log("empty", empty.slice(0, 20));
if (identical.length) console.log("identical sample", identical.slice(0, 15));
if (ruMix.length) console.log("ruMix", ruMix.slice(0, 15));
if (enMix.length) console.log("enMix", enMix.slice(0, 15));

const fail =
  onlyEn.length ||
  onlyRu.length ||
  empty.length ||
  enMix.length ||
  catN !== 177 ||
  ruMix.length > 0;

process.exit(fail ? 1 : 0);
