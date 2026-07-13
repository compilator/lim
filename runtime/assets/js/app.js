/* app.js — boot (LIM) */

(function () {
  /* Feature freeze: Flow paused until navigation stabilizes (stabilization pass). */
  var FLOW_ENABLED = false;
  function stampVersions() {
    var stamps = document.querySelectorAll("[data-lim-version]");
    var version = (window.LIM && window.LIM.version) || "1.0";
    var library = (window.LIM && window.LIM.libraryVersion) || "0.1";
    var label;
    if (window.LIM && window.LIM.i18n) {
      label = window.LIM.i18n.t("meta.versionLabel", {
        version: version,
        library: library
      });
      if (label === "meta.versionLabel") label = null;
    }
    if (!label) {
      var isRu =
        window.LIM && window.LIM.i18n && window.LIM.i18n.getLanguage() === "ru";
      label = isRu
        ? "Логика интерфейсных моделей v" + version + " · Библиотека интерфейсов v" + library
        : "Layered Interface Method v" + version + " · Interface Library v" + library;
    }
    for (var i = 0; i < stamps.length; i++) {
      stamps[i].textContent = label;
    }
  }

  function bootModules() {
    if (window.LIM && window.LIM.switches) window.LIM.switches.bind();
    if (window.LIM && window.LIM.theme) window.LIM.theme.bind();
    else if (window.LIMTheme) window.LIMTheme.bind();

    var scrollApi = (window.LIM && window.LIM.scroll) || window.LIMScroll;
    var scrollState = scrollApi ? scrollApi.init() : { reduced: false };

    var navApi = (window.LIM && window.LIM.navigation) || window.LIMNavigation;
    if (navApi) navApi.init();

    var motionApi = (window.LIM && window.LIM.motion) || window.LIMMotion;
    if (motionApi) motionApi.init(scrollState.reduced);

    var heroReady = Promise.resolve();
    if (window.LIM && window.LIM.Hero) {
      heroReady = Promise.resolve(
        window.LIM.Hero.init({ reduced: scrollState.reduced })
      );
    }

    heroReady.then(function () {
      if (window.LIM && window.LIM.homeHero) {
        window.LIM.homeHero.init(scrollState.reduced);
      }
    });

    var libApi = (window.LIM && window.LIM.library) || window.LIMLibrary;
    if (libApi) libApi.init();

    var detailApi = (window.LIM && window.LIM.detail) || window.LIMDetail;
    if (detailApi) detailApi.init();

    if (window.LIM && window.LIM.chapterNav) window.LIM.chapterNav.init();
    if (window.LIM && window.LIM.aiPrompt) window.LIM.aiPrompt.init();
    if (window.LIM && window.LIM.readingRail) window.LIM.readingRail.init();

    if (FLOW_ENABLED && window.LIM && window.LIM.flow) {
      window.LIM.flow.init({ reduced: scrollState.reduced });
    }

    stampVersions();
  }

  function boot() {
    document.documentElement.classList.add("js-ready");
    var i18n = window.LIM && window.LIM.i18n;
    if (i18n && i18n.init) {
      i18n.init().then(bootModules).catch(bootModules);
    } else {
      bootModules();
    }

    window.addEventListener("lim:languagechange", function () {
      if (window.LIM && window.LIM.chapterNav) window.LIM.chapterNav.init();
      if (window.LIM && window.LIM.navigation && window.LIM.navigation.buildToc) {
        window.LIM.navigation.buildToc();
      }
      if (window.LIM && window.LIM.aiPrompt) {
        document.querySelectorAll("[data-ai-prompt]").forEach(function (el) {
          el.removeAttribute("data-ai-ready");
        });
        window.LIM.aiPrompt.init();
      }
      if (window.LIM && window.LIM.library) window.LIM.library.init();
      if (window.LIM && window.LIM.readingRail) window.LIM.readingRail.init();
      if (window.LIM && window.LIM.homeHero) {
        var reduced =
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var heroReady = Promise.resolve();
        if (window.LIM.Hero) {
          heroReady = Promise.resolve(window.LIM.Hero.init({ reduced: reduced }));
        }
        heroReady.then(function () {
          window.LIM.homeHero.init(reduced);
        });
      }
      if (window.LIM && window.LIM.detail) window.LIM.detail.render && window.LIM.detail.render();
      stampVersions();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
