/* demos/cookie-banner.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["cookie-banner"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"lim-cookie\">\n  <p style=\"margin:0;color:var(--text-secondary);max-width:48ch\">We use cookies to keep preferences and improve the library experience.</p>\n  <div style=\"display:flex;gap:8px\"><button class=\"lim-btn\" type=\"button\">Manage</button><button class=\"lim-btn lim-btn--primary\" type=\"button\">Accept</button></div>\n</div>",
    code: {
      html: "<div class=\"lim-cookie\">\n  <p style=\"margin:0;color:var(--text-secondary);max-width:48ch\">We use cookies to keep preferences and improve the library experience.</p>\n  <div style=\"display:flex;gap:8px\"><button class=\"lim-btn\" type=\"button\">Manage</button><button class=\"lim-btn lim-btn--primary\" type=\"button\">Accept</button></div>\n</div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
