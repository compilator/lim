/* ai-prompt.js — Generate with LIM prompt blocks */

(function () {
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function estimateTokens(text) {
    var words = String(text).trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words * 1.3));
  }

  function downloadText(filename, text) {
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function t(key, fallback) {
    if (window.LIM && window.LIM.i18n) {
      var v = window.LIM.i18n.t(key);
      if (v && v !== key) return v;
    }
    return fallback || key;
  }

  function resolvePrompt(slug, custom) {
    if (custom) return custom;
    var translateAi = window.LIM && window.LIM.i18n && window.LIM.i18n.getTranslateAiPrompts
      ? window.LIM.i18n.getTranslateAiPrompts()
      : false;
    var lang = window.LIM && window.LIM.i18n ? window.LIM.i18n.getLanguage() : "en";
    var promptLang = translateAi && lang === "ru" ? "ru" : "en";

    if (slug && slug.indexOf("pattern:") === 0 && window.LIM && window.LIM.premiumPatterns) {
      var pdocs = window.LIM.premiumPatterns.get(slug.replace(/^pattern:/, ""), promptLang);
      if (pdocs && pdocs.aiPrompt) return pdocs.aiPrompt;
    }
    if (slug && window.LIM && window.LIM.premiumPatterns) {
      var docs = window.LIM.premiumPatterns.get(slug, promptLang);
      if (docs && docs.aiPrompt) return docs.aiPrompt;
    }
    if (slug && window.LIM && window.LIM.patternContentRu && promptLang === "ru" && window.LIM.patternContentRu[slug]) {
      if (window.LIM.patternContentRu[slug].aiPrompt) return window.LIM.patternContentRu[slug].aiPrompt;
    }
    if (slug && window.LIM && window.LIM.patternContent && window.LIM.patternContent[slug] && window.LIM.patternContent[slug].aiPrompt) {
      // pattern-content prompts stay English unless a RU overlay provides one
      if (promptLang === "en" || !translateAi) return window.LIM.patternContent[slug].aiPrompt;
    }
    if (window.LIM && window.LIM.i18n && window.LIM.i18n.promptFor) {
      return window.LIM.i18n.promptFor(slug, { forceRu: promptLang === "ru" });
    }
    if (window.LIM && window.LIM.prompts && window.LIM.prompts[slug]) return window.LIM.prompts[slug];
    return t(
      "prompts.fallback",
      "Create an interface following Layered Interface Method (LIM): calm hierarchy, semantic HTML, accessible interaction, light/dark themes, subtle motion, HTML/CSS/vanilla JS."
    );
  }

  function buildBlock(title, prompt, slug) {
    var tokens = estimateTokens(prompt);
    return (
      '<section class="ai-prompt-section" id="ai-prompt" aria-labelledby="ai-prompt-title">' +
      '<div class="ai-prompt-section__head">' +
      '<p class="page-hero__eyebrow">' +
      esc(t("aiPrompt.eyebrow")) +
      "</p>" +
      '<h2 id="ai-prompt-title">' +
      esc(title || t("aiPrompt.title")) +
      "</h2>" +
      "<p>" +
      esc(t("aiPrompt.description")) +
      "</p>" +
      '<div class="ai-prompt-translate">' +
      '<button type="button" class="ai-prompt-switch" data-ai-prompt-translate role="switch" aria-checked="false" aria-labelledby="ai-prompt-translate-label">' +
      '<span class="ai-prompt-switch__knob" aria-hidden="true"></span>' +
      "</button>" +
      '<span class="ai-prompt-translate__label" id="ai-prompt-translate-label" data-ai-prompt-translate-label>' +
      esc(t("aiPrompt.translateLabel")) +
      "</span>" +
      "</div>" +
      '<p class="ai-prompt-translate__hint">' +
      esc(t("aiPrompt.translateHint")) +
      "</p>" +
      "</div>" +
      '<div class="ai-prompt-card">' +
      '<div class="ai-prompt-card__bar">' +
      '<span class="ai-prompt-card__meta"><span data-token-count>' +
      tokens +
      "</span> " +
      esc(t("aiPrompt.tokens")) +
      " · LIM v" +
      ((window.LIM && window.LIM.version) || "1.0.0") +
      "</span>" +
      '<div class="ai-prompt-card__actions">' +
      '<button type="button" class="lim-btn" data-prompt-expand aria-expanded="false">' +
      esc(t("buttons.expand")) +
      "</button>" +
      '<button type="button" class="lim-btn" data-prompt-download>' +
      esc(t("buttons.download")) +
      "</button>" +
      '<button type="button" class="lim-btn lim-btn--primary" data-prompt-copy>' +
      esc(t("buttons.copy")) +
      "</button>" +
      "</div></div>" +
      '<pre class="ai-prompt-card__code" data-prompt-code tabindex="0"><code>' +
      esc(prompt) +
      "</code></pre>" +
      '<span class="u-sr-only" aria-live="polite" data-prompt-live></span>' +
      "</div></section>"
    );
  }

  function bind(root, prompt, slug) {
    var copyBtn = root.querySelector("[data-prompt-copy]");
    var downloadBtn = root.querySelector("[data-prompt-download]");
    var expandBtn = root.querySelector("[data-prompt-expand]");
    var code = root.querySelector("[data-prompt-code]");
    var live = root.querySelector("[data-prompt-live]");

    function announce(msg) {
      if (live) live.textContent = msg;
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        function done() {
          copyBtn.textContent = t("buttons.copied");
          announce(t("aiPrompt.copied"));
          setTimeout(function () {
            copyBtn.textContent = t("buttons.copy");
            announce("");
          }, 1400);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(prompt).then(done).catch(done);
        } else {
          done();
        }
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener("click", function () {
        downloadText("lim-" + (slug || "prompt") + ".txt", prompt);
        announce(t("aiPrompt.downloaded"));
      });
    }

    if (expandBtn && code) {
      expandBtn.addEventListener("click", function () {
        var open = code.classList.toggle("is-expanded");
        expandBtn.setAttribute("aria-expanded", open ? "true" : "false");
        expandBtn.textContent = open ? t("buttons.collapse") : t("buttons.expand");
      });
    }

    if (window.LIM && window.LIM.i18n && window.LIM.i18n.apply) {
      window.LIM.i18n.apply();
    }
  }

  function init() {
    if (!window.LIM) return;
    var nodes = document.querySelectorAll("[data-ai-prompt]");
    for (var i = 0; i < nodes.length; i++) {
      var root = nodes[i];
      root.removeAttribute("data-ai-ready");
      var slug = root.getAttribute("data-ai-prompt") || document.body.getAttribute("data-chapter");
      var custom = root.getAttribute("data-ai-text");
      if (!custom && slug && slug.indexOf("pattern:") === 0 && window.__LIM_PATTERN_PROMPT__) {
        custom = window.__LIM_PATTERN_PROMPT__;
      }
      var prompt = resolvePrompt(slug, custom);
      var title = root.getAttribute("data-ai-title") || t("aiPrompt.title");
      root.innerHTML = buildBlock(title, prompt, slug);
      bind(root, prompt, slug);
      root.setAttribute("data-ai-ready", "true");
    }
  }

  window.LIM = window.LIM || {};
  window.LIM.aiPrompt = { init: init, estimateTokens: estimateTokens };
})();
