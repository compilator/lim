/* demos/theme-switcher.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["theme-switcher"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><div class=\"demo-toolbar__group\" role=\"group\" aria-label=\"Appearance\">\n  <button type=\"button\" class=\"is-active\" data-local-theme=\"light\">Light</button>\n  <button type=\"button\" data-local-theme=\"dark\">Dark</button>\n</div>\n<p style=\"margin-top:16px;color:var(--text-secondary)\">Persists with localStorage key <code>lim-theme</code>.</p></div>",
    code: {
      html: "<div class=\"demo-block\"><div class=\"demo-toolbar__group\" role=\"group\" aria-label=\"Appearance\">\n  <button type=\"button\" class=\"is-active\" data-local-theme=\"light\">Light</button>\n  <button type=\"button\" data-local-theme=\"dark\">Dark</button>\n</div>\n<p style=\"margin-top:16px;color:var(--text-secondary)\">Persists with localStorage key <code>lim-theme</code>.</p></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
  var frame = root.querySelector("[data-demo-viewport]");
  root.querySelectorAll("[data-local-theme]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var theme = btn.getAttribute("data-local-theme");
      root.querySelectorAll("[data-local-theme]").forEach(function(b){ b.classList.toggle("is-active", b===btn); });
      if (frame) frame.setAttribute("data-demo-theme", theme);
    });
  });

    }
  };
})(typeof window !== "undefined" ? window : globalThis);
