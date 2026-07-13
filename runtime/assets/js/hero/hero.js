/* hero.js — Environment Hero MVP (sky canvas + mountain layers) */

(function () {
  var MOUNTAIN_META =
    (window.LIM && window.LIM.HeroLandscape && window.LIM.HeroLandscape.MOUNTAINS) || {
      day: { url: "/assets/media/hero/mountain_day-layer.webp", width: 3276, height: 3725 },
      night: { url: "/assets/media/hero/mountain_night-layer.webp", width: 3276, height: 3725 }
    };

  var root = null;
  var host = null;
  var dayCanvas = null;
  var nightCanvas = null;
  var daySky = null;
  var nightSky = null;
  var themeCtrl = null;
  var landscapeCtrl = null;
  var resizeObs = null;
  var active = false;
  var reduced = false;
  var visible = true;
  var canvasOk = false;
  var mountainsEnabled = false;
  var landscapeLoading = true;
  var visibilityBound = false;

  function canUseCanvas() {
    try {
      var test = document.createElement("canvas");
      return !!(test.getContext && test.getContext("2d"));
    } catch (e) {
      return false;
    }
  }

  function getSceneHost() {
    var hero = document.querySelector("[data-home-hero]");
    if (!hero) return null;
    return hero.querySelector(".home-hero__scene");
  }

  function markHeroState() {
    var hero = document.querySelector("[data-home-hero]");
    if (!hero) return;
    var hasLandscape =
      landscapeCtrl &&
      (landscapeCtrl.isReady("day") || landscapeCtrl.isReady("night"));
    hero.classList.toggle("home-hero--environment", active);
    hero.classList.toggle("home-hero--environment-canvas", canvasOk);
    hero.classList.toggle("home-hero--environment-mountains", mountainsEnabled && hasLandscape);
  }

  function layoutSize() {
    if (!host) return { w: 0, h: 0 };
    var rect = host.getBoundingClientRect();
    return {
      w: Math.max(1, Math.round(rect.width)),
      h: Math.max(1, Math.round(rect.height))
    };
  }

  function getDprCap() {
    var dpr = window.devicePixelRatio || 1;
    if (landscapeLoading) return Math.min(dpr, 1.5);
    return Math.min(dpr, 2);
  }

  function resizeSkies() {
    if (!canvasOk || !host) return;
    var size = layoutSize();
    var dpr = getDprCap();
    if (daySky) daySky.resize(size.w, size.h, dpr);
    if (nightSky) nightSky.resize(size.w, size.h, dpr);
  }

  function unlockSkyDpr() {
    landscapeLoading = false;
    if (daySky && daySky.setDprCap) daySky.setDprCap(2);
    if (nightSky && nightSky.setDprCap) nightSky.setDprCap(2);
    resizeSkies();
  }

  function startSkies() {
    if (!canvasOk || !visible) return;
    if (daySky) daySky.start();
    if (nightSky) nightSky.start();
  }

  function stopSkies() {
    if (daySky) daySky.stop();
    if (nightSky) nightSky.stop();
  }

  function onVisibilityChange() {
    visible = !document.hidden;
    if (!active) return;
    if (visible) startSkies();
    else stopSkies();
  }

  function bindVisibility() {
    if (visibilityBound) return;
    visibilityBound = true;
    document.addEventListener("visibilitychange", onVisibilityChange);
  }

  function unbindVisibility() {
    if (!visibilityBound) return;
    visibilityBound = false;
    document.removeEventListener("visibilitychange", onVisibilityChange);
  }

  function createMountainImg(theme) {
    var meta = null;
    if (window.LIM && window.LIM.HeroLandscape && window.LIM.HeroLandscape.getLandscapeSource) {
      meta = window.LIM.HeroLandscape.getLandscapeSource(theme);
    } else {
      meta = MOUNTAIN_META[theme];
    }
    var img = document.createElement("img");
    img.className = "lim-hero-env__mountain lim-hero-env__mountain--" + theme;
    img.alt = "";
    img.decoding = "async";
    img.setAttribute("aria-hidden", "true");
    img.setAttribute("data-hero-layer", "landscape");
    img.setAttribute("data-hero-theme-layer", theme);
    if (meta) {
      img.width = meta.width;
      img.height = meta.height;
    }
    return img;
  }

  function buildDom() {
    host.innerHTML = "";

    root = document.createElement("div");
    root.className = "lim-hero-env is-loading-landscape";
    root.setAttribute("data-lim-hero-env", "");

    if (canvasOk) {
      var skyWrap = document.createElement("div");
      skyWrap.className = "lim-hero-env__sky";

      dayCanvas = document.createElement("canvas");
      dayCanvas.className = "lim-hero-env__sky-canvas";
      dayCanvas.setAttribute("data-hero-layer", "sky");
      dayCanvas.setAttribute("data-hero-theme-layer", "day");
      dayCanvas.setAttribute("aria-hidden", "true");

      nightCanvas = document.createElement("canvas");
      nightCanvas.className = "lim-hero-env__sky-canvas";
      nightCanvas.setAttribute("data-hero-layer", "sky");
      nightCanvas.setAttribute("data-hero-theme-layer", "night");
      nightCanvas.setAttribute("aria-hidden", "true");

      skyWrap.appendChild(dayCanvas);
      skyWrap.appendChild(nightCanvas);
      root.appendChild(skyWrap);
    }

    if (mountainsEnabled) {
      var mountains = document.createElement("div");
      mountains.className = "lim-hero-env__mountains";

      mountains.appendChild(createMountainImg("day"));
      mountains.appendChild(createMountainImg("night"));
      root.appendChild(mountains);
    }

    host.appendChild(root);
  }

  function initSkies() {
    if (!canvasOk || !dayCanvas || !nightCanvas) return;
    if (!window.LIM.HeroSkyDay || !window.LIM.HeroSkyNight) return;

    daySky = window.LIM.HeroSkyDay.create(dayCanvas, { reduced: reduced, dprCap: 1.5 });
    nightSky = window.LIM.HeroSkyNight.create(nightCanvas, { reduced: reduced, dprCap: 1.5 });
    resizeSkies();
    startSkies();
  }

  function initTheme() {
    if (!root || !window.LIM.HeroTheme) return;
    themeCtrl = window.LIM.HeroTheme.create(root, {
      reduced: reduced,
      onChange: function (theme) {
        var hero = document.querySelector("[data-home-hero]");
        if (hero) hero.classList.toggle("is-night", theme === "night");
      }
    });
    themeCtrl.bind();
  }

  function bindResize() {
    if (!host || !window.ResizeObserver) {
      window.addEventListener("resize", resizeSkies);
      return;
    }
    resizeObs = new ResizeObserver(function () {
      resizeSkies();
    });
    resizeObs.observe(host);
  }

  function unbindResize() {
    if (resizeObs) {
      resizeObs.disconnect();
      resizeObs = null;
    }
    window.removeEventListener("resize", resizeSkies);
  }

  async function mount() {
    host = getSceneHost();
    if (!host) return false;

    canvasOk = canUseCanvas();
    mountainsEnabled = !!document.querySelector("[data-home-hero]");

    if (!canvasOk && !mountainsEnabled) {
      return false;
    }

    buildDom();

    if (mountainsEnabled && window.LIM && window.LIM.HeroLandscape) {
      landscapeCtrl = window.LIM.HeroLandscape.create(root, { reduced: reduced });
      var dayImg = root.querySelector(".lim-hero-env__mountain--day");
      var nightImg = root.querySelector(".lim-hero-env__mountain--night");
      if (dayImg && nightImg) landscapeCtrl.bindImages(dayImg, nightImg);
    }

    initSkies();
    initTheme();

    if (landscapeCtrl) {
      landscapeCtrl.bindTheme();
      await landscapeCtrl.initPrimary();
      unlockSkyDpr();
      landscapeCtrl.scheduleSecondary();
    } else {
      landscapeLoading = false;
    }

    bindResize();
    bindVisibility();

    active = true;
    markHeroState();
    return true;
  }

  function destroy() {
    stopSkies();
    unbindResize();
    unbindVisibility();

    if (landscapeCtrl) {
      landscapeCtrl.unbindTheme();
      landscapeCtrl = null;
    }

    if (themeCtrl) {
      themeCtrl.unbind();
      themeCtrl = null;
    }

    if (daySky) {
      daySky.destroy();
      daySky = null;
    }
    if (nightSky) {
      nightSky.destroy();
      nightSky = null;
    }

    if (host) host.innerHTML = "";
    root = null;
    dayCanvas = null;
    nightCanvas = null;
    active = false;
    canvasOk = false;
    mountainsEnabled = false;
    landscapeLoading = true;
    markHeroState();
  }

  function init(options) {
    options = options || {};
    reduced =
      !!options.reduced ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    if (active) destroy();
    return mount();
  }

  function setTheme(theme) {
    if (themeCtrl) themeCtrl.set(theme, false);
    else if (window.LIM && window.LIM.theme) window.LIM.theme.set(theme);
  }

  function isActive() {
    return active;
  }

  var api = {
    init: init,
    setTheme: setTheme,
    destroy: destroy,
    isActive: isActive
  };

  window.LIM = window.LIM || {};
  window.LIM.Hero = api;
  window.Hero = api;
})();
