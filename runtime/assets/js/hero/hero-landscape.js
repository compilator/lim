/* hero-landscape.js — prioritized mountain layer loading + theme crossfade */

(function () {
  var BASE = "/assets/media/hero/mountain_";
  var ASPECT = 3725 / 3276;

  var VIEWPORT_MQ = {
    mobile: "(max-width: 767px)",
    tablet: "(min-width: 768px) and (max-width: 1279px)",
    desktop: "(min-width: 1280px)"
  };

  function dims(width) {
    return { width: width, height: Math.round(width * ASPECT) };
  }

  function sourceEntry(theme, tier, width) {
    var suffix =
      tier === "legacy" ? theme + "-layer.webp" : theme + "-layer-" + tier + ".webp";
    var size = tier === "legacy" ? { width: 3276, height: 3725 } : dims(width);
    return {
      tier: tier,
      url: BASE + suffix,
      width: size.width,
      height: size.height
    };
  }

  var LANDSCAPE_SOURCES = {
    day: {
      mobile: sourceEntry("day", "mobile", 900),
      tablet: sourceEntry("day", "tablet", 1800),
      desktop: sourceEntry("day", "desktop", 2600),
      legacy: sourceEntry("day", "legacy")
    },
    night: {
      mobile: sourceEntry("night", "mobile", 900),
      tablet: sourceEntry("night", "tablet", 1800),
      desktop: sourceEntry("night", "desktop", 2600),
      legacy: sourceEntry("night", "legacy")
    }
  };

  var HERO_ENV_TRANSITION_MS = 1800;

  function normalize(theme) {
    return theme === "night" ? "night" : "day";
  }

  function normalizeViewport(viewportClass) {
    if (viewportClass === "mobile" || viewportClass === "tablet" || viewportClass === "desktop") {
      return viewportClass;
    }
    return "desktop";
  }

  function getViewportClass() {
    if (window.matchMedia(VIEWPORT_MQ.mobile).matches) return "mobile";
    if (window.matchMedia(VIEWPORT_MQ.tablet).matches) return "tablet";
    return "desktop";
  }

  function getLandscapeSourceChain(theme, viewportClass) {
    theme = normalize(theme);
    viewportClass = normalizeViewport(viewportClass || getViewportClass());
    var sources = LANDSCAPE_SOURCES[theme];
    var order = [];

    if (viewportClass === "mobile") order.push("mobile", "desktop", "legacy");
    else if (viewportClass === "tablet") order.push("tablet", "desktop", "legacy");
    else order.push("desktop", "legacy");

    var seen = {};
    var chain = [];
    for (var i = 0; i < order.length; i++) {
      var tier = order[i];
      if (seen[tier]) continue;
      seen[tier] = true;
      chain.push(sources[tier]);
    }
    return chain;
  }

  function getLandscapeSource(theme, viewportClass) {
    theme = normalize(theme);
    viewportClass = normalizeViewport(viewportClass || getViewportClass());
    var chain = getLandscapeSourceChain(theme, viewportClass);
    var primary = chain[0];
    return {
      theme: theme,
      viewportClass: viewportClass,
      tier: primary.tier,
      url: primary.url,
      width: primary.width,
      height: primary.height,
      fallbackChain: chain
    };
  }

  function readGlobalTheme() {
    var t =
      document.documentElement.getAttribute("data-theme") ||
      document.documentElement.dataset.theme ||
      "day";
    return normalize(t);
  }

  function isDev() {
    var host = window.location && window.location.hostname;
    return host === "localhost" || host === "127.0.0.1";
  }

  function scheduleSecondaryLoad(callback) {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(callback, { timeout: 2500 });
    } else {
      window.setTimeout(callback, 1200);
    }
  }

  function loadAndDecode(image) {
    return new Promise(function (resolve) {
      function finish(ok) {
        resolve(ok);
      }

      function decodeNow() {
        if (image.decode) {
          image
            .decode()
            .then(function () {
              finish(true);
            })
            .catch(function () {
              finish(false);
            });
        } else {
          finish(true);
        }
      }

      if (image.complete && image.naturalWidth > 0) {
        decodeNow();
        return;
      }

      image.addEventListener(
        "load",
        function () {
          decodeNow();
        },
        { once: true }
      );

      image.addEventListener(
        "error",
        function () {
          finish(false);
        },
        { once: true }
      );
    });
  }

  function clearMountainState(layer) {
    layer.classList.remove("is-current", "is-beneath", "is-exiting", "is-fading");
  }

  function createLandscape(root, options) {
    options = options || {};
    var reduced = !!options.reduced;
    var dayImg = null;
    var nightImg = null;
    var ready = { day: false, night: false };
    var errored = { day: false, night: false };
    var loadedAsset = { day: null, night: null };
    var visibleTheme = readGlobalTheme();
    var currentViewport = getViewportClass();
    var pendingTheme = null;
    var transitionTimer = null;
    var transitionId = 0;
    var themeBound = false;
    var viewportBound = false;
    var secondaryScheduled = false;
    var loadingTheme = { day: false, night: false };
    var viewportMql = [];

    function getImg(theme) {
      return normalize(theme) === "night" ? nightImg : dayImg;
    }

    function syncRootState() {
      var activeReady = ready[visibleTheme];
      root.classList.toggle("is-loading-landscape", !activeReady && !errored[visibleTheme]);
      root.classList.toggle("has-landscape", ready.day || ready.night);
      root.classList.toggle("has-day-landscape", ready.day);
      root.classList.toggle("has-night-landscape", ready.night);
      root.classList.toggle(
        "has-landscape-error",
        errored.day && errored.night && !ready.day && !ready.night
      );
      root.setAttribute("data-hero-landscape-viewport", currentViewport);
    }

    function applySourceDimensions(image, source) {
      image.width = source.width;
      image.height = source.height;
      image.setAttribute("data-hero-landscape-tier", source.tier);
    }

    function trySourceChain(image, chain, startIndex) {
      var index = startIndex || 0;

      function attempt() {
        if (index >= chain.length) return Promise.resolve(null);
        var source = chain[index];
        index++;
        applySourceDimensions(image, source);
        image.removeAttribute("src");
        image.src = source.url;
        return loadAndDecode(image).then(function (ok) {
          if (ok) return source;
          return attempt();
        });
      }

      return attempt();
    }

    function loadSourceChain(image, theme, viewportClass, priority) {
      var chain = getLandscapeSourceChain(theme, viewportClass);

      if (priority === "high") {
        if ("fetchPriority" in image) image.fetchPriority = "high";
        image.loading = "eager";
      } else {
        if ("fetchPriority" in image) image.fetchPriority = "low";
        image.loading = "lazy";
      }

      return trySourceChain(image, chain, 0);
    }

    function swapSourceWithoutGap(image, theme, viewportClass, priority) {
      var chain = getLandscapeSourceChain(theme, viewportClass);
      var index = 0;

      function attempt() {
        if (index >= chain.length) return Promise.resolve(null);
        var source = chain[index];
        index++;
        var probe = new Image();
        probe.decoding = "async";
        if (priority === "high" && "fetchPriority" in probe) probe.fetchPriority = "high";
        probe.src = source.url;
        return loadAndDecode(probe).then(function (ok) {
          if (!ok) return attempt();
          applySourceDimensions(image, source);
          image.src = source.url;
          return loadAndDecode(image).then(function (ok2) {
            if (!ok2) return attempt();
            return source;
          });
        });
      }

      return attempt();
    }

    function applyInstantMountain(theme) {
      theme = normalize(theme);
      var layers = root.querySelectorAll('[data-hero-layer="landscape"]');
      for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        clearMountainState(layer);
        if (layer.getAttribute("data-hero-theme-layer") === theme && ready[theme]) {
          layer.classList.add("is-current");
        }
      }
    }

    function crossfadeMountain(fromTheme, toTheme) {
      fromTheme = normalize(fromTheme);
      toTheme = normalize(toTheme);
      if (fromTheme === toTheme) return;
      if (!ready[toTheme]) return;

      var layers = root.querySelectorAll('[data-hero-layer="landscape"]');
      var outgoing = [];
      var incoming = [];

      for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        var layerTheme = layer.getAttribute("data-hero-theme-layer");
        clearMountainState(layer);
        if (layerTheme === fromTheme && ready[fromTheme]) outgoing.push(layer);
        if (layerTheme === toTheme && ready[toTheme]) incoming.push(layer);
      }

      if (!incoming.length) return;

      if (!outgoing.length || reduced) {
        applyInstantMountain(toTheme);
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
        applyInstantMountain(toTheme);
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

      transitionTimer = window.setTimeout(finish, HERO_ENV_TRANSITION_MS + 80);
    }

    function markLoaded(theme, image, source, ok) {
      theme = normalize(theme);
      loadingTheme[theme] = false;
      if (ok && source) {
        ready[theme] = true;
        errored[theme] = false;
        loadedAsset[theme] = {
          url: source.url,
          tier: source.tier,
          viewportClass: currentViewport
        };
        image.classList.add("is-loaded");
        image.classList.remove("is-error");
      } else {
        errored[theme] = true;
        loadedAsset[theme] = null;
        image.classList.add("is-error");
      }
      syncRootState();
    }

    function loadTheme(theme, priority, viewportClass) {
      theme = normalize(theme);
      viewportClass = viewportClass || currentViewport;
      var image = getImg(theme);
      if (!image) return Promise.resolve(false);

      if (
        ready[theme] &&
        loadedAsset[theme] &&
        loadedAsset[theme].viewportClass === viewportClass
      ) {
        return Promise.resolve(true);
      }

      if (loadingTheme[theme]) {
        return new Promise(function (resolve) {
          var tries = 0;
          function wait() {
            if (
              ready[theme] &&
              loadedAsset[theme] &&
              loadedAsset[theme].viewportClass === viewportClass
            ) {
              resolve(true);
              return;
            }
            if (errored[theme] && !loadingTheme[theme]) {
              resolve(false);
              return;
            }
            tries++;
            if (tries > 200) {
              resolve(false);
              return;
            }
            window.setTimeout(wait, 50);
          }
          wait();
        });
      }

      loadingTheme[theme] = true;
      syncRootState();

      var markName = "lim-hero-mountain-" + theme + "-start";
      var decodedName = "lim-hero-mountain-" + theme + "-decoded";
      if (priority === "high" && window.performance && performance.mark) {
        try {
          performance.mark(markName);
        } catch (e) {}
      }

      var loader =
        ready[theme] && loadedAsset[theme]
          ? swapSourceWithoutGap(image, theme, viewportClass, priority)
          : loadSourceChain(image, theme, viewportClass, priority);

      return loader.then(function (source) {
        var ok = !!source;
        markLoaded(theme, image, source, ok);

        if (ok && priority === "high" && isDev()) {
          try {
            if (window.performance && performance.mark && performance.measure) {
              performance.mark(decodedName);
              performance.measure("lim-hero-mountain-" + theme, markName, decodedName);
              var entries = performance.getEntriesByName("lim-hero-mountain-" + theme);
              var last = entries[entries.length - 1];
              if (last && console && console.info) {
                console.info(
                  "[LIM Hero] " +
                    theme +
                    " mountain (" +
                    source.tier +
                    ") decoded in " +
                    Math.round(last.duration) +
                    " ms"
                );
              }
            }
          } catch (e2) {}
        }

        return ok;
      });
    }

    function onThemeEvent(e) {
      var theme =
        e && e.detail && e.detail.theme ? normalize(e.detail.theme) : readGlobalTheme();
      if (
        theme === visibleTheme &&
        ready[theme] &&
        loadedAsset[theme] &&
        loadedAsset[theme].viewportClass === currentViewport
      ) {
        return;
      }

      if (
        ready[theme] &&
        loadedAsset[theme] &&
        loadedAsset[theme].viewportClass === currentViewport
      ) {
        crossfadeMountain(visibleTheme, theme);
        visibleTheme = theme;
        pendingTheme = null;
        return;
      }

      pendingTheme = theme;
      loadTheme(theme, "high", currentViewport).then(function (ok) {
        if (!ok) return;
        if (pendingTheme !== theme) return;
        if (visibleTheme === theme) {
          applyInstantMountain(theme);
          pendingTheme = null;
          return;
        }
        crossfadeMountain(visibleTheme, theme);
        visibleTheme = theme;
        pendingTheme = null;
      });
    }

    function onViewportChange() {
      var next = getViewportClass();
      if (next === currentViewport) return;
      currentViewport = next;
      syncRootState();

      var themes = ["day", "night"];
      for (var i = 0; i < themes.length; i++) {
        var theme = themes[i];
        if (!ready[theme] && !loadingTheme[theme]) continue;
        if (loadedAsset[theme] && loadedAsset[theme].viewportClass === next) continue;

        var priority = theme === visibleTheme ? "high" : "low";
        loadTheme(theme, priority, next);
      }
    }

    function bindViewport() {
      if (viewportBound) return;
      viewportBound = true;
      viewportMql = [
        window.matchMedia(VIEWPORT_MQ.mobile),
        window.matchMedia(VIEWPORT_MQ.tablet),
        window.matchMedia(VIEWPORT_MQ.desktop)
      ];
      for (var i = 0; i < viewportMql.length; i++) {
        if (viewportMql[i].addEventListener) {
          viewportMql[i].addEventListener("change", onViewportChange);
        } else if (viewportMql[i].addListener) {
          viewportMql[i].addListener(onViewportChange);
        }
      }
    }

    function unbindViewport() {
      if (!viewportBound) return;
      viewportBound = false;
      for (var i = 0; i < viewportMql.length; i++) {
        if (viewportMql[i].removeEventListener) {
          viewportMql[i].removeEventListener("change", onViewportChange);
        } else if (viewportMql[i].removeListener) {
          viewportMql[i].removeListener(onViewportChange);
        }
      }
      viewportMql = [];
    }

    function bindImages(day, night) {
      dayImg = day;
      nightImg = night;
    }

    function initPrimary() {
      var theme = readGlobalTheme();
      visibleTheme = theme;
      currentViewport = getViewportClass();
      root.classList.add("is-loading-landscape");
      syncRootState();

      return loadTheme(theme, "high", currentViewport).then(function (ok) {
        if (ok) {
          applyInstantMountain(theme);
        }
        syncRootState();
        return ok;
      });
    }

    function scheduleSecondary() {
      if (secondaryScheduled) return;
      secondaryScheduled = true;
      var secondary = visibleTheme === "night" ? "day" : "night";
      scheduleSecondaryLoad(function () {
        loadTheme(secondary, "low", currentViewport);
      });
    }

    function bindTheme() {
      if (themeBound) return;
      themeBound = true;
      window.addEventListener("lim:themechange", onThemeEvent);
      bindViewport();
    }

    function unbindTheme() {
      if (!themeBound) return;
      themeBound = false;
      window.removeEventListener("lim:themechange", onThemeEvent);
      unbindViewport();
      if (transitionTimer) {
        window.clearTimeout(transitionTimer);
        transitionTimer = null;
      }
    }

    function isReady(theme) {
      return ready[normalize(theme)];
    }

    function getVisibleTheme() {
      return visibleTheme;
    }

    return {
      bindImages: bindImages,
      initPrimary: initPrimary,
      scheduleSecondary: scheduleSecondary,
      bindTheme: bindTheme,
      unbindTheme: unbindTheme,
      isReady: isReady,
      getVisibleTheme: getVisibleTheme,
      loadTheme: loadTheme
    };
  }

  window.LIM = window.LIM || {};
  window.LIM.HeroLandscape = {
    create: createLandscape,
    LANDSCAPE_SOURCES: LANDSCAPE_SOURCES,
    VIEWPORT_MQ: VIEWPORT_MQ,
    getLandscapeSource: getLandscapeSource,
    getLandscapeSourceChain: getLandscapeSourceChain,
    getViewportClass: getViewportClass,
    readGlobalTheme: readGlobalTheme,
    normalize: normalize
  };
})();
