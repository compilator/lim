/* demos/modal.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["modal"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><button class=\"lim-btn lim-btn--primary\" type=\"button\" data-modal-open>Open modal</button>\n<div class=\"lim-modal-scene\" data-modal-scene style=\"margin-top:16px\">\n  <p style=\"color:var(--text-secondary)\">Page content behind the dialog.</p>\n</div></div>",
    code: {
      html: "<div class=\"demo-block\"><button class=\"lim-btn lim-btn--primary\" type=\"button\" data-modal-open>Open modal</button>\n<div class=\"lim-modal-scene\" data-modal-scene style=\"margin-top:16px\">\n  <p style=\"color:var(--text-secondary)\">Page content behind the dialog.</p>\n</div></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
  var openBtn = root.querySelector("[data-modal-open]");
  var scene = root.querySelector("[data-modal-scene]");
  if (!openBtn || !scene) return;
  function close(){
    scene.classList.remove("is-dimmed");
    var m = scene.querySelector(".lim-modal");
    if (m) m.remove();
    openBtn.focus();
  }
  openBtn.addEventListener("click", function(){
    scene.classList.add("is-dimmed");
    scene.insertAdjacentHTML("beforeend", '<div class="lim-modal" role="dialog" aria-modal="true" aria-labelledby="m-title"><h3 id="m-title">Confirm export</h3><p style="color:var(--text-secondary)">Export the current view as CSV?</p><div style="display:flex;gap:8px;margin-top:16px"><button class="lim-btn lim-btn--primary" type="button" data-modal-close>Export</button><button class="lim-btn" type="button" data-modal-close>Cancel</button></div></div>');
    scene.querySelector("[data-modal-close]").focus();
  });
  scene.addEventListener("click", function(e){ if (e.target.matches("[data-modal-close]")) close(); });
  root.addEventListener("keydown", function(e){ if (e.key === "Escape") close(); });

    }
  };
})(typeof window !== "undefined" ? window : globalThis);
