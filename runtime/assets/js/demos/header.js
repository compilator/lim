/* demos/header.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["header"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"lim-header-scene\" data-header-demo>\n  <header class=\"lim-header\">\n    <a class=\"lim-header__brand\" href=\"#\">\n      <span class=\"lim-header__mark\" aria-hidden=\"true\">LIM</span>\n      <span>Northline</span>\n    </a>\n    <nav class=\"lim-header__nav\" aria-label=\"Primary\" data-header-nav>\n      <a href=\"#\" aria-current=\"page\">Product</a>\n      <a href=\"#\">Solutions</a>\n      <a href=\"#\">Pricing</a>\n      <a href=\"#\">Resources</a>\n      <a href=\"#\">Company</a>\n    </nav>\n    <div class=\"lim-header__actions\">\n      <a class=\"lim-header__cta\" href=\"#\">Start free</a>\n      <button class=\"lim-header__menu\" type=\"button\" data-header-menu aria-expanded=\"false\" aria-controls=\"lim-header-drawer\" aria-label=\"Open menu\">\n        <i class=\"fa-solid fa-bars\" aria-hidden=\"true\"></i>\n      </button>\n    </div>\n  </header>\n  <div class=\"lim-drawer\" id=\"lim-header-drawer\" data-header-drawer hidden>\n    <div class=\"lim-drawer__panel\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Mobile navigation\">\n      <a href=\"#\" aria-current=\"page\">Product</a>\n      <a href=\"#\">Solutions</a>\n      <a href=\"#\">Pricing</a>\n      <a href=\"#\">Resources</a>\n      <a href=\"#\">Company</a>\n      <a class=\"lim-header__cta\" href=\"#\" style=\"margin-top:12px;text-align:center\">Start free</a>\n    </div>\n  </div>\n  <div class=\"demo-block\">\n    <h3>Workspace overview</h3>\n    <p>Demo page content sits below the header so the pattern reads as a real product surface.</p>\n  </div>\n</div>",
    code: {
      html: "<div class=\"lim-header-scene\" data-header-demo>\n  <header class=\"lim-header\">\n    <a class=\"lim-header__brand\" href=\"#\">\n      <span class=\"lim-header__mark\" aria-hidden=\"true\">LIM</span>\n      <span>Northline</span>\n    </a>\n    <nav class=\"lim-header__nav\" aria-label=\"Primary\" data-header-nav>\n      <a href=\"#\" aria-current=\"page\">Product</a>\n      <a href=\"#\">Solutions</a>\n      <a href=\"#\">Pricing</a>\n      <a href=\"#\">Resources</a>\n      <a href=\"#\">Company</a>\n    </nav>\n    <div class=\"lim-header__actions\">\n      <a class=\"lim-header__cta\" href=\"#\">Start free</a>\n      <button class=\"lim-header__menu\" type=\"button\" data-header-menu aria-expanded=\"false\" aria-controls=\"lim-header-drawer\" aria-label=\"Open menu\">\n        <i class=\"fa-solid fa-bars\" aria-hidden=\"true\"></i>\n      </button>\n    </div>\n  </header>\n  <div class=\"lim-drawer\" id=\"lim-header-drawer\" data-header-drawer hidden>\n    <div class=\"lim-drawer__panel\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Mobile navigation\">\n      <a href=\"#\" aria-current=\"page\">Product</a>\n      <a href=\"#\">Solutions</a>\n      <a href=\"#\">Pricing</a>\n      <a href=\"#\">Resources</a>\n      <a href=\"#\">Company</a>\n      <a class=\"lim-header__cta\" href=\"#\" style=\"margin-top:12px;text-align:center\">Start free</a>\n    </div>\n  </div>\n  <div class=\"demo-block\">\n    <h3>Workspace overview</h3>\n    <p>Demo page content sits below the header so the pattern reads as a real product surface.</p>\n  </div>\n</div>",
      css: ".lim-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  min-height: 72px;\n  padding: 0 20px;\n  border-bottom: 1px solid var(--border);\n  background: var(--surface);\n}\n.lim-header__brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  text-decoration: none;\n  color: var(--text-primary);\n  font-weight: 700;\n  min-height: 44px;\n}\n.lim-header__nav { display: flex; gap: 4px; }\n.lim-header__nav a {\n  display: inline-flex;\n  align-items: center;\n  min-height: 44px;\n  padding: 0 12px;\n  color: var(--text-secondary);\n  text-decoration: none;\n  border-radius: 8px;\n}\n.lim-header__nav a[aria-current=\"page\"] {\n  color: var(--text-primary);\n  box-shadow: inset 0 -2px 0 var(--accent);\n}\n.lim-header__cta {\n  display: inline-flex;\n  align-items: center;\n  min-height: 44px;\n  padding: 0 16px;\n  border-radius: 8px;\n  background: var(--accent);\n  color: #fff;\n  text-decoration: none;\n  font-weight: 600;\n}\n.lim-header__menu {\n  display: none;\n  width: 44px;\n  height: 44px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--surface);\n}\n@media (max-width: 900px) {\n  .lim-header__nav { display: none; }\n  .lim-header__menu { display: inline-flex; align-items: center; justify-content: center; }\n}",
      js: "(function () {\n  var root = document.querySelector(\"[data-header-demo]\");\n  if (!root) return;\n  var btn = root.querySelector(\"[data-header-menu]\");\n  var drawer = root.querySelector(\"[data-header-drawer]\");\n  var panel = drawer.querySelector(\".lim-drawer__panel\");\n  var lastFocus = null;\n\n  function setOpen(open) {\n    btn.setAttribute(\"aria-expanded\", open ? \"true\" : \"false\");\n    btn.setAttribute(\"aria-label\", open ? \"Close menu\" : \"Open menu\");\n    drawer.hidden = !open;\n    drawer.classList.toggle(\"is-open\", open);\n    document.documentElement.style.overflow = open ? \"hidden\" : \"\";\n    if (open) {\n      lastFocus = document.activeElement;\n      panel.querySelector(\"a\").focus();\n    } else if (lastFocus) {\n      lastFocus.focus();\n    }\n  }\n\n  btn.addEventListener(\"click\", function () {\n    setOpen(btn.getAttribute(\"aria-expanded\") !== \"true\");\n  });\n  drawer.addEventListener(\"click\", function (e) {\n    if (e.target === drawer) setOpen(false);\n  });\n  document.addEventListener(\"keydown\", function (e) {\n    if (e.key === \"Escape\" && btn.getAttribute(\"aria-expanded\") === \"true\") {\n      setOpen(false);\n    }\n  });\n})();"
    },
    init: function (root) {
    var scene = root.querySelector("[data-header-demo]");
    if (!scene) return;
    var btn = scene.querySelector("[data-header-menu]");
    var drawer = scene.querySelector("[data-header-drawer]");
    var panel = drawer.querySelector(".lim-drawer__panel");
    var lastFocus = null;
    var viewport = root.querySelector("[data-demo-viewport]");

    function setOpen(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      drawer.hidden = !open;
      drawer.classList.toggle("is-open", open);
      if (viewport) viewport.style.overflow = open ? "hidden" : "";
      if (open) {
        lastFocus = document.activeElement;
        var first = panel.querySelector("a");
        if (first) first.focus();
      } else if (lastFocus) {
        lastFocus.focus();
      }
    }

    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) setOpen(false);
    });
    scene.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") setOpen(false);
    });
    root.addEventListener("lim:demo-reset", function () { setOpen(false); });

    }
  };
})(typeof window !== "undefined" ? window : globalThis);
