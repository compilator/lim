/* reading-rail.js — progress + section dots for long chapters */

(function () {
  function t(key, fallback) {
    if (window.LIM && window.LIM.i18n) {
      var v = window.LIM.i18n.t(key);
      if (v && v !== key) return v;
    }
    return fallback || key;
  }

  function contentBounds(root) {
    var start = root;
    var endMarkers = root.querySelectorAll("[data-ai-prompt], [data-chapter-nav], .chapter-nav, .ai-prompt-section");
    var end = endMarkers.length ? endMarkers[0] : null;
    var top = start.getBoundingClientRect().top + window.scrollY;
    var bottom = end
      ? end.getBoundingClientRect().top + window.scrollY
      : start.getBoundingClientRect().bottom + window.scrollY;
    return { top: top, bottom: Math.max(top + 1, bottom) };
  }

  function init() {
    var root =
      document.querySelector("[data-reading-root]") ||
      document.querySelector("[data-toc-root]") ||
      document.querySelector(".docs-main");
    if (!root || document.body.getAttribute("data-home") === "true") return;
    if (document.body.getAttribute("data-chapter") === "library") return;
    if (document.body.getAttribute("data-pattern")) return;
    if (document.body.hasAttribute("data-mobile-nav-lab") || document.documentElement.hasAttribute("data-mobile-nav-lab")) {
      return;
    }

    var headings = Array.prototype.slice
      .call(root.querySelectorAll("h2[id]"))
      .filter(function (h) {
        var n = h;
        while (n && n !== document.body) {
          if (n.hidden) return false;
          n = n.parentElement;
        }
        return true;
      });
    if (headings.length < 2) return;

    var existing = document.querySelector("[data-reading-rail]");
    if (existing) existing.remove();
    var mobile = document.querySelector("[data-reading-progress-mobile]");
    if (mobile) mobile.remove();

    /* Desktop section navigation lives in .docs-toc (right). Keep only a mobile top bar. */
    var bar = document.createElement("div");
    bar.className = "reading-progress-mobile";
    bar.setAttribute("data-reading-progress-mobile", "");
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    function update() {
      var b = contentBounds(root);
      var y = window.scrollY + window.innerHeight * 0.25;
      var ratio = (y - b.top) / (b.bottom - b.top);
      ratio = Math.max(0, Math.min(1, ratio));
      bar.style.width = (ratio * 100).toFixed(2) + "%";
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  window.LIM = window.LIM || {};
  window.LIM.readingRail = { init: init };
})();
