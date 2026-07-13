/* demos/toast.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["toast"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><button class=\"lim-btn lim-btn--primary\" type=\"button\" data-toast-trigger>Show toast</button>\n<div class=\"lim-toast-stack\" style=\"margin-top:16px\" data-toast-host aria-live=\"polite\"></div></div>",
    code: {
      html: "<div class=\"demo-block\"><button class=\"lim-btn lim-btn--primary\" type=\"button\" data-toast-trigger>Show toast</button>\n<div class=\"lim-toast-stack\" style=\"margin-top:16px\" data-toast-host aria-live=\"polite\"></div></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
  var trigger = root.querySelector("[data-toast-trigger]");
  var host = root.querySelector("[data-toast-host]");
  if (!trigger || !host) return;
  trigger.addEventListener("click", function(){
    host.innerHTML = '<div class="lim-toast">Settings saved</div>';
    setTimeout(function(){ host.innerHTML = ""; }, 2400);
  });

    }
  };
})(typeof window !== "undefined" ? window : globalThis);
