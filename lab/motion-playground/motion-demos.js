/* motion-demos.js — interactive Motion Language labs (LIM) */

(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function t(key, fallback) {
    if (window.LIM && window.LIM.i18n) {
      var v = window.LIM.i18n.t(key);
      if (v && v !== key) return v;
    }
    return fallback || key;
  }

  function labShell(id, title, desc, stageHtml, code) {
    return (
      '<div class="motion-lab" data-motion-lab="' +
      id +
      '">' +
      '<div class="motion-lab__bar"><span class="motion-lab__title">' +
      title +
      '</span><div class="motion-lab__actions">' +
      '<button type="button" class="lim-btn lim-btn--primary" data-lab-play>' +
      t("buttons.play", "Play") +
      "</button>" +
      '<button type="button" class="lim-btn" data-lab-replay>' +
      t("buttons.replay", "Replay") +
      "</button>" +
      '<button type="button" class="lim-btn" data-lab-code aria-expanded="false">' +
      t("buttons.code", "Code") +
      "</button>" +
      "</div></div>" +
      '<div class="motion-lab__stage" data-lab-stage>' +
      stageHtml +
      "</div>" +
      '<p class="motion-lab__desc">' +
      desc +
      "</p>" +
      '<div class="motion-lab__code" data-lab-code-panel hidden>' +
      '<div class="motion-lab__code-bar"><span>' +
      t("buttons.code", "Code") +
      "</span>" +
      '<button type="button" class="lim-btn" data-lab-copy>' +
      t("buttons.copy", "Copy") +
      "</button></div>" +
      "<pre><code>" +
      code.replace(/&/g, "&amp;").replace(/</g, "&lt;") +
      "</code></pre></div></div>"
    );
  }

  function bindLab(root, playFn) {
    var play = root.querySelector("[data-lab-play]");
    var replay = root.querySelector("[data-lab-replay]");
    var codeBtn = root.querySelector("[data-lab-code]");
    var panel = root.querySelector("[data-lab-code-panel]");
    var copy = root.querySelector("[data-lab-copy]");
    var code = root.querySelector("code");

    function run() {
      playFn(root);
    }

    if (play) play.addEventListener("click", run);
    if (replay) replay.addEventListener("click", run);
    if (codeBtn && panel) {
      codeBtn.addEventListener("click", function () {
        var open = panel.hasAttribute("hidden");
        if (open) panel.removeAttribute("hidden");
        else panel.setAttribute("hidden", "");
        panel.classList.toggle("is-open", open);
        codeBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    if (copy && code) {
      copy.addEventListener("click", function () {
        var text = code.textContent || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text);
        }
        copy.textContent = t("buttons.copied", "Copied");
        setTimeout(function () {
          copy.textContent = t("buttons.copy", "Copy");
        }, 1200);
      });
    }
  }

  function initDuration(mount) {
    var stage =
      '<div class="motion-chip-row" data-duration-chips>' +
      [100, 200, 350, 500, 1000]
        .map(function (ms, i) {
          return (
            '<button type="button" class="motion-chip' +
            (ms === 350 ? " is-active" : "") +
            '" data-ms="' +
            ms +
            '">' +
            ms +
            "ms</button>"
          );
        })
        .join("") +
      '</div><div class="motion-dot" data-duration-dot></div>';
    mount.innerHTML = labShell(
      "duration",
      t("demos.durationTitle", "Duration comparison"),
      t("demos.durationDesc"),
      stage,
      ".target {\n  transition: transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1);\n}"
    );
    var lab = mount.querySelector("[data-motion-lab]");
    var current = 350;
    lab.querySelectorAll("[data-ms]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        current = Number(btn.getAttribute("data-ms"));
        lab.querySelectorAll("[data-ms]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });
    bindLab(lab, function (root) {
      var dot = root.querySelector("[data-duration-dot]");
      if (!dot) return;
      if (reduced) {
        dot.style.transform = "translateX(120px)";
        return;
      }
      dot.style.transition = "none";
      dot.style.transform = "translateX(0)";
      void dot.offsetWidth;
      dot.style.transition = "transform " + current + "ms cubic-bezier(0.2, 0.8, 0.2, 1)";
      dot.style.transform = "translateX(140px)";
    });
  }

  function initCurves(mount) {
    var curves = [
      { id: "linear", label: "Linear", ease: "linear", d: "M4 60 L116 12" },
      { id: "ease", label: "Ease", ease: "ease", d: "M4 60 C40 60, 40 12, 116 12" },
      { id: "ease-out", label: "Ease Out", ease: "ease-out", d: "M4 60 C20 20, 70 12, 116 12" },
      {
        id: "standard",
        label: "LIM Standard",
        ease: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        d: "M4 60 C28 60, 48 12, 116 12"
      },
      {
        id: "emphasized",
        label: "LIM Emphasized",
        ease: "cubic-bezier(0.22, 1, 0.36, 1)",
        d: "M4 60 C36 60, 40 8, 116 12"
      }
    ];
    var stage =
      '<div class="motion-curve-grid">' +
      curves
        .map(function (c) {
          return (
            '<div class="motion-curve" data-curve="' +
            c.id +
            '">' +
            '<svg viewBox="0 0 120 72" aria-hidden="true"><path d="' +
            c.d +
            '" fill="none" stroke="currentColor" stroke-width="2" opacity="0.55"/><circle cx="4" cy="60" r="3" fill="currentColor"/><circle cx="116" cy="12" r="3" fill="currentColor"/></svg>' +
            '<button type="button" class="motion-chip" data-ease="' +
            c.ease +
            '">' +
            c.label +
            "</button></div>"
          );
        })
        .join("") +
      '</div><div class="motion-track" style="margin-top:20px"><span class="motion-track__thumb" data-curve-thumb></span></div>';
    mount.innerHTML = labShell(
      "curves",
      t("demos.curvesTitle", "Motion curves"),
      t("demos.curvesDesc"),
      stage,
      "transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);"
    );
    var lab = mount.querySelector("[data-motion-lab]");
    var ease = "cubic-bezier(0.2, 0.8, 0.2, 1)";
    lab.querySelectorAll("[data-ease]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ease = btn.getAttribute("data-ease");
        lab.querySelectorAll("[data-ease]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });
    bindLab(lab, function (root) {
      var thumb = root.querySelector("[data-curve-thumb]");
      if (!thumb) return;
      if (reduced) {
        thumb.style.left = "100%";
        return;
      }
      thumb.style.transition = "none";
      thumb.style.left = "0%";
      void thumb.offsetWidth;
      thumb.style.transition = "left 700ms " + ease;
      thumb.style.left = "100%";
    });
  }

  function initAttention(mount) {
    var stage =
      '<div class="motion-pair">' +
      '<div class="motion-pair__panel"><div class="motion-pair__label motion-pair__label--bad">Chaotic</div>' +
      '<div class="motion-stack" data-attn-bad><span></span><span></span><span></span><span></span></div></div>' +
      '<div class="motion-pair__panel"><div class="motion-pair__label motion-pair__label--good">Composed</div>' +
      '<div class="motion-stack" data-attn-good><span></span><span></span><span></span><span></span></div></div>' +
      "</div>";
    mount.innerHTML = labShell(
      "attention",
      t("demos.attentionTitle", "Attention hierarchy"),
      t("demos.attentionDesc"),
      stage,
      ".item { transition: opacity 280ms, transform 280ms; }\n.item:nth-child(n) { transition-delay: calc(var(--i) * 40ms); }"
    );
    var lab = mount.querySelector("[data-motion-lab]");
    bindLab(lab, function (root) {
      var bad = root.querySelectorAll("[data-attn-bad] span");
      var good = root.querySelectorAll("[data-attn-good] span");
      bad.forEach(function (el, i) {
        el.style.transition = "none";
        el.style.opacity = "0";
        el.style.transform = "translate(" + (i % 2 ? 18 : -18) + "px," + (12 + i * 4) + "px) rotate(" + (i * 4 - 6) + "deg)";
        void el.offsetWidth;
        if (reduced) {
          el.style.opacity = "1";
          el.style.transform = "none";
          return;
        }
        el.style.transition = "opacity 180ms linear, transform 180ms linear";
        el.style.transitionDelay = i * 30 + "ms";
        el.style.opacity = "1";
        el.style.transform = "translate(" + (i % 2 ? -10 : 10) + "px,0) rotate(" + (i % 2 ? 3 : -3) + "deg)";
      });
      good.forEach(function (el, i) {
        el.style.transition = "none";
        el.style.opacity = "0";
        el.style.transform = "translateY(12px)";
        void el.offsetWidth;
        if (reduced) {
          el.style.opacity = "1";
          el.style.transform = "none";
          return;
        }
        el.style.transition = "opacity 320ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1)";
        el.style.transitionDelay = i * 45 + "ms";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    });
  }

  function initShared(mount) {
    var stage =
      '<div class="motion-flip" data-flip>' +
      '<button type="button" class="motion-flip__card" data-flip-card aria-expanded="false">' +
      "<strong>Shared element</strong>" +
      '<p style="margin:8px 0 0;color:var(--text-secondary);font-size:0.875rem">Tap to expand into detail.</p>' +
      '<div data-flip-detail hidden style="margin-top:12px;color:var(--text-secondary);font-size:0.875rem">Detail content stays connected to the origin card so the mind tracks continuity instead of a hard cut.</div>' +
      "</button></div>";
    mount.innerHTML = labShell(
      "shared",
      t("demos.sharedTitle", "Shared elements"),
      t("demos.sharedDesc"),
      stage,
      "/* Measure first, invert, then play */\nelement.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;\nrequestAnimationFrame(() => element.style.transform = '');"
    );
    var lab = mount.querySelector("[data-motion-lab]");
    bindLab(lab, function (root) {
      var card = root.querySelector("[data-flip-card]");
      var detail = root.querySelector("[data-flip-detail]");
      if (!card || !detail) return;
      var open = card.getAttribute("aria-expanded") === "true";
      open = !open;
      card.setAttribute("aria-expanded", open ? "true" : "false");
      card.classList.toggle("is-open", open);
      if (open) detail.removeAttribute("hidden");
      else detail.setAttribute("hidden", "");
      if (reduced) return;
      card.animate(
        [
          { transform: open ? "scale(0.98)" : "scale(1.02)", opacity: 0.92 },
          { transform: "scale(1)", opacity: 1 }
        ],
        { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    });
  }

  function initPushOverlay(mount) {
    var stage =
      '<div class="motion-chip-row"><button type="button" class="motion-chip is-active" data-mode="overlay">Overlay</button>' +
      '<button type="button" class="motion-chip" data-mode="push">Push</button></div>' +
      '<div class="motion-overlay-scene" data-scene><div class="motion-overlay-scene__page">Primary content remains readable.</div>' +
      '<div class="motion-overlay-scene__panel"><strong>Secondary panel</strong><p style="margin:8px 0 0;color:var(--text-secondary);font-size:0.875rem">Filters / details</p></div></div>';
    mount.innerHTML = labShell(
      "push-overlay",
      t("demos.pushTitle", "Push vs Overlay"),
      t("demos.pushDesc"),
      stage,
      ".panel { transform: translateX(-100%); transition: transform 320ms var(--ease-standard); }\n.scene.is-open .panel { transform: none; }"
    );
    var lab = mount.querySelector("[data-motion-lab]");
    var mode = "overlay";
    lab.querySelectorAll("[data-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        mode = btn.getAttribute("data-mode");
        lab.querySelectorAll("[data-mode]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });
    bindLab(lab, function (root) {
      var scene = root.querySelector("[data-scene]");
      if (!scene) return;
      scene.classList.toggle("is-push", mode === "push");
      scene.classList.remove("is-open");
      void scene.offsetWidth;
      scene.classList.add("is-open");
      if (!reduced) {
        scene.querySelector(".motion-overlay-scene__panel").style.transition =
          "transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1)";
        scene.querySelector(".motion-overlay-scene__page").style.transition =
          "transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1)";
      }
    });
  }

  function initArc(mount) {
    var stage = '<div class="motion-arc-stage"><span class="motion-arc-stage__ball" data-arc></span></div>';
    mount.innerHTML = labShell(
      "arc",
      t("demos.arcTitle", "Arc motion"),
      t("demos.arcDesc"),
      stage,
      "offset-path: path('M 20 120 C 120 20, 220 20, 360 120');\noffset-distance: 0% → 100%;"
    );
    var lab = mount.querySelector("[data-motion-lab]");
    bindLab(lab, function (root) {
      var ball = root.querySelector("[data-arc]");
      if (!ball) return;
      if (reduced) {
        ball.style.left = "88%";
        ball.style.top = "70%";
        return;
      }
      ball.animate(
        [
          { left: "8%", top: "70%" },
          { left: "48%", top: "28%" },
          { left: "88%", top: "70%" }
        ],
        { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    });
  }

  function initDistance(mount) {
    var stage = '<div class="motion-dot" data-distance-dot style="transform:translateY(0)"></div>';
    mount.innerHTML = labShell(
      "distance",
      "Travel distance",
      "Small state changes travel a short distance (8–16px). Large spatial shifts may travel farther, but never so far that orientation is lost.",
      stage,
      "transform: translateY(12px) → translateY(0);\n/* Keep entrances within ~18–22px */"
    );
    var lab = mount.querySelector("[data-motion-lab]");
    bindLab(lab, function (root) {
      var dot = root.querySelector("[data-distance-dot]");
      if (!dot) return;
      if (reduced) {
        dot.style.opacity = "1";
        dot.style.transform = "none";
        return;
      }
      dot.style.transition = "none";
      dot.style.opacity = "0";
      dot.style.transform = "translateY(48px)";
      void dot.offsetWidth;
      dot.style.transition = "opacity 320ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)";
      dot.style.opacity = "1";
      dot.style.transform = "translateY(0)";
      setTimeout(function () {
        dot.style.transition = "none";
        dot.style.transform = "translateY(14px)";
        dot.style.opacity = "0";
        void dot.offsetWidth;
        dot.style.transition = "opacity 280ms ease, transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1)";
        dot.style.opacity = "1";
        dot.style.transform = "translateY(0)";
      }, 900);
    });
  }

  function initPhysics(mount) {
    var stage = '<div class="motion-dot" data-physics-dot></div>';
    mount.innerHTML = labShell(
      "physics",
      "Physics without bounce",
      "LIM allows gentle deceleration, not spring overshoot. Overshoot reads as playful or unstable in serious product surfaces.",
      stage,
      "/* Prefer emphasized ease over spring bounce */\ncubic-bezier(0.22, 1, 0.36, 1)"
    );
    var lab = mount.querySelector("[data-motion-lab]");
    bindLab(lab, function (root) {
      var dot = root.querySelector("[data-physics-dot]");
      if (!dot) return;
      if (reduced) {
        dot.style.transform = "translateX(140px)";
        return;
      }
      dot.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(140px)" }
        ],
        { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    });
  }

  var map = {
    "motion-duration": initDuration,
    "motion-distance": initDistance,
    "motion-attention": initAttention,
    "motion-shared": initShared,
    "motion-push-overlay": initPushOverlay,
    "motion-curves": initCurves,
    "motion-arc": initArc,
    "motion-physics": initPhysics
  };

  function init() {
    Object.keys(map).forEach(function (key) {
      var el = document.querySelector("[data-demo='" + key + "']");
      if (el) map[key](el);
    });
  }

  window.LIM = window.LIM || {};
  window.LIM.motionDemos = { init: init };
})();
