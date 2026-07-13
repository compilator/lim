/* demos/feature-grid.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["feature-grid"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><div class=\"lim-features\">\n  <article><strong>Clarity</strong><p style=\"margin:8px 0 0;color:var(--text-secondary);font-size:0.875rem\">One job per section.</p></article>\n  <article><strong>Rhythm</strong><p style=\"margin:8px 0 0;color:var(--text-secondary);font-size:0.875rem\">Measured spacing and type.</p></article>\n  <article><strong>Access</strong><p style=\"margin:8px 0 0;color:var(--text-secondary);font-size:0.875rem\">Keyboard-first by default.</p></article>\n</div></div>",
    code: {
      html: "<div class=\"demo-block\"><div class=\"lim-features\">\n  <article><strong>Clarity</strong><p style=\"margin:8px 0 0;color:var(--text-secondary);font-size:0.875rem\">One job per section.</p></article>\n  <article><strong>Rhythm</strong><p style=\"margin:8px 0 0;color:var(--text-secondary);font-size:0.875rem\">Measured spacing and type.</p></article>\n  <article><strong>Access</strong><p style=\"margin:8px 0 0;color:var(--text-secondary);font-size:0.875rem\">Keyboard-first by default.</p></article>\n</div></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
