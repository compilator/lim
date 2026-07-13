/* demos/code-block.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["code-block"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><pre class=\"lim-code\"><code>const theme = localStorage.getItem(\"lim-theme\") || \"light\";\ndocument.documentElement.setAttribute(\"data-theme\", theme);</code></pre>\n<button class=\"lim-btn\" type=\"button\" data-copy-code style=\"margin-top:12px\">Copy</button></div>",
    code: {
      html: "<div class=\"demo-block\"><pre class=\"lim-code\"><code>const theme = localStorage.getItem(\"lim-theme\") || \"light\";\ndocument.documentElement.setAttribute(\"data-theme\", theme);</code></pre>\n<button class=\"lim-btn\" type=\"button\" data-copy-code style=\"margin-top:12px\">Copy</button></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
  var btn = root.querySelector("[data-copy-code]");
  var code = root.querySelector(".lim-code code");
  if (btn && code) btn.addEventListener("click", function(){
    navigator.clipboard && navigator.clipboard.writeText(code.textContent||"");
    btn.textContent = "Copied";
    setTimeout(function(){ btn.textContent = "Copy"; }, 1200);
  });

    }
  };
})(typeof window !== "undefined" ? window : globalThis);
