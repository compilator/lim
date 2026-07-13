/* hero-sky-day.js — lightweight procedural day sky (Canvas 2D) */

(function () {
  var CLOUD_COUNT = 5;

  function rand(seed) {
    var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function makeClouds(w, h) {
    var clouds = [];
    for (var i = 0; i < CLOUD_COUNT; i++) {
      clouds.push({
        x: rand(i + 1) * w,
        y: h * (0.12 + rand(i + 11) * 0.38),
        scale: 0.55 + rand(i + 21) * 0.85,
        speed: 0.012 + rand(i + 31) * 0.028,
        alpha: 0.18 + rand(i + 41) * 0.22
      });
    }
    return clouds;
  }

  function drawSky(ctx, w, h) {
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#6eb8e8");
    g.addColorStop(0.42, "#9fd4f5");
    g.addColorStop(0.72, "#c8e8fa");
    g.addColorStop(1, "#e8f4fc");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    var glow = ctx.createRadialGradient(w * 0.72, h * 0.18, 0, w * 0.72, h * 0.18, w * 0.35);
    glow.addColorStop(0, "rgba(255, 248, 220, 0.35)");
    glow.addColorStop(1, "rgba(255, 248, 220, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  }

  function drawCloud(ctx, cloud, w, h) {
    var base = Math.min(w, h) * 0.09 * cloud.scale;
    var parts = [
      { dx: 0, dy: 0, r: base },
      { dx: base * 0.85, dy: base * 0.08, r: base * 0.78 },
      { dx: -base * 0.78, dy: base * 0.12, r: base * 0.7 },
      { dx: base * 1.55, dy: base * 0.18, r: base * 0.62 },
      { dx: -base * 1.42, dy: base * 0.2, r: base * 0.58 }
    ];

    ctx.save();
    ctx.globalAlpha = cloud.alpha;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      var g = ctx.createRadialGradient(
        cloud.x + p.dx,
        cloud.y + p.dy,
        0,
        cloud.x + p.dx,
        cloud.y + p.dy,
        p.r
      );
      g.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      g.addColorStop(0.55, "rgba(255, 255, 255, 0.45)");
      g.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cloud.x + p.dx, cloud.y + p.dy, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function createDaySky(canvas, options) {
    options = options || {};
    var reduced = !!options.reduced;
    var ctx = canvas.getContext("2d", { alpha: false });
    var w = 0;
    var h = 0;
    var dpr = 1;
    var clouds = [];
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
      clouds = makeClouds(w, h);
    }

    function frame() {
      if (!ctx || !w || !h) return;
      drawSky(ctx, w, h);

      if (!reduced) {
        for (var i = 0; i < clouds.length; i++) {
          clouds[i].x += clouds[i].speed;
          if (clouds[i].x > w + w * 0.2) clouds[i].x = -w * 0.25;
          clouds[i].y += Math.sin(time * 0.0004 + i) * 0.015;
        }
      }

      for (var j = 0; j < clouds.length; j++) {
        drawCloud(ctx, clouds[j], w, h);
      }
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
  window.LIM.HeroSkyDay = { create: createDaySky };
})();
