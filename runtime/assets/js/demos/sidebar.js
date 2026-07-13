/* demos/sidebar.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["sidebar"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"lim-sidebar-demo\">\n  <nav aria-label=\"Docs\"><a href=\"#\" aria-current=\"page\">Overview</a><a href=\"#\">Foundations</a><a href=\"#\">Patterns</a><a href=\"#\">Motion</a></nav>\n  <section><h3>Overview</h3><p>Persistent sidebar navigation for documentation and app shells.</p></section>\n</div>",
    code: {
      html: "<div class=\"lim-sidebar-demo\">\n  <nav aria-label=\"Docs\"><a href=\"#\" aria-current=\"page\">Overview</a><a href=\"#\">Foundations</a><a href=\"#\">Patterns</a><a href=\"#\">Motion</a></nav>\n  <section><h3>Overview</h3><p>Persistent sidebar navigation for documentation and app shells.</p></section>\n</div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
