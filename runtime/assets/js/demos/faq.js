/* demos/faq.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["faq"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block lim-acc\">\n  <details open><summary>What is LIM?</summary><p>Layered Interface Method is a calm system for modern web interfaces.</p></details>\n  <details><summary>Do I need a framework?</summary><p>No. HTML, CSS, and vanilla JavaScript are enough.</p></details>\n  <details><summary>Is Font Awesome required?</summary><p>It is the only allowed UI icon dependency in this library.</p></details>\n</div>",
    code: {
      html: "<div class=\"demo-block lim-acc\">\n  <details open><summary>What is LIM?</summary><p>Layered Interface Method is a calm system for modern web interfaces.</p></details>\n  <details><summary>Do I need a framework?</summary><p>No. HTML, CSS, and vanilla JavaScript are enough.</p></details>\n  <details><summary>Is Font Awesome required?</summary><p>It is the only allowed UI icon dependency in this library.</p></details>\n</div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
