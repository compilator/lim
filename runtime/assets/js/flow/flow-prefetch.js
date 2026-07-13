/* flow-prefetch.js — scene HTML prefetch + parse cache */

(function () {
  var MAX_CACHE = 7;
  var HOVER_DELAY_MS = 200;
  var cache = new Map();
  var order = [];
  var hoverTimers = new WeakMap();

  function touch(url) {
    var idx = order.indexOf(url);
    if (idx >= 0) order.splice(idx, 1);
    order.push(url);
    while (order.length > MAX_CACHE) {
      var evict = order.shift();
      cache.delete(evict);
    }
  }

  function parseScene(html, url) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    var slug = doc.body ? doc.body.getAttribute("data-chapter") : null;
    var main = doc.querySelector("main[data-toc-root], main.docs-main");
    if (!main || !slug) return null;

    var titleEl = doc.querySelector("title");
    var attrs = {};
    for (var i = 0; i < main.attributes.length; i++) {
      var attr = main.attributes[i];
      if (attr.name.indexOf("data-") === 0) attrs[attr.name] = attr.value;
    }

    return {
      slug: slug,
      url: url,
      title: titleEl ? titleEl.textContent : "",
      mainClass: main.className,
      mainAttributes: attrs,
      html: main.innerHTML,
      hasHero: !!doc.querySelector("[data-home-hero]")
    };
  }

  function get(url) {
    return cache.get(url) || null;
  }

  function set(url, scene) {
    cache.set(url, scene);
    touch(url);
  }

  function fetchScene(url) {
    var cached = get(url);
    if (cached) return Promise.resolve(cached);

    return fetch(url, {
      credentials: "same-origin",
      headers: { Accept: "text/html" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("flow fetch failed");
        return res.text();
      })
      .then(function (html) {
        var scene = parseScene(html, url);
        if (!scene) throw new Error("flow parse failed");
        set(url, scene);
        return scene;
      });
  }

  function prefetch(url) {
    if (!url || get(url)) return Promise.resolve(get(url));
    return fetchScene(url).catch(function () {
      return null;
    });
  }

  function prefetchLink(url) {
    if (!url || get(url)) return;
    var link = document.querySelector('link[data-flow-prefetch="' + url + '"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "prefetch";
      link.as = "document";
      link.href = url;
      link.setAttribute("data-flow-prefetch", url);
      document.head.appendChild(link);
    }
    prefetch(url);
  }

  function prefetchNeighbors(slug) {
    if (!window.LIM || !window.LIM.FlowRouter) return;
    var neighbors = window.LIM.FlowRouter.flowNeighbors(slug);
    [neighbors.prev, neighbors.next].forEach(function (chapter) {
      if (!chapter) return;
      var url = window.LIM.FlowRouter.resolveAbsoluteUrl(chapter);
      if (url) prefetchLink(url);
    });
  }

  function bindHover(link) {
    if (!link || hoverTimers.has(link)) return;

    function clearTimer() {
      var timer = hoverTimers.get(link);
      if (timer) {
        window.clearTimeout(timer);
        hoverTimers.delete(link);
      }
    }

    link.addEventListener("mouseenter", function () {
      clearTimer();
      var href = link.getAttribute("href");
      if (!href || !window.LIM || !window.LIM.FlowRouter) return;
      if (!window.LIM.FlowRouter.isFlowUrl(link.href)) return;
      var timer = window.setTimeout(function () {
        try {
          var url = new URL(link.href, window.location.origin);
          prefetchLink(url.pathname + url.search);
        } catch (e) {}
      }, HOVER_DELAY_MS);
      hoverTimers.set(link, timer);
    });

    link.addEventListener("mouseleave", clearTimer);
    link.addEventListener("focus", function () {
      try {
        if (!window.LIM.FlowRouter.isFlowUrl(link.href)) return;
        var url = new URL(link.href, window.location.origin);
        prefetchLink(url.pathname + url.search);
      } catch (e2) {}
    });
    link.addEventListener("blur", clearTimer);
  }

  function bindHoverPrefetch(root) {
    root = root || document;
    var links = root.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      bindHover(links[i]);
    }
  }

  window.LIM = window.LIM || {};
  window.LIM.FlowPrefetch = {
    MAX_CACHE: MAX_CACHE,
    parseScene: parseScene,
    get: get,
    set: set,
    fetchScene: fetchScene,
    prefetch: prefetch,
    prefetchLink: prefetchLink,
    prefetchNeighbors: prefetchNeighbors,
    bindHoverPrefetch: bindHoverPrefetch
  };
})();
