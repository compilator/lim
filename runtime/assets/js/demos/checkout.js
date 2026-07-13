/* demos/checkout.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["checkout"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\" style=\"display:grid;gap:16px;max-width:420px\">\n  <div class=\"lim-field\"><label for=\"c-email\">Email</label><input id=\"c-email\" type=\"email\" value=\"alex@northline.co\"></div>\n  <div class=\"lim-field\"><label for=\"c-card\">Card</label><input id=\"c-card\" type=\"text\" value=\"\u2022\u2022\u2022\u2022 4242\"></div>\n  <button class=\"lim-btn lim-btn--primary\" type=\"button\">Pay $174</button>\n</div>",
    code: {
      html: "<div class=\"demo-block\" style=\"display:grid;gap:16px;max-width:420px\">\n  <div class=\"lim-field\"><label for=\"c-email\">Email</label><input id=\"c-email\" type=\"email\" value=\"alex@northline.co\"></div>\n  <div class=\"lim-field\"><label for=\"c-card\">Card</label><input id=\"c-card\" type=\"text\" value=\"\u2022\u2022\u2022\u2022 4242\"></div>\n  <button class=\"lim-btn lim-btn--primary\" type=\"button\">Pay $174</button>\n</div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
