/* hero-theme.js — synchronized reveal crossfade (sky + mountains) */

(function () {
  var HERO_ENV_TRANSITION_MS = 1800;

  function normalize(theme) {
    return theme === "night" ? "night" : "day";
  }

  function readGlobalTheme() {
    var t =
      document.documentElement.getAttribute("data-theme") ||
      document.documentElement.dataset.theme ||
      "day";
    return normalize(t);
  }

  function clearLayerState(layer) {
    layer.classList.remove("is-current", "is-beneath", "is-exiting", "is-fading", "is-instant");
  }

  function createThemeController(root, options) {
    var current = readGlobalTheme();
    var reduced = !!(options && options.reduced);
    var onChange = options.onChange || function () {};
    var transitionTimer = null;
    var transitionId = 0;

    function transitionMs() {
      if (reduced) return 0;
      return HERO_ENV_TRANSITION_MS;
    }

    function applyInstant(theme) {
      theme = normalize(theme);
      var layers = root.querySelectorAll('[data-hero-layer="sky"]');
      for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        clearLayerState(layer);
        var active = layer.getAttribute("data-hero-theme-layer") === theme;
        if (active) {
          layer.classList.add("is-current");
        }
      }
    }

    function applyDom(theme, instant, fromTheme) {
      theme = normalize(theme);
      fromTheme = normalize(fromTheme !== undefined ? fromTheme : current);
      root.classList.toggle("is-day", theme === "day");
      root.classList.toggle("is-night", theme === "night");
      root.dataset.heroTheme = theme;

      if (instant || reduced || transitionMs() === 0) {
        if (transitionTimer) {
          window.clearTimeout(transitionTimer);
          transitionTimer = null;
        }
        applyInstant(theme);
        return;
      }

      if (theme === fromTheme) return;

      var layers = root.querySelectorAll('[data-hero-layer="sky"]');
      var outgoing = [];
      var incoming = [];

      for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        var layerTheme = layer.getAttribute("data-hero-theme-layer");
        clearLayerState(layer);
        if (layerTheme === fromTheme) outgoing.push(layer);
        if (layerTheme === theme) incoming.push(layer);
      }

      if (!outgoing.length || !incoming.length) {
        applyInstant(theme);
        return;
      }

      transitionId++;
      var activeTransition = transitionId;

      for (var b = 0; b < incoming.length; b++) {
        incoming[b].classList.add("is-beneath");
      }
      for (var x = 0; x < outgoing.length; x++) {
        outgoing[x].classList.add("is-exiting");
      }

      if (outgoing[0]) outgoing[0].offsetHeight;

      for (var f = 0; f < outgoing.length; f++) {
        outgoing[f].classList.add("is-fading");
      }

      if (transitionTimer) window.clearTimeout(transitionTimer);

      var done = false;
      function finish() {
        if (done || activeTransition !== transitionId) return;
        done = true;
        if (transitionTimer) {
          window.clearTimeout(transitionTimer);
          transitionTimer = null;
        }
        applyInstant(theme);
      }

      var remaining = outgoing.length;
      function onLayerEnd(e) {
        if (e.propertyName !== "opacity") return;
        remaining--;
        if (remaining <= 0) finish();
      }

      for (var j = 0; j < outgoing.length; j++) {
        outgoing[j].addEventListener("transitionend", onLayerEnd);
      }

      transitionTimer = window.setTimeout(finish, transitionMs() + 80);
    }

    function setTheme(theme, instant) {
      theme = normalize(theme);
      if (theme === current && !instant) return;
      var fromTheme = current;
      applyDom(theme, !!instant, fromTheme);
      current = theme;
      if (fromTheme !== theme || instant) onChange(theme, !!instant);
    }

    function onThemeEvent(e) {
      var theme =
        e && e.detail && e.detail.theme ? normalize(e.detail.theme) : readGlobalTheme();
      if (theme === current) return;
      var fromTheme = current;
      applyDom(theme, false, fromTheme);
      current = theme;
      onChange(theme, false);
    }

    function bind() {
      window.addEventListener("lim:themechange", onThemeEvent);
    }

    function unbind() {
      window.removeEventListener("lim:themechange", onThemeEvent);
      if (transitionTimer) {
        window.clearTimeout(transitionTimer);
        transitionTimer = null;
      }
    }

    applyInstant(current);

    return {
      get: function () {
        return current;
      },
      set: setTheme,
      bind: bind,
      unbind: unbind,
      transitionMs: transitionMs
    };
  }

  window.LIM = window.LIM || {};
  window.LIM.HeroTheme = {
    create: createThemeController,
    normalize: normalize,
    readGlobal: readGlobalTheme,
    transitionMs: HERO_ENV_TRANSITION_MS
  };
})();
