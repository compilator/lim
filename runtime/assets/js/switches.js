/* switches.js — theme + language switch components (LIM) */

(function () {
  var SUN =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="3.4" stroke="currentColor" stroke-width="1.7"/><path d="M12 2.8v1.7M12 19.5v1.7M2.8 12h1.7M19.5 12h1.7M5.1 5.1l1.2 1.2M17.7 17.7l1.2 1.2M18.9 5.1l-1.2 1.2M6.3 17.7l-1.2 1.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  var MOON =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 14.2A6.6 6.6 0 0 1 9.8 6 6.9 6.9 0 1 0 18 14.2Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var FLAG_US =
    '<svg class="lim-flag" viewBox="0 0 16 12" aria-hidden="true"><rect width="16" height="12" fill="#b22234"/><rect y="1.0" width="16" height="1" fill="#fff"/><rect y="3" width="16" height="1" fill="#fff"/><rect y="5" width="16" height="1" fill="#fff"/><rect y="7" width="16" height="1" fill="#fff"/><rect y="9" width="16" height="1" fill="#fff"/><rect y="11" width="16" height="1" fill="#fff"/><rect width="7" height="6.5" fill="#3c3b6e"/></svg>';
  var FLAG_RU =
    '<svg class="lim-flag" viewBox="0 0 16 12" aria-hidden="true"><rect width="16" height="4" fill="#fff"/><rect y="4" width="16" height="4" fill="#0039a6"/><rect y="8" width="16" height="4" fill="#d52b1e"/></svg>';

  function isNightTheme() {
    var t = document.documentElement.getAttribute("data-theme");
    return t === "night" || t === "dark";
  }

  function themeHtml() {
    return (
      '<button type="button" class="lim-switch lim-switch--theme" data-theme-toggle data-lim-theme-switch role="switch" aria-checked="false" aria-label="Color theme">' +
      '<span class="lim-switch__track" aria-hidden="true"><span class="lim-switch__glow"></span></span>' +
      '<span class="lim-switch__knob" aria-hidden="true">' +
      '<span class="lim-switch__icon lim-switch__icon--sun is-active">' +
      SUN +
      "</span>" +
      '<span class="lim-switch__icon lim-switch__icon--moon">' +
      MOON +
      "</span></span></button>"
    );
  }

  function langHtml() {
    return (
      '<button type="button" class="lim-switch lim-switch--lang is-en" data-language-switch role="switch" aria-checked="false" aria-label="Language">' +
      '<span class="lim-switch__track" aria-hidden="true"></span>' +
      '<span class="lim-switch__knob" aria-hidden="true">' +
      '<span class="lim-switch__icon lim-switch__icon--en is-active">' +
      FLAG_US +
      "</span>" +
      '<span class="lim-switch__icon lim-switch__icon--ru">' +
      FLAG_RU +
      "</span></span></button>"
    );
  }

  function syncThemeSwitch(btn) {
    var dark = isNightTheme();
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    btn.setAttribute("aria-checked", dark ? "true" : "false");
    var sun = btn.querySelector(".lim-switch__icon--sun");
    var moon = btn.querySelector(".lim-switch__icon--moon");
    if (sun) sun.classList.toggle("is-active", !dark);
    if (moon) moon.classList.toggle("is-active", dark);
    var label =
      window.LIM && window.LIM.i18n
        ? dark
          ? window.LIM.i18n.t("theme.toLight")
          : window.LIM.i18n.t("theme.toDark")
        : dark
          ? "Switch to light theme"
          : "Switch to dark theme";
    btn.setAttribute("aria-label", label);
  }

  function syncLangSwitch(btn) {
    var lang = (window.LIM && window.LIM.i18n && window.LIM.i18n.getLanguage()) || "en";
    var isRu = lang === "ru";
    btn.classList.toggle("is-ru", isRu);
    btn.classList.toggle("is-en", !isRu);
    btn.setAttribute("aria-checked", isRu ? "true" : "false");
    var en = btn.querySelector(".lim-switch__icon--en");
    var ru = btn.querySelector(".lim-switch__icon--ru");
    if (en) en.classList.toggle("is-active", !isRu);
    if (ru) ru.classList.toggle("is-active", isRu);
  }

  function mount() {
    var langSlots = document.querySelectorAll("[data-lim-lang-switch]");
    for (var i = 0; i < langSlots.length; i++) {
      if (langSlots[i].getAttribute("data-ready") === "true") continue;
      langSlots[i].innerHTML = langHtml();
      langSlots[i].setAttribute("data-ready", "true");
    }

    var themeSlots = document.querySelectorAll("[data-lim-theme-switch-slot]");
    for (var t = 0; t < themeSlots.length; t++) {
      if (themeSlots[t].getAttribute("data-ready") === "true") continue;
      themeSlots[t].innerHTML = themeHtml();
      themeSlots[t].setAttribute("data-ready", "true");
    }

    var combined = document.querySelectorAll("[data-lim-switches]");
    for (var c = 0; c < combined.length; c++) {
      if (combined[c].getAttribute("data-ready") === "true") continue;
      combined[c].innerHTML = langHtml() + themeHtml();
      combined[c].setAttribute("data-ready", "true");
    }

    var legacy = document.querySelectorAll(
      "button.theme-toggle[data-theme-toggle]:not([data-lim-theme-switch])"
    );
    for (var l = 0; l < legacy.length; l++) {
      var wrap = document.createElement("span");
      wrap.innerHTML = themeHtml();
      legacy[l].replaceWith(wrap.firstChild);
    }

    document.querySelectorAll("[data-lim-theme-switch]").forEach(syncThemeSwitch);
    document.querySelectorAll("[data-language-switch]").forEach(syncLangSwitch);
  }

  function bind() {
    mount();
    if (window.LIM && window.LIM.theme && window.LIM.theme.bind) window.LIM.theme.bind();
    document.querySelectorAll("[data-lim-theme-switch]").forEach(syncThemeSwitch);
    document.querySelectorAll("[data-language-switch]").forEach(syncLangSwitch);

    window.addEventListener("lim:themechange", function () {
      document.querySelectorAll("[data-lim-theme-switch]").forEach(syncThemeSwitch);
    });

    window.addEventListener("lim:languagechange", function () {
      document.querySelectorAll("[data-language-switch]").forEach(syncLangSwitch);
      document.querySelectorAll("[data-lim-theme-switch]").forEach(syncThemeSwitch);
    });
  }

  window.LIM = window.LIM || {};
  window.LIM.switches = {
    mount: mount,
    bind: bind,
    themeHtml: themeHtml,
    langHtml: langHtml
  };
})();
