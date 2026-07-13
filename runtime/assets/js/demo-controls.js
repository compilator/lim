/* demo-controls.js — viewport & theme controls for live demos (LIM) */

(function () {
  function init(root) {
    if (!root) return;
    var stage = root.querySelector("[data-demo-frame]");
    var frame = root.querySelector("[data-demo-viewport]");
    if (!stage || !frame) return;

    var viewport = "desktop";
    var theme = "light";
    var widths = { desktop: "100%", tablet: "768px", mobile: "390px" };

    function apply() {
      frame.style.width = widths[viewport] || "100%";
      frame.setAttribute("data-demo-theme", theme);
      frame.classList.toggle("is-tablet", viewport === "tablet");
      frame.classList.toggle("is-mobile", viewport === "mobile");

      var vpBtns = root.querySelectorAll("[data-demo-viewport-btn]");
      for (var i = 0; i < vpBtns.length; i++) {
        var on = vpBtns[i].getAttribute("data-demo-viewport-btn") === viewport;
        vpBtns[i].classList.toggle("is-active", on);
        vpBtns[i].setAttribute("aria-pressed", on ? "true" : "false");
      }
      var themeBtns = root.querySelectorAll("[data-demo-theme-btn]");
      for (var t = 0; t < themeBtns.length; t++) {
        var ton = themeBtns[t].getAttribute("data-demo-theme-btn") === theme;
        themeBtns[t].classList.toggle("is-active", ton);
        themeBtns[t].setAttribute("aria-pressed", ton ? "true" : "false");
      }
    }

    root.addEventListener("click", function (e) {
      var vp = e.target.closest("[data-demo-viewport-btn]");
      if (vp) {
        viewport = vp.getAttribute("data-demo-viewport-btn") || "desktop";
        apply();
        return;
      }
      var th = e.target.closest("[data-demo-theme-btn]");
      if (th) {
        theme = th.getAttribute("data-demo-theme-btn") || "light";
        apply();
        return;
      }
      if (e.target.closest("[data-demo-reset]")) {
        viewport = "desktop";
        theme = "light";
        apply();
        root.dispatchEvent(new CustomEvent("lim:demo-reset"));
      }
    });

    apply();
    return {
      reset: function () {
        viewport = "desktop";
        theme = "light";
        apply();
      },
      getTheme: function () {
        return theme;
      },
      getViewport: function () {
        return viewport;
      }
    };
  }

  window.LIM = window.LIM || {};
  window.LIM.demoControls = { init: init };
  window.LIMDemoControls = window.LIM.demoControls;
})();
