/* flow.js — LIM Flow Engine orchestrator */

(function () {
  var active = false;
  var navigating = false;
  var currentSlug = null;
  var sceneRoot = null;
  var viewport = null;
  var activeScene = null;
  var reduced = false;

  function router() {
    return window.LIM && window.LIM.FlowRouter;
  }

  function prefetch() {
    return window.LIM && window.LIM.FlowPrefetch;
  }

  function historyApi() {
    return window.LIM && window.LIM.FlowHistory;
  }

  function transitionApi() {
    return window.LIM && window.LIM.FlowTransition;
  }

  function currentUrl() {
    return window.location.pathname + window.location.search;
  }

  function captureCurrentScene() {
    if (!activeScene) return null;
    return {
      slug: currentSlug,
      url: currentUrl(),
      title: document.title,
      mainClass: sceneRoot.className,
      mainAttributes: collectMainAttributes(sceneRoot),
      html: activeScene.innerHTML,
      hasHero: document.body.getAttribute("data-chapter") === "introduction"
    };
  }

  function collectMainAttributes(main) {
    var attrs = {};
    for (var i = 0; i < main.attributes.length; i++) {
      var attr = main.attributes[i];
      if (attr.name.indexOf("data-") === 0) attrs[attr.name] = attr.value;
    }
    return attrs;
  }

  function applyMainAttributes(main, attrs) {
    if (!attrs) return;
    var keys = Object.keys(attrs);
    for (var i = 0; i < keys.length; i++) {
      main.setAttribute(keys[i], attrs[keys[i]]);
    }
  }

  function setupSceneRoot() {
    sceneRoot = document.querySelector("main[data-toc-root], main.docs-main");
    if (!sceneRoot || sceneRoot.hasAttribute("data-flow-root")) return sceneRoot;

    viewport = document.createElement("div");
    viewport.className = "flow-viewport";
    viewport.setAttribute("data-flow-viewport", "");

    activeScene = document.createElement("div");
    activeScene.className = "flow-scene flow-scene--active";
    activeScene.setAttribute("data-flow-scene", "");

    while (sceneRoot.firstChild) {
      activeScene.appendChild(sceneRoot.firstChild);
    }

    viewport.appendChild(activeScene);
    sceneRoot.appendChild(viewport);
    sceneRoot.setAttribute("data-flow-root", "");
    return sceneRoot;
  }

  function createSceneElement(scene) {
    var el = document.createElement("div");
    el.className = "flow-scene";
    el.setAttribute("data-flow-scene", "");
    el.setAttribute("data-flow-slug", scene.slug);
    el.innerHTML = scene.html;
    return el;
  }

  function syncHero(scene) {
    var hero = document.querySelector("[data-home-hero]");
    if (!hero) return;
    var show = !!scene.hasHero;
    hero.hidden = !show;
    document.body.classList.toggle("flow-has-hero", show);
  }

  function syncDocument(scene, options) {
    options = options || {};
    currentSlug = scene.slug;
    document.body.setAttribute("data-chapter", scene.slug);
    sceneRoot.className = scene.mainClass;
    applyMainAttributes(sceneRoot, scene.mainAttributes);
    if (scene.title) document.title = scene.title;
    syncHero(scene);

    if (options.fromPopstate) {
      window.scrollTo(0, historyApi().getScroll(scene.url));
    } else if (options.restoreScroll) {
      window.scrollTo(0, historyApi().getScroll(scene.url));
    } else {
      window.scrollTo(0, 0);
    }
  }

  function reinitSceneModules() {
    if (window.LIM && window.LIM.navigation) {
      if (window.LIM.navigation.setActiveNav) window.LIM.navigation.setActiveNav();
      if (window.LIM.navigation.buildToc) window.LIM.navigation.buildToc();
    }
    if (window.LIM && window.LIM.chapterNav) window.LIM.chapterNav.init();
    if (window.LIM && window.LIM.aiPrompt) {
      document.querySelectorAll("[data-ai-prompt]").forEach(function (el) {
        el.removeAttribute("data-ai-ready");
      });
      window.LIM.aiPrompt.init();
    }
    if (window.LIM && window.LIM.readingRail) window.LIM.readingRail.init();
    if (window.LIM && window.LIM.motion) {
      var scrollApi = window.LIM.scroll;
      var reducedMotion =
        scrollApi && scrollApi.init
          ? false
          : window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.LIM.motion.init(reducedMotion || reduced);
    }
  }

  function loadScene(url) {
    var pf = prefetch();
    if (!pf) return Promise.reject(new Error("flow prefetch missing"));
    var cached = pf.get(url);
    if (cached) return Promise.resolve(cached);
    return pf.fetchScene(url);
  }

  function navigateTo(url, options) {
    options = options || {};
    if (navigating) return Promise.resolve(false);

    var r = router();
    if (!r || !r.isFlowUrl(url)) return Promise.resolve(false);

    var targetUrl = r.normalizePath(url);
    var targetSlug = r.resolveSlugFromUrl(targetUrl);
    if (!targetSlug || targetSlug === currentSlug) return Promise.resolve(false);

    var direction = options.direction || r.getDirection(currentSlug, targetSlug);
    navigating = true;
    historyApi().saveScroll(currentUrl());

    return loadScene(targetUrl)
      .then(function (scene) {
        if (!scene) throw new Error("scene missing");
        var incoming = createSceneElement(scene);
        var outgoing = activeScene;

        return transitionApi()
          .run(viewport, outgoing, incoming, direction, reduced)
          .then(function () {
            activeScene = incoming;
            syncDocument(scene, options);
            if (!options.fromPopstate) {
              historyApi().push(targetUrl, { slug: targetSlug });
            }
            var current = captureCurrentScene();
            if (current) prefetch().set(targetUrl, current);
            prefetch().prefetchNeighbors(targetSlug);
            reinitSceneModules();
            return true;
          });
      })
      .catch(function () {
        window.location.href = targetUrl;
        return false;
      })
      .then(function (ok) {
        navigating = false;
        return ok;
      });
  }

  function onClick(e) {
    if (e.defaultPrevented || navigating) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    var link = e.target.closest("a[href]");
    if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

    /* Logo always opens the full title page (Hero + shell), not a flow scene swap. */
    if (link.classList.contains("lim-logo")) return;

    if (!router().isFlowUrl(link.href)) return;

    var target;
    try {
      target = new URL(link.href, window.location.origin);
    } catch (err) {
      return;
    }

    if (target.origin !== window.location.origin) return;
    var path = router().normalizePath(target.pathname) + target.search;
    if (path === router().normalizePath(window.location.pathname) + window.location.search) {
      if (target.hash) return;
      e.preventDefault();
      return;
    }

    e.preventDefault();
    navigateTo(path, {
      direction: router().getDirection(currentSlug, router().resolveSlugFromUrl(path))
    }).then(function (ok) {
      if (!ok) window.location.href = link.href;
    });
  }

  function onPopstate(payload) {
    var slug =
      payload.slug ||
      router().resolveSlugFromUrl(router().normalizePath(payload.url));
    if (!slug || slug === currentSlug) return;

    navigateTo(payload.url, {
      fromPopstate: true,
      direction: router().getDirection(currentSlug, slug),
      restoreScroll: true
    });
  }

  function init(options) {
    options = options || {};
    if (active) return true;
    if (!router() || !prefetch() || !historyApi() || !transitionApi()) return false;

    var slug = document.body.getAttribute("data-chapter");
    if (!router().isFlowChapter(slug)) return false;

    reduced =
      !!options.reduced ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    setupSceneRoot();
    currentSlug = slug;

    var initial = captureCurrentScene();
    if (initial) prefetch().set(currentUrl(), initial);

    historyApi().init({ onNavigate: onPopstate });
    historyApi().replace(currentUrl(), { slug: slug });

    document.addEventListener("click", onClick, false);
    prefetch().prefetchNeighbors(slug);
    prefetch().bindHoverPrefetch(document);

    document.documentElement.classList.add("flow-enabled");
    active = true;
    return true;
  }

  function destroy() {
    if (!active) return;
    document.removeEventListener("click", onClick, false);
    historyApi().destroy();
    document.documentElement.classList.remove("flow-enabled");
    active = false;
    navigating = false;
  }

  function isActive() {
    return active;
  }

  window.LIM = window.LIM || {};
  window.LIM.flow = {
    init: init,
    destroy: destroy,
    isActive: isActive,
    navigateTo: navigateTo
  };
})();
