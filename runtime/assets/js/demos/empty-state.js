/* demos/empty-state.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["empty-state"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"lim-empty\">\n  <i class=\"fa-solid fa-inbox\" aria-hidden=\"true\"></i>\n  <h3>No projects yet</h3>\n  <p style=\"color:var(--text-secondary)\">Create your first project to see activity here.</p>\n  <button class=\"lim-btn lim-btn--primary\" type=\"button\">New project</button>\n</div>",
    code: {
      html: "<div class=\"lim-empty\">\n  <i class=\"fa-solid fa-inbox\" aria-hidden=\"true\"></i>\n  <h3>No projects yet</h3>\n  <p style=\"color:var(--text-secondary)\">Create your first project to see activity here.</p>\n  <button class=\"lim-btn lim-btn--primary\" type=\"button\">New project</button>\n</div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
