/* catalog-localize.js — bilingual pattern catalog labels (LIM) */

(function (global) {
  var CATALOG = null;

  function catalogUrl() {
    var scripts = document.getElementsByTagName("script");
    var base = "assets/i18n/";
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].getAttribute("src") || "";
      if (src.indexOf("assets/js/") !== -1) {
        base = src.replace(/assets\/js\/[^/]*$/, "assets/i18n/");
        break;
      }
    }
    var path = (location.pathname || "").replace(/\\/g, "/");
    if (path.indexOf("/pages/") !== -1 || path.indexOf("/interfaces/") !== -1) {
      base = "../assets/i18n/";
    }
    return base + "catalog.json";
  }

  function load() {
    if (CATALOG) return Promise.resolve(CATALOG);
    return fetch(catalogUrl())
      .then(function (res) {
        if (!res.ok) throw new Error("catalog");
        return res.json();
      })
      .then(function (json) {
        CATALOG = json;
        return CATALOG;
      })
      .catch(function () {
        CATALOG = CATALOG || { categories: {}, patterns: {} };
        return CATALOG;
      });
  }

  function langOf() {
    if (global.LIM && global.LIM.i18n && global.LIM.i18n.getLanguage) {
      return global.LIM.i18n.getLanguage();
    }
    return "en";
  }

  function pick(node, lang) {
    if (node == null) return "";
    if (typeof node === "string") return node;
    if (typeof node === "object") {
      if (node[lang] != null) return node[lang];
      if (node.en != null) return node.en;
    }
    return "";
  }

  function getCategoryLabel(categoryKey, lang) {
    lang = lang || langOf();
    if (!CATALOG || !CATALOG.categories) return categoryKey;
    var entry = CATALOG.categories[categoryKey];
    if (!entry) return categoryKey;
    return pick(entry, lang) || categoryKey;
  }

  function localizePattern(pattern, lang) {
    if (!pattern) return pattern;
    lang = lang || langOf();
    var out = {};
    for (var k in pattern) {
      if (Object.prototype.hasOwnProperty.call(pattern, k)) out[k] = pattern[k];
    }
    out.categoryKey = pattern.category;
    var entry = CATALOG && CATALOG.patterns && CATALOG.patterns[pattern.slug];
    if (entry) {
      out.title = pick(entry.title, lang) || pattern.title;
      out.description = pick(entry.description, lang) || pattern.description;
    }
    out.category = getCategoryLabel(pattern.category, lang);
    return out;
  }

  function localizeAll(patterns, lang) {
    patterns = patterns || [];
    lang = lang || langOf();
    return patterns.map(function (p) {
      return localizePattern(p, lang);
    });
  }

  global.LIM = global.LIM || {};
  global.LIM.catalog = {
    load: load,
    ready: function () {
      return !!CATALOG;
    },
    getCategoryLabel: getCategoryLabel,
    localizePattern: localizePattern,
    localizeAll: localizeAll,
    data: function () {
      return CATALOG;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
