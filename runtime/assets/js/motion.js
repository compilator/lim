/* motion.js — reveals + home hero depth */

(function () {
  function initReveal(reduced) {
    var els = document.querySelectorAll(".reveal");
    document.documentElement.classList.add("js-ready");

    if (reduced || !("IntersectionObserver" in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add("is-visible");
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (!entries[i].isIntersecting) continue;
        entries[i].target.classList.add("is-visible");
        io.unobserve(entries[i].target);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    for (var j = 0; j < els.length; j++) io.observe(els[j]);
  }

  function initHomeHero(reduced) {
    var hero = document.querySelector("[data-home-hero]");
    if (!hero) return;

    var layers = hero.querySelectorAll("[data-depth]");
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var visible = true;

    hero.classList.add("is-active");

    if ("IntersectionObserver" in window) {
      var heroIO = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        hero.classList.toggle("is-active", visible);
        if (!visible) {
          for (var i = 0; i < layers.length; i++) {
            layers[i].style.transform = "";
          }
        }
      }, { threshold: 0.02 });
      heroIO.observe(hero);
    }

    if (reduced || !fine || !layers.length) return;

    var px = 0, py = 0, tx = 0, ty = 0, raf = 0;

    function render() {
      raf = 0;
      if (!visible) return;
      px += (tx - px) * 0.08;
      py += (ty - py) * 0.08;
      for (var i = 0; i < layers.length; i++) {
        var depth = parseFloat(layers[i].getAttribute("data-depth") || "0.2");
        layers[i].style.transform =
          "translate3d(" + (px * depth * 22) + "px," + (py * depth * 16) + "px,0)";
      }
      if (Math.abs(tx - px) > 0.001 || Math.abs(ty - py) > 0.001) {
        raf = window.requestAnimationFrame(render);
      }
    }

    hero.addEventListener("pointermove", function (e) {
      if (!visible) return;
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = window.requestAnimationFrame(render);
    });

    hero.addEventListener("pointerleave", function () {
      tx = 0;
      ty = 0;
      if (!raf) raf = window.requestAnimationFrame(render);
    });
  }

  function initPlayground() {
    var stage = document.querySelector("[data-playground-stage]");
    if (!stage) return;

    var radius = document.querySelector("[data-control-radius]");
    var gap = document.querySelector("[data-control-gap]");
    var tone = document.querySelector("[data-control-tone]");
    var preview = stage.querySelector("[data-playground-card]");

    function sync() {
      if (!preview) return;
      if (radius) preview.style.borderRadius = radius.value + "px";
      if (gap) preview.style.padding = gap.value + "px";
      if (tone) {
        preview.dataset.tone = tone.value;
        preview.style.background =
          tone.value === "accent" ? "var(--accent)" :
          tone.value === "dark" ? "var(--hero-bg)" : "var(--surface)";
        preview.style.color =
          tone.value === "surface" ? "var(--text-primary)" : "#fff";
      }
    }

    if (radius) radius.addEventListener("input", sync);
    if (gap) gap.addEventListener("input", sync);
    if (tone) tone.addEventListener("change", sync);
    sync();
  }

  window.LIM = window.LIM || {};
  window.LIM.motion = {
    init: function (reduced) {
      initReveal(reduced);
      initHomeHero(reduced);
      initPlayground();
    }
  };
  window.LIMMotion = window.LIM.motion;
})();
