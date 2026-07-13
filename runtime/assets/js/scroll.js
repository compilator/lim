/* scroll.js — progress bar + sticky header state */

(function () {
  window.LIM = window.LIM || {};
  window.LIM.scroll = {
    init: function () {
      var progress = document.querySelector("[data-progress]");
      var header = document.querySelector("[data-site-header]");
      var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var ticking = false;

      function update() {
        ticking = false;
        var y = window.scrollY || 0;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress) {
          progress.style.transform = "scaleX(" + (max ? y / max : 0) + ")";
        }
        if (header) {
          header.classList.toggle("is-scrolled", y > 12);
        }
      }

      function onScroll() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      }

      window.addEventListener("scroll", onScroll, { passive: true });
      update();

      return { reduced: reduced };
    }
  };
  window.LIMScroll = window.LIM.scroll;
})();
