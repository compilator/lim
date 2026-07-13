/* theme.js — day/night theme persistence (LIM) */

(function () {
  var KEY = "lim-theme";
  var LEGACY = "sil-theme";
  var bound = false;

  function normalize(value) {
    if (value === "night" || value === "dark") return "night";
    if (value === "day" || value === "light") return "day";
    return null;
  }

  function migrateLegacy() {
    try {
      var saved = normalize(localStorage.getItem(KEY));
      if (saved) {
        localStorage.setItem(KEY, saved);
        localStorage.removeItem(LEGACY);
        return saved;
      }
      var legacy = normalize(localStorage.getItem(LEGACY));
      if (legacy) {
        localStorage.setItem(KEY, legacy);
        localStorage.removeItem(LEGACY);
        return legacy;
      }
    } catch (e) {}
    return null;
  }

  function getPreferred() {
    var migrated = migrateLegacy();
    if (migrated) return migrated;
    var current = normalize(document.documentElement.getAttribute("data-theme"));
    if (current) return current;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day";
  }

  function apply(theme) {
    theme = normalize(theme) || "day";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.dataset.theme = theme;
    var dark = theme === "night";
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", String(dark));
      buttons[i].setAttribute("aria-checked", String(dark));
    }
    try {
      localStorage.setItem(KEY, theme);
      localStorage.removeItem(LEGACY);
    } catch (e) {}
    if (window.LIM && window.LIM.homeHero) window.LIM.homeHero.sync();
    window.dispatchEvent(new CustomEvent("lim:themechange", { detail: { theme: theme } }));
  }

  apply(getPreferred());

  function api() {
    return {
      get: function () {
        return normalize(document.documentElement.getAttribute("data-theme")) || "day";
      },
      set: apply,
      toggle: function () {
        apply(api().get() === "night" ? "day" : "night");
      },
      bind: function () {
        if (bound) return;
        bound = true;
        document.addEventListener("click", function (e) {
          var btn = e.target.closest("[data-theme-toggle]");
          if (!btn) return;
          api().toggle();
        });
        document.addEventListener("keydown", function (e) {
          var btn = e.target.closest("[data-theme-toggle]");
          if (!btn) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            api().toggle();
          }
        });
      }
    };
  }

  window.LIM = window.LIM || {};
  window.LIM.theme = api();
  window.LIMTheme = window.LIM.theme;
})();
