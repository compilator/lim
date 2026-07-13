/* haptics.js — LIM semantic haptic feedback (progressive enhancement) */

(function (global) {
  var LIM = global.LIM || {};

  var TOKENS = {
    tick: [8],
    selection: [12],
    confirm: [10, 40, 16],
    warning: [24, 40, 24],
    error: [40, 30, 40, 30, 50],
    boundary: [6, 30, 6]
  };

  var lastAt = 0;
  var MIN_GAP = 48;
  var enabled = true;

  try {
    var saved = localStorage.getItem("lim-haptics");
    if (saved === "off") enabled = false;
  } catch (e) {}

  function canVibrate() {
    return (
      enabled &&
      typeof navigator !== "undefined" &&
      typeof navigator.vibrate === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function trigger(token) {
    if (!canVibrate()) return false;
    var pattern = TOKENS[token];
    if (!pattern) return false;
    var now = Date.now();
    if (now - lastAt < MIN_GAP) return false;
    lastAt = now;
    try {
      return navigator.vibrate(pattern);
    } catch (err) {
      return false;
    }
  }

  function setEnabled(value) {
    enabled = !!value;
    try {
      localStorage.setItem("lim-haptics", enabled ? "on" : "off");
    } catch (e) {}
  }

  LIM.haptics = {
    tokens: Object.keys(TOKENS),
    trigger: trigger,
    isSupported: function () {
      return typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
    },
    isEnabled: function () {
      return enabled;
    },
    setEnabled: setEnabled,
    /** @deprecated use trigger(token) */
    vibrate: function (ms) {
      if (!canVibrate()) return false;
      try {
        return navigator.vibrate(ms);
      } catch (e) {
        return false;
      }
    }
  };

  global.LIM = LIM;
})(typeof window !== "undefined" ? window : this);
