/* human-adaptive-demos.js — chapter interactive demos */

(function () {
  function t(key, vars) {
    if (window.LIM && window.LIM.i18n) {
      var v = window.LIM.i18n.t(key, vars);
      if (v && v !== key) return v;
    }
    return key;
  }

  function initAttentionDemo() {
    if (!window.LIM || !window.LIM.attention) return;
    var roots = document.querySelectorAll("[data-hai-attention]");
    for (var i = 0; i < roots.length; i++) {
      window.LIM.attention.observe(roots[i], "[data-lim-attention]");
    }
  }

  function initHapticsDemo() {
    if (!window.LIM || !window.LIM.haptics) return;
    var statuses = document.querySelectorAll("[data-hai-haptics-status]");
    var msg = window.LIM.haptics.isSupported()
      ? t("demos.hapticsAvailable")
      : t("demos.hapticsUnavailable");
    for (var s = 0; s < statuses.length; s++) statuses[s].textContent = msg;
    var buttons = document.querySelectorAll("[data-hai-haptic]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var token = this.getAttribute("data-hai-haptic");
        var ok = window.LIM.haptics.trigger(token);
        var text = ok
          ? t("demos.hapticsTriggered", { token: token })
          : t("demos.hapticsSkipped", { token: token });
        for (var j = 0; j < statuses.length; j++) statuses[j].textContent = text;
      });
    }
  }

  function initSensorNote() {
    var notes = document.querySelectorAll("[data-hai-sensor-status]");
    if (!notes.length || !window.LIM || !window.LIM.sensors) return;
    var text = t("demos.sensorStatus", {
      tod: window.LIM.sensors.timeOfDay(),
      orientation: window.LIM.sensors.isLandscape() ? t("demos.landscape") : t("demos.portrait"),
      reduced: window.LIM.sensors.prefersReducedMotion() ? t("demos.on") : t("demos.off")
    });
    for (var i = 0; i < notes.length; i++) notes[i].textContent = text;
  }

  function init() {
    if (!document.body || document.body.getAttribute("data-chapter") !== "human-adaptive") return;
    initAttentionDemo();
    initHapticsDemo();
    initSensorNote();
  }

  window.LIM = window.LIM || {};
  window.LIM.humanAdaptive = { init: init };
})();
