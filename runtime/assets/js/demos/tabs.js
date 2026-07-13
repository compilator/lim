/* demos/tabs.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["tabs"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\" data-tabs-demo>\n  <div class=\"lim-tabs\" role=\"tablist\" aria-label=\"Sections\">\n    <button type=\"button\" role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-a\" id=\"tab-a\">Overview</button>\n    <button type=\"button\" role=\"tab\" aria-selected=\"false\" aria-controls=\"panel-b\" id=\"tab-b\">Details</button>\n    <button type=\"button\" role=\"tab\" aria-selected=\"false\" aria-controls=\"panel-c\" id=\"tab-c\">Activity</button>\n  </div>\n  <div id=\"panel-a\" role=\"tabpanel\" aria-labelledby=\"tab-a\"><p>Overview panel content.</p></div>\n  <div id=\"panel-b\" role=\"tabpanel\" aria-labelledby=\"tab-b\" hidden><p>Details panel content.</p></div>\n  <div id=\"panel-c\" role=\"tabpanel\" aria-labelledby=\"tab-c\" hidden><p>Activity panel content.</p></div>\n</div>",
    code: {
      html: "<div class=\"demo-block\" data-tabs-demo>\n  <div class=\"lim-tabs\" role=\"tablist\" aria-label=\"Sections\">\n    <button type=\"button\" role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-a\" id=\"tab-a\">Overview</button>\n    <button type=\"button\" role=\"tab\" aria-selected=\"false\" aria-controls=\"panel-b\" id=\"tab-b\">Details</button>\n    <button type=\"button\" role=\"tab\" aria-selected=\"false\" aria-controls=\"panel-c\" id=\"tab-c\">Activity</button>\n  </div>\n  <div id=\"panel-a\" role=\"tabpanel\" aria-labelledby=\"tab-a\"><p>Overview panel content.</p></div>\n  <div id=\"panel-b\" role=\"tabpanel\" aria-labelledby=\"tab-b\" hidden><p>Details panel content.</p></div>\n  <div id=\"panel-c\" role=\"tabpanel\" aria-labelledby=\"tab-c\" hidden><p>Activity panel content.</p></div>\n</div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
  var rootTabs = root.querySelector("[data-tabs-demo]");
  if (!rootTabs) return;
  var tabs = rootTabs.querySelectorAll('[role="tab"]');
  tabs.forEach(function(tab){
    tab.addEventListener("click", function(){
      tabs.forEach(function(t){
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        var panel = rootTabs.querySelector("#" + t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
    });
  });

    }
  };
})(typeof window !== "undefined" ? window : globalThis);
