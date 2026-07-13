/* demos/pricing.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["pricing"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><div class=\"lim-pricing\">\n  <article><h3>Starter</h3><p>$0</p><button class=\"lim-btn\" type=\"button\">Choose</button></article>\n  <article class=\"is-featured\"><h3>Team</h3><p>$24</p><button class=\"lim-btn lim-btn--primary\" type=\"button\">Choose</button></article>\n  <article><h3>Scale</h3><p>$72</p><button class=\"lim-btn\" type=\"button\">Choose</button></article>\n</div></div>",
    code: {
      html: "<div class=\"demo-block\"><div class=\"lim-pricing\">\n  <article><h3>Starter</h3><p>$0</p><button class=\"lim-btn\" type=\"button\">Choose</button></article>\n  <article class=\"is-featured\"><h3>Team</h3><p>$24</p><button class=\"lim-btn lim-btn--primary\" type=\"button\">Choose</button></article>\n  <article><h3>Scale</h3><p>$72</p><button class=\"lim-btn\" type=\"button\">Choose</button></article>\n</div></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
