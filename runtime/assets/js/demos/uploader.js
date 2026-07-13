/* demos/uploader.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["uploader"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><div class=\"lim-uploader\">\n  <i class=\"fa-solid fa-cloud-arrow-up\" aria-hidden=\"true\"></i>\n  <p style=\"margin:12px 0\">Drop files here or choose a file</p>\n  <button class=\"lim-btn\" type=\"button\">Choose file</button>\n</div></div>",
    code: {
      html: "<div class=\"demo-block\"><div class=\"lim-uploader\">\n  <i class=\"fa-solid fa-cloud-arrow-up\" aria-hidden=\"true\"></i>\n  <p style=\"margin:12px 0\">Drop files here or choose a file</p>\n  <button class=\"lim-btn\" type=\"button\">Choose file</button>\n</div></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
