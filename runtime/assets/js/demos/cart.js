/* demos/cart.js — LIM live demo */
(function (global) {
  global.LIMDemos = global.LIMDemos || {};
  global.LIMDemos["cart"] = {
    toolbarHtml: "<div class=\"demo-toolbar\" role=\"toolbar\" aria-label=\"Demo controls\">\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-viewport-btn=\"desktop\" aria-pressed=\"true\">Desktop</button>\n    <button type=\"button\" data-demo-viewport-btn=\"tablet\" aria-pressed=\"false\">Tablet</button>\n    <button type=\"button\" data-demo-viewport-btn=\"mobile\" aria-pressed=\"false\">Mobile</button>\n  </div>\n  <div class=\"demo-toolbar__group\">\n    <button type=\"button\" data-demo-theme-btn=\"light\" aria-pressed=\"true\">Light</button>\n    <button type=\"button\" data-demo-theme-btn=\"dark\" aria-pressed=\"false\">Dark</button>\n  </div>\n  <button type=\"button\" class=\"lim-btn\" data-demo-reset>Reset</button>\n</div>",
    html: "<div class=\"demo-block\">\n  <div class=\"lim-cart-line\"><span>Ceramic Lamp</span><strong>$128</strong></div>\n  <div class=\"lim-cart-line\"><span>Linen Shade</span><strong>$46</strong></div>\n  <div class=\"lim-cart-line\"><span>Total</span><strong>$174</strong></div>\n  <button class=\"lim-btn lim-btn--primary\" type=\"button\" style=\"margin-top:16px\">Checkout</button>\n</div>",
    code: {
      html: "<div class=\"demo-block\">\n  <div class=\"lim-cart-line\"><span>Ceramic Lamp</span><strong>$128</strong></div>\n  <div class=\"lim-cart-line\"><span>Linen Shade</span><strong>$46</strong></div>\n  <div class=\"lim-cart-line\"><span>Total</span><strong>$174</strong></div>\n  <button class=\"lim-btn lim-btn--primary\" type=\"button\" style=\"margin-top:16px\">Checkout</button>\n</div>",
      css: "/* Pattern styles live in demos.css */",
      js: "/* Progressive enhancement optional */"
    },
    init: function (root) {
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
