/* demos/calendar.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["calendar"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\"><div class=\"lim-cal\" aria-label=\"July 2026\">\n  <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>\n  <span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>\n  <span>6</span><span>7</span><span>8</span><span>9</span><span class=\"on\" aria-current=\"date\">10</span><span>11</span><span>12</span>\n</div></div>",
    code: {
      html: "<div class=\"demo-block\"><div class=\"lim-cal\" aria-label=\"July 2026\">\n  <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>\n  <span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>\n  <span>6</span><span>7</span><span>8</span><span>9</span><span class=\"on\" aria-current=\"date\">10</span><span>11</span><span>12</span>\n</div></div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
