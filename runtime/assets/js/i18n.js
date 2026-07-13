/* i18n.js — Layered Interface Method localization */

(function (global) {
  var KEY = "lim-language";
  var AI_KEY = "lim-translate-ai-prompts";
  var SUPPORTED = { en: true, ru: true };
  var cache = {};
  var current = "en";
  var reduced = false;
  var translateAi = false;

  function detectBrowserLanguage() {
    try {
      var nav = (navigator.language || navigator.userLanguage || "en").toLowerCase();
      if (nav.indexOf("ru") === 0) return "ru";
    } catch (e) {}
    return "en";
  }

  function getLanguage() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved && SUPPORTED[saved]) return saved;
    } catch (e) {}
    return "en";
  }

  function getTranslateAiPrompts() {
    try {
      return localStorage.getItem(AI_KEY) === "1";
    } catch (e) {}
    return false;
  }

  function setTranslateAiPrompts(on) {
    translateAi = !!on;
    try {
      localStorage.setItem(AI_KEY, translateAi ? "1" : "0");
    } catch (e) {}
    global.dispatchEvent(
      new CustomEvent("lim:aiprompttranslatechange", { detail: { enabled: translateAi } })
    );
    return translateAi;
  }

  function resolvePath(obj, path) {
    var parts = String(path).split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (!cur || typeof cur !== "object") return null;
      cur = cur[parts[i]];
    }
    return cur == null ? null : cur;
  }

  function translate(key, vars) {
    var dict = cache[current] || {};
    var value = resolvePath(dict, key);
    // No cross-language fallback — missing keys stay visible as the key.
    if (value == null) return key;
    if (typeof value !== "string") return value;
    if (!vars) return value;
    return value.replace(/\{(\w+)\}/g, function (_, name) {
      return vars[name] != null ? String(vars[name]) : "";
    });
  }

  function localeUrl(lang) {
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
    return base + lang + ".json";
  }

  function loadLocale(lang) {
    lang = SUPPORTED[lang] ? lang : "en";
    if (cache[lang]) return Promise.resolve(cache[lang]);
    return fetch(localeUrl(lang))
      .then(function (res) {
        if (!res.ok) throw new Error("locale");
        return res.json();
      })
      .then(function (json) {
        cache[lang] = json;
        return json;
      })
      .catch(function () {
        cache[lang] = cache[lang] || {};
        return cache[lang];
      });
  }

  function animateSwap(nodes, applyFn) {
    var list = Array.prototype.slice.call(nodes);
    if (!list.length) {
      applyFn();
      return Promise.resolve();
    }
    if (reduced) {
      applyFn();
      return Promise.resolve();
    }
    list.forEach(function (el) {
      el.classList.add("is-i18n-out");
    });
    return new Promise(function (resolve) {
      setTimeout(function () {
        applyFn();
        list.forEach(function (el) {
          el.classList.remove("is-i18n-out");
          el.classList.add("is-i18n-in");
        });
        setTimeout(function () {
          list.forEach(function (el) {
            el.classList.remove("is-i18n-in");
          });
          resolve();
        }, 280);
      }, 180);
    });
  }

  function applyMeta() {
    var metas = document.querySelectorAll("meta[data-i18n]");
    for (var i = 0; i < metas.length; i++) {
      var el = metas[i];
      var key = el.getAttribute("data-i18n");
      var attr = el.getAttribute("data-i18n-attr") || "content";
      var val = translate(key);
      if (typeof val === "string") el.setAttribute(attr, val);
    }
    // Mirror descriptor onto og:description when marked
    var ogDesc = document.querySelector('meta[property="og:description"][data-i18n]');
    if (!ogDesc) {
      ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        var descKey = ogDesc.getAttribute("data-i18n") || document.querySelector('meta[name="description"][data-i18n]');
        if (descKey && descKey.getAttribute) {
          var dk = descKey.getAttribute("data-i18n");
          var dv = translate(dk);
          if (typeof dv === "string") ogDesc.setAttribute("content", dv);
        } else if (ogDesc.getAttribute("data-i18n-sync") === "meta.descriptor") {
          var sync = translate("meta.descriptor");
          if (typeof sync === "string") ogDesc.setAttribute("content", sync);
        }
      }
    }
    var jsonLd = document.querySelectorAll("script[type='application/ld+json'][data-i18n-jsonld]");
    for (var j = 0; j < jsonLd.length; j++) {
      var script = jsonLd[j];
      var mapAttr = script.getAttribute("data-i18n-jsonld");
      try {
        var data = JSON.parse(script.textContent || "{}");
        var pairs = String(mapAttr).split(",");
        for (var p = 0; p < pairs.length; p++) {
          var pair = pairs[p].trim();
          if (!pair) continue;
          var parts = pair.split("=");
          if (parts.length !== 2) continue;
          var field = parts[0].trim();
          var fkey = parts[1].trim();
          var fval = translate(fkey);
          if (typeof fval === "string") data[field] = fval;
        }
        script.textContent = JSON.stringify(data);
      } catch (err) {}
    }
  }

  function applyStatic() {
    document.documentElement.setAttribute("lang", current === "ru" ? "ru" : "en");
    var titleEl = document.querySelector("title[data-i18n]");
    if (titleEl) {
      var titleKey = titleEl.getAttribute("data-i18n");
      var titleVal = translate(titleKey);
      if (typeof titleVal === "string") document.title = titleVal;
    }
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.tagName === "META" || el.tagName === "TITLE") continue;
      var key = el.getAttribute("data-i18n");
      var attr = el.getAttribute("data-i18n-attr");
      var val = translate(key);
      if (typeof val !== "string") continue;
      if (attr) el.setAttribute(attr, val);
      else el.textContent = val;
    }
    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var h = 0; h < htmlNodes.length; h++) {
      var hv = translate(htmlNodes[h].getAttribute("data-i18n-html"));
      if (typeof hv === "string") htmlNodes[h].innerHTML = hv;
    }
    var ph = document.querySelectorAll("[data-i18n-placeholder]");
    for (var p = 0; p < ph.length; p++) {
      ph[p].setAttribute("placeholder", translate(ph[p].getAttribute("data-i18n-placeholder")));
    }
    var aria = document.querySelectorAll("[data-i18n-aria]");
    for (var a = 0; a < aria.length; a++) {
      aria[a].setAttribute("aria-label", translate(aria[a].getAttribute("data-i18n-aria")));
    }
    applyMeta();

    var enBlocks = document.querySelectorAll("[data-lang-en]");
    for (var e = 0; e < enBlocks.length; e++) {
      enBlocks[e].hidden = current !== "en";
      enBlocks[e].setAttribute("lang", "en");
    }
    var ruBlocks = document.querySelectorAll("[data-lang-ru]");
    for (var r = 0; r < ruBlocks.length; r++) {
      ruBlocks[r].hidden = current !== "ru";
      ruBlocks[r].setAttribute("lang", "ru");
    }

    var switches = document.querySelectorAll("[data-language-switch]");
    for (var s = 0; s < switches.length; s++) {
      var sw = switches[s];
      sw.setAttribute("aria-checked", current === "ru" ? "true" : "false");
      sw.setAttribute(
        "aria-label",
        current === "ru" ? translate("language.toEn") : translate("language.toRu")
      );
      sw.classList.toggle("is-ru", current === "ru");
      sw.classList.toggle("is-en", current === "en");
    }

    var aiToggles = document.querySelectorAll("[data-ai-prompt-translate]");
    for (var t = 0; t < aiToggles.length; t++) {
      var tb = aiToggles[t];
      tb.setAttribute("aria-checked", translateAi ? "true" : "false");
      tb.classList.toggle("is-on", translateAi);
      var label = translateAi ? translate("aiPrompt.translateOn") : translate("aiPrompt.translateOff");
      tb.setAttribute("aria-label", label);
      var wrap = tb.closest(".ai-prompt-translate") || tb.parentElement;
      var text = wrap
        ? wrap.querySelector("[data-ai-prompt-translate-label]")
        : tb.querySelector("[data-ai-prompt-translate-label]");
      if (text) text.textContent = translate("aiPrompt.translateLabel");
    }
  }

  function localizedChapter(chapter) {
    if (!chapter) return null;
    var slug = chapter.slug;
    var title = translate("chapters." + slug + ".title");
    var navTitle = translate("chapters." + slug + ".navTitle");
    var description = translate("chapters." + slug + ".description");
    return {
      slug: chapter.slug,
      href: chapter.href,
      title: title !== "chapters." + slug + ".title" ? title : chapter.title,
      navTitle: navTitle !== "chapters." + slug + ".navTitle" ? navTitle : chapter.navTitle || chapter.title,
      description:
        description !== "chapters." + slug + ".description" ? description : chapter.description
    };
  }

  function promptFor(slug, opts) {
    opts = opts || {};
    var wantRu = opts.forceRu != null ? opts.forceRu : translateAi && current === "ru";
    var lang = wantRu ? "ru" : "en";
    var dict = cache[lang] || cache.en || {};
    var value = resolvePath(dict, "prompts." + slug);
    if (typeof value === "string") return value;
    if (lang === "ru" && cache.en) {
      // English is the canonical AI prompt language when RU missing or translate off.
      var enVal = resolvePath(cache.en, "prompts." + slug);
      if (typeof enVal === "string") return enVal;
    }
    if (global.LIM && global.LIM.prompts && global.LIM.prompts[slug]) return global.LIM.prompts[slug];
    var fb = resolvePath(cache.en || {}, "prompts.fallback");
    return typeof fb === "string" ? fb : "";
  }

  function setLanguage(lang, opts) {
    opts = opts || {};
    lang = SUPPORTED[lang] ? lang : "en";
    return loadLocale(lang).then(function () {
      current = lang;
      try {
        localStorage.setItem(KEY, lang);
      } catch (e) {}
      var animated = document.querySelectorAll(
        "[data-i18n], [data-i18n-placeholder], [data-i18n-html], [data-lang-en], [data-lang-ru]"
      );
      var run = function () {
        applyStatic();
        global.dispatchEvent(
          new CustomEvent("lim:languagechange", { detail: { language: lang } })
        );
      };
      if (opts.animate === false || reduced) {
        run();
        return lang;
      }
      return animateSwap(animated, run).then(function () {
        return lang;
      });
    });
  }

  function bindAiTranslate() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-ai-prompt-translate]");
      if (!btn) return;
      setTranslateAiPrompts(!translateAi);
      applyStatic();
      global.dispatchEvent(
        new CustomEvent("lim:languagechange", { detail: { language: current, reason: "ai-prompt" } })
      );
    });
  }

  function init() {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    current = getLanguage();
    translateAi = getTranslateAiPrompts();
    return loadLocale(current)
      .then(function () {
        // Always preload English for canonical AI prompts
        return loadLocale("en");
      })
      .then(function () {
        if (current === "ru") return loadLocale("ru");
      })
      .then(function () {
        applyStatic();
        bindSwitches();
        bindAiTranslate();
        return current;
      });
  }

  function bindSwitches() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-language-switch]");
      if (!btn) return;
      setLanguage(current === "en" ? "ru" : "en");
    });
    document.addEventListener("keydown", function (e) {
      var btn = e.target.closest("[data-language-switch]");
      if (!btn) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setLanguage(current === "en" ? "ru" : "en");
      }
    });
  }

  global.LIM = global.LIM || {};
  global.LIM.i18n = {
    init: init,
    setLanguage: setLanguage,
    getLanguage: getLanguage,
    translate: translate,
    t: translate,
    detectBrowserLanguage: detectBrowserLanguage,
    loadLocale: loadLocale,
    apply: applyStatic,
    localizedChapter: localizedChapter,
    promptFor: promptFor,
    getTranslateAiPrompts: getTranslateAiPrompts,
    setTranslateAiPrompts: setTranslateAiPrompts
  };
})(typeof window !== "undefined" ? window : globalThis);
