/* demos/article.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["article"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\" style=\"max-width:640px\">\n  <p style=\"text-transform:uppercase;letter-spacing:0.08em;font-size:0.75rem;color:var(--text-tertiary)\">Essay</p>\n  <h3>Quiet interfaces age better</h3>\n  <p>Long-form content needs measure, hierarchy, and restrained chrome. LIM keeps editorial pages readable without decorative noise.</p>\n</div>",
    code: {
      html: "<div class=\"demo-block\" style=\"max-width:640px\">\n  <p style=\"text-transform:uppercase;letter-spacing:0.08em;font-size:0.75rem;color:var(--text-tertiary)\">Essay</p>\n  <h3>Quiet interfaces age better</h3>\n  <p>Long-form content needs measure, hierarchy, and restrained chrome. LIM keeps editorial pages readable without decorative noise.</p>\n</div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
