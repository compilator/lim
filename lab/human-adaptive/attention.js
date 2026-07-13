/* attention.js — LIM Attention Zone (touch hover analogue) */

(function (global) {
  var LIM = global.LIM || {};

  var STATES = ["hidden", "visible", "attention", "engaged", "activated"];
  var currentAttention = null;
  var observers = [];

  function setState(el, state) {
    if (!el || STATES.indexOf(state) === -1) return;
    for (var i = 0; i < STATES.length; i++) {
      el.classList.toggle("is-" + STATES[i], STATES[i] === state);
      el.classList.toggle("is-attention", state === "attention");
    }
    el.setAttribute("data-lim-lifecycle", state);
    el.dispatchEvent(
      new CustomEvent("lim:attention", {
        bubbles: true,
        detail: { state: state, element: el }
      })
    );
  }

  function clearAttention(except) {
    if (currentAttention && currentAttention !== except) {
      if (currentAttention.classList.contains("is-attention")) {
        setState(currentAttention, "visible");
      }
    }
    if (except) currentAttention = except;
    else currentAttention = null;
  }

  function scoreInZone(rect, zone) {
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    if (cx < zone.left || cx > zone.right || cy < zone.top || cy > zone.bottom) {
      return -1;
    }
    var zx = (zone.left + zone.right) / 2;
    var zy = (zone.top + zone.bottom) / 2;
    var dx = (cx - zx) / Math.max(1, zone.right - zone.left);
    var dy = (cy - zy) / Math.max(1, zone.bottom - zone.top);
    return 1 - Math.sqrt(dx * dx + dy * dy);
  }

  function getAttentionZone() {
    var vh = window.innerHeight || 1;
    var vw = window.innerWidth || 1;
    // Comfort band: lower-middle third — natural thumb / gaze zone
    return {
      left: vw * 0.08,
      right: vw * 0.92,
      top: vh * 0.28,
      bottom: vh * 0.72
    };
  }

  function observe(root, selector) {
    root = root || document;
    selector = selector || "[data-lim-attention]";
    var nodes = root.querySelectorAll(selector);
    if (!nodes.length || typeof IntersectionObserver === "undefined") return null;

    var io = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          var entry = entries[i];
          var el = entry.target;
          if (!entry.isIntersecting) {
            setState(el, "hidden");
            if (currentAttention === el) currentAttention = null;
          } else if (!el.classList.contains("is-attention") && !el.classList.contains("is-engaged")) {
            setState(el, "visible");
          }
        }
        pickAttention(root, selector);
      },
      { root: null, rootMargin: "0px", threshold: [0, 0.25, 0.5, 0.75] }
    );

    for (var n = 0; n < nodes.length; n++) {
      setState(nodes[n], "hidden");
      io.observe(nodes[n]);
      nodes[n].addEventListener("pointerenter", onEngage);
      nodes[n].addEventListener("focusin", onEngage);
      nodes[n].addEventListener("pointerdown", onActivate);
      nodes[n].addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") onActivate.call(this, e);
      });
    }

    function onEngage() {
      clearAttention(this);
      setState(this, "engaged");
      currentAttention = this;
    }

    function onActivate(e) {
      setState(this, "activated");
      if (window.LIM && window.LIM.haptics) window.LIM.haptics.trigger("selection");
      var self = this;
      window.setTimeout(function () {
        if (self.classList.contains("is-activated")) setState(self, "engaged");
      }, 280);
    }

    function onScroll() {
      pickAttention(root, selector);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    observers.push({ io: io, onScroll: onScroll });
    pickAttention(root, selector);
    return io;
  }

  function pickAttention(root, selector) {
    var zone = getAttentionZone();
    var nodes = (root || document).querySelectorAll(selector || "[data-lim-attention]");
    var best = null;
    var bestScore = 0.15;
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.classList.contains("is-engaged") || el.classList.contains("is-activated")) continue;
      if (el.classList.contains("is-hidden")) continue;
      var rect = el.getBoundingClientRect();
      var score = scoreInZone(rect, zone);
      if (score > bestScore) {
        bestScore = score;
        best = el;
      }
    }
    if (best) {
      clearAttention(best);
      setState(best, "attention");
      currentAttention = best;
    } else if (currentAttention && currentAttention.classList.contains("is-attention")) {
      setState(currentAttention, "visible");
      currentAttention = null;
    }
  }

  LIM.attention = {
    states: STATES.slice(),
    observe: observe,
    setState: setState,
    getZone: getAttentionZone,
    getCurrent: function () {
      return currentAttention;
    }
  };

  global.LIM = LIM;
})(typeof window !== "undefined" ? window : this);
