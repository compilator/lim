/* home-hero.js — Runtime hero slides + theme sync (vanilla, no Living Mountain) */

(function () {
  var hero = null;
  var mediaRoot = null;
  var controlsRoot = null;
  var slides = [];
  var loadedSlides = [];
  var activeIndex = 0;
  var timer = null;
  var paused = false;
  var reduced = false;
  var settings = { intervalMs: 8000, transitionMs: 1200, mobileBreakpoint: 767 };
  var warnedMissing = false;

  function getLang() {
    if (window.LIM && window.LIM.i18n && window.LIM.i18n.getLanguage) {
      return window.LIM.i18n.getLanguage() === "ru" ? "ru" : "en";
    }
    return document.documentElement.lang === "ru" ? "ru" : "en";
  }

  function getAlt(slide) {
    var lang = getLang();
    if (slide.alt && slide.alt[lang]) return slide.alt[lang];
    if (slide.alt && slide.alt.en) return slide.alt.en;
    return "";
  }

  function syncTheme() {
    if (!hero) return;
    var theme =
      document.documentElement.getAttribute("data-theme") ||
      document.documentElement.dataset.theme ||
      "day";
    hero.classList.toggle("is-night", theme === "night");
  }

  function clearTimer() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function setActive(index) {
    if (!loadedSlides.length) return;
    activeIndex = (index + loadedSlides.length) % loadedSlides.length;
    for (var i = 0; i < loadedSlides.length; i++) {
      var on = i === activeIndex;
      loadedSlides[i].el.classList.toggle("is-active", on);
      loadedSlides[i].el.setAttribute("aria-hidden", on ? "false" : "true");
      if (loadedSlides[i].dot) {
        loadedSlides[i].dot.setAttribute("aria-selected", on ? "true" : "false");
        loadedSlides[i].dot.tabIndex = on ? 0 : -1;
      }
    }
  }

  function nextSlide() {
    setActive(activeIndex + 1);
  }

  function prevSlide() {
    setActive(activeIndex - 1);
  }

  function startAutoplay() {
    clearTimer();
    if (reduced || paused || loadedSlides.length < 2) return;
    timer = window.setInterval(nextSlide, settings.intervalMs);
  }

  function pauseAutoplay() {
    paused = true;
    clearTimer();
  }

  function resumeAutoplay() {
    paused = false;
    startAutoplay();
  }

  function probeImage(url) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(true); };
      img.onerror = function () { resolve(false); };
      img.src = url;
    });
  }

  function buildPicture(slide, index) {
    var wrap = document.createElement("div");
    wrap.className = "home-hero__slide";
    wrap.id = "home-hero-slide-" + slide.id;
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-roledescription", "slide");
    wrap.setAttribute("aria-label", (index + 1) + " / " + slides.length);
    wrap.setAttribute("aria-hidden", "true");

    var picture = document.createElement("picture");
    var source = document.createElement("source");
    source.media = "(max-width: " + settings.mobileBreakpoint + "px)";
    source.srcset = slide.mobile || slide.desktop;

    var img = document.createElement("img");
    img.src = slide.desktop;
    img.alt = getAlt(slide);
    img.decoding = "async";
    img.width = 1920;
    img.height = 1080;
    if (index === 0) {
      img.fetchPriority = "high";
    } else {
      img.loading = "lazy";
    }

    img.addEventListener("error", function () {
      wrap.hidden = true;
      wrap.classList.remove("is-active");
      if (!warnedMissing) {
        warnedMissing = true;
        if (typeof console !== "undefined" && console.info) {
          console.info("[LIM home-hero] Slide image missing:", slide.desktop);
        }
      }
      evaluateMediaState();
    });

    picture.appendChild(source);
    picture.appendChild(img);
    wrap.appendChild(picture);
    return { el: wrap, img: img, slide: slide, dot: null };
  }

  function buildControls() {
    if (!controlsRoot || loadedSlides.length < 2) {
      if (controlsRoot) controlsRoot.hidden = true;
      return;
    }

    controlsRoot.hidden = false;
    controlsRoot.innerHTML = "";

    var list = document.createElement("div");
    list.className = "home-hero__dots";
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", getLang() === "ru" ? "Слайды hero" : "Hero slides");

    for (var i = 0; i < loadedSlides.length; i++) {
      (function (idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "home-hero__dot";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-controls", loadedSlides[idx].el.id);
        btn.setAttribute("aria-label", (idx + 1) + " / " + loadedSlides.length);
        btn.addEventListener("click", function () {
          setActive(idx);
          pauseAutoplay();
        });
        loadedSlides[idx].dot = btn;
        list.appendChild(btn);
      })(i);
    }

    controlsRoot.appendChild(list);
  }

  function evaluateMediaState() {
    var visible = loadedSlides.filter(function (s) { return !s.el.hidden; });
    loadedSlides = visible;

    if (!loadedSlides.length) {
      hero.classList.add("home-hero--media-fallback");
      hero.classList.remove("has-media");
      if (mediaRoot) mediaRoot.hidden = true;
      if (controlsRoot) controlsRoot.hidden = true;
      clearTimer();
      return;
    }

    hero.classList.remove("home-hero--media-fallback");
    hero.classList.add("has-media");
    if (mediaRoot) mediaRoot.hidden = false;
    buildControls();
    setActive(Math.min(activeIndex, loadedSlides.length - 1));
    startAutoplay();
  }

  function preloadFirstSlide() {
    if (!slides.length) return;
    var first = slides[0];
    var href = first.desktop;
    if (!href || document.querySelector('link[data-hero-preload="' + href + '"]')) return;
    var link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = href;
    link.setAttribute("data-hero-preload", href);
    document.head.appendChild(link);
  }

  async function mountSlides() {
    if (!hero || !mediaRoot) return;

    if (window.LIM && window.LIM.Hero && window.LIM.Hero.isActive()) {
      hero.classList.add("home-hero--media-fallback");
      hero.classList.remove("has-media");
      if (mediaRoot) mediaRoot.hidden = true;
      if (controlsRoot) controlsRoot.hidden = true;
      clearTimer();
      return;
    }

    slides = (window.LIM && window.LIM.heroSlides) || [];
    settings = Object.assign(settings, (window.LIM && window.LIM.heroSlideSettings) || {});

    mediaRoot.innerHTML = "";
    loadedSlides = [];
    activeIndex = 0;
    clearTimer();

    if (!slides.length) {
      hero.classList.add("home-hero--media-fallback");
      if (!warnedMissing) {
        warnedMissing = true;
        if (typeof console !== "undefined" && console.info) {
          console.info("[LIM home-hero] No slides configured — CSS fallback active.");
        }
      }
      return;
    }

    preloadFirstSlide();

    for (var i = 0; i < slides.length; i++) {
      var slide = slides[i];
      var ok = await probeImage(slide.desktop);
      if (!ok && slide.mobile) ok = await probeImage(slide.mobile);
      if (!ok) continue;

      var built = buildPicture(slide, i);
      mediaRoot.appendChild(built.el);
      loadedSlides.push(built);
    }

    evaluateMediaState();
  }

  function bindEvents() {
    if (!hero) return;

    hero.addEventListener("mouseenter", pauseAutoplay);
    hero.addEventListener("mouseleave", resumeAutoplay);
    hero.addEventListener("focusin", pauseAutoplay);
    hero.addEventListener("focusout", function (e) {
      if (!hero.contains(e.relatedTarget)) resumeAutoplay();
    });

    hero.addEventListener("keydown", function (e) {
      if (loadedSlides.length < 2) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextSlide();
        pauseAutoplay();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
        pauseAutoplay();
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pauseAutoplay();
      else resumeAutoplay();
    });

    window.addEventListener("lim:themechange", syncTheme);
    window.addEventListener("lim:languagechange", function () {
      for (var i = 0; i < loadedSlides.length; i++) {
        loadedSlides[i].img.alt = getAlt(loadedSlides[i].slide);
      }
      buildControls();
      setActive(activeIndex);
    });
  }

  function init(reducedMotion) {
    hero = document.querySelector("[data-home-hero]");
    if (!hero) return;

    reduced =
      reducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    mediaRoot = hero.querySelector("[data-hero-media]");
    controlsRoot = hero.querySelector("[data-hero-controls]");

    hero.classList.add("home-hero--media-fallback");
    syncTheme();
    bindEvents();
    mountSlides();
  }

  window.LIM = window.LIM || {};
  window.LIM.homeHero = {
    init: init,
    sync: syncTheme,
    next: nextSlide,
    prev: prevSlide
  };
})();
