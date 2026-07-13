/* chapter-nav.js — previous/next chapter cards (LIM) */

(function () {
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pageDepth() {
    var path = (window.location.pathname || "").replace(/\\/g, "/");
    return path.indexOf("/pages/") !== -1 || /\/pages\/[^/]+\.html$/.test(path) ? 1 : 0;
  }

  function t(key, fallback) {
    if (window.LIM && window.LIM.i18n) {
      var v = window.LIM.i18n.t(key);
      if (v && v !== key) return v;
    }
    return fallback || key;
  }

  function localize(ch) {
    if (!ch) return null;
    if (window.LIM && window.LIM.i18n && window.LIM.i18n.localizedChapter) {
      return window.LIM.i18n.localizedChapter(ch);
    }
    return ch;
  }

  function init() {
    if (!window.LIM || !window.LIM.chapters) return;
    var nodes = document.querySelectorAll("[data-chapter-nav]");
    if (!nodes.length) return;
    var depth = pageDepth();

    for (var n = 0; n < nodes.length; n++) {
      var root = nodes[n];
      var slug = root.getAttribute("data-chapter-nav") || document.body.getAttribute("data-chapter");
      if (!slug) continue;
      var pair = window.LIM.neighbors(slug);
      var prev = localize(pair.prev);
      var next = localize(pair.next);
      var html =
        '<nav class="chapter-nav" aria-label="' +
        esc(t("chapterNav.label", "Chapter navigation")) +
        '">';

      if (prev) {
        html +=
          '<a class="chapter-nav__card chapter-nav__card--prev" href="' +
          esc(window.LIM.hrefFor(pair.prev, depth)) +
          '">' +
          '<span class="chapter-nav__dir">← ' +
          esc(t("chapterNav.previous", "Previous")) +
          "</span>" +
          "<strong>" +
          esc(prev.title) +
          "</strong>" +
          "<p>" +
          esc(prev.description) +
          "</p></a>";
      } else {
        html += '<div class="chapter-nav__card chapter-nav__card--empty" aria-hidden="true"></div>';
      }

      if (next) {
        html +=
          '<a class="chapter-nav__card chapter-nav__card--next" href="' +
          esc(window.LIM.hrefFor(pair.next, depth)) +
          '">' +
          '<span class="chapter-nav__dir">' +
          esc(t("chapterNav.next", "Next")) +
          " →</span>" +
          "<strong>" +
          esc(next.title) +
          "</strong>" +
          "<p>" +
          esc(next.description) +
          "</p></a>";
      } else {
        html += '<div class="chapter-nav__card chapter-nav__card--empty" aria-hidden="true"></div>';
      }

      html += "</nav>";
      root.innerHTML = html;
    }
  }

  window.LIM = window.LIM || {};
  window.LIM.chapterNav = { init: init };
})();
