/* demos/pagination.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["pagination"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><nav class=\"lim-pages\" aria-label=\"Pagination\">\n  <a href=\"#\" aria-label=\"Previous\">\u2039</a>\n  <a href=\"#\">1</a><a href=\"#\" aria-current=\"page\">2</a><a href=\"#\">3</a><span>\u2026</span><a href=\"#\">12</a>\n  <a href=\"#\" aria-label=\"Next\">\u203a</a>\n</nav></div>",
    code: {
      html: "<div class=\"demo-block\"><nav class=\"lim-pages\" aria-label=\"Pagination\">\n  <a href=\"#\" aria-label=\"Previous\">\u2039</a>\n  <a href=\"#\">1</a><a href=\"#\" aria-current=\"page\">2</a><a href=\"#\">3</a><span>\u2026</span><a href=\"#\">12</a>\n  <a href=\"#\" aria-label=\"Next\">\u203a</a>\n</nav></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
