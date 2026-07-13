/* sensors.js — LIM environmental / device sensors (progressive) */

(function (global) {
  var LIM = global.LIM || {};

  var orientation = { beta: 0, gamma: 0, alpha: 0, allowed: false };
  var listeners = [];
  var bound = false;

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function timeOfDay() {
    var h = new Date().getHours();
    if (h >= 5 && h < 11) return "morning";
    if (h >= 11 && h < 17) return "day";
    if (h >= 17 && h < 21) return "evening";
    return "night";
  }

  function emit() {
    for (var i = 0; i < listeners.length; i++) listeners[i](orientation);
  }

  function onOrient(e) {
    if (reducedMotion()) return;
    orientation.beta = e.beta || 0;
    orientation.gamma = e.gamma || 0;
    orientation.alpha = e.alpha || 0;
    emit();
  }

  function requestOrientation() {
    if (bound || reducedMotion()) return Promise.resolve(false);
    if (
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function"
    ) {
      return DeviceOrientationEvent.requestPermission().then(function (state) {
        if (state === "granted") {
          orientation.allowed = true;
          window.addEventListener("deviceorientation", onOrient, true);
          bound = true;
          return true;
        }
        return false;
      }).catch(function () {
        return false;
      });
    }
    if ("ondeviceorientation" in window || typeof DeviceOrientationEvent !== "undefined") {
      orientation.allowed = true;
      window.addEventListener("deviceorientation", onOrient, true);
      bound = true;
      return Promise.resolve(true);
    }
    return Promise.resolve(false);
  }

  function subscribe(fn) {
    if (typeof fn === "function") listeners.push(fn);
    return function () {
      listeners = listeners.filter(function (f) {
        return f !== fn;
      });
    };
  }

  /** Map orientation to tiny CSS translate values (px). */
  function parallaxOffset(maxPx) {
    maxPx = maxPx == null ? 6 : maxPx;
    if (reducedMotion() || !orientation.allowed) return { x: 0, y: 0 };
    var x = Math.max(-maxPx, Math.min(maxPx, (orientation.gamma || 0) * 0.15));
    var y = Math.max(-maxPx, Math.min(maxPx, (orientation.beta || 0) * 0.08 - 2));
    return { x: x, y: y };
  }

  LIM.sensors = {
    getOrientation: function () {
      return Object.assign({}, orientation);
    },
    requestOrientation: requestOrientation,
    subscribe: subscribe,
    parallaxOffset: parallaxOffset,
    timeOfDay: timeOfDay,
    prefersReducedMotion: reducedMotion,
    isLandscape: function () {
      return window.matchMedia("(orientation: landscape)").matches;
    }
  };

  global.LIM = LIM;
})(typeof window !== "undefined" ? window : this);
