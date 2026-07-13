/* demos/tooltip.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["tooltip"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><span class=\"lim-tooltip-wrap\">\n  <button class=\"lim-btn\" type=\"button\" aria-describedby=\"tip-1\">Billing cycle</button>\n  <span role=\"tooltip\" id=\"tip-1\">Charged monthly unless cancelled</span>\n</span></div>",
    code: {
      html: "<div class=\"demo-block\"><span class=\"lim-tooltip-wrap\">\n  <button class=\"lim-btn\" type=\"button\" aria-describedby=\"tip-1\">Billing cycle</button>\n  <span role=\"tooltip\" id=\"tip-1\">Charged monthly unless cancelled</span>\n</span></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
