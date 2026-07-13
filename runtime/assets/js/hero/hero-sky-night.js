/* hero-sky-night.js — stars + moon procedural night sky (Canvas 2D) */

(function () {
  var STAR_COUNT = 96;

  function rand(seed) {
    var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function makeStars(w, h) {
    var stars = [];
    for (var i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: rand(i + 2) * w,
        y: rand(i + 102) * h * 0.82,
        r: rand(i + 202) > 0.82 ? 1.6 : 1,
        phase: rand(i + 302) * Math.PI * 2,
        speed: 0.6 + rand(i + 402) * 1.4,
        base: 0.35 + rand(i + 502) * 0.55
      });
    }
    return stars;
  }

  function drawNightGradient(ctx, w, h) {
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#02040c");
    g.addColorStop(0.45, "#0a1024");
    g.addColorStop(0.75, "#121832");
    g.addColorStop(1, "#1a1e3a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function drawMoon(ctx, w, h, pulse) {
    var mx = w * 0.78;
    var my = h * 0.22;
    var r = Math.min(w, h) * 0.055;

    var glow = ctx.createRadialGradient(mx, my, r * 0.4, mx, my, r * 5.5);
    glow.addColorStop(0, "rgba(255, 255, 255, " + (0.14 + pulse * 0.06) + ")");
    glow.addColorStop(0.35, "rgba(220, 230, 255, 0.06)");
    glow.addColorStop(1, "rgba(220, 230, 255, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(mx - r * 6, my - r * 6, r * 12, r * 12);

    ctx.save();
    ctx.shadowColor = "rgba(255, 255, 255, 0.45)";
    ctx.shadowBlur = r * 0.8;
    ctx.fillStyle = "#f4f6ff";
    ctx.beginPath();
    ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#b8c0d8";
    ctx.beginPath();
    ctx.arc(mx - r * 0.35, my - r * 0.15, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx + r * 0.28, my + r * 0.2, r * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx - r * 0.05, my + r * 0.38, r * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawStars(ctx, stars, time, reduced) {
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var twinkle = reduced
        ? s.base
        : s.base + Math.sin(time * 0.001 * s.speed + s.phase) * 0.22;
      ctx.fillStyle = "rgba(255, 255, 255, " + Math.max(0.12, Math.min(1, twinkle)) + ")";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function createNightSky(canvas, options) {
    options = options || {};
    var reduced = !!options.reduced;
    var ctx = canvas.getContext("2d", { alpha: false });
    var w = 0;
    var h = 0;
    var dpr = 1;
    var stars = [];
    var raf = 0;
    var running = false;
    var time = 0;

    function resize(width, height, pixelRatio) {
      var cap = options.dprCap !== undefined ? options.dprCap : 2;
      dpr = Math.min(pixelRatio || 1, cap);
      w = Math.max(1, Math.floor(width));
      h = Math.max(1, Math.floor(height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeStars(w, h);
    }

    function frame() {
      if (!ctx || !w || !h) return;
      drawNightGradient(ctx, w, h);
      var pulse = reduced ? 0.5 : 0.5 + Math.sin(time * 0.0008) * 0.5;
      drawMoon(ctx, w, h, pulse);
      drawStars(ctx, stars, time, reduced);
    }

    function tick(ts) {
      if (!running) return;
      time = ts || 0;
      frame();
      if (!reduced) raf = window.requestAnimationFrame(tick);
    }

    function start() {
      if (!ctx) return;
      running = true;
      frame();
      if (!reduced) raf = window.requestAnimationFrame(tick);
    }

    function stop() {
      running = false;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function destroy() {
      stop();
    }

    return {
      resize: resize,
      start: start,
      stop: stop,
      renderStatic: frame,
      destroy: destroy,
      setDprCap: function (cap) {
        options.dprCap = cap;
      }
    };
  }

  window.LIM = window.LIM || {};
  window.LIM.HeroSkyNight = { create: createNightSky };
})();
