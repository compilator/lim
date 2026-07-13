/* code-tabs.js — HTML/CSS/JS code panel with copy (LIM) */

(function () {
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function init(root, sources) {
    if (!root || !sources) return;
    var tabs = root.querySelectorAll("[data-code-tab]");
    var panels = root.querySelectorAll("[data-code-panel]");
    var copyBtn = root.querySelector("[data-code-copy]");
    var live = root.querySelector("[data-code-live]");
    var active = "html";

    function show(lang) {
      active = lang;
      for (var i = 0; i < tabs.length; i++) {
        var on = tabs[i].getAttribute("data-code-tab") === lang;
        tabs[i].classList.toggle("is-active", on);
        tabs[i].setAttribute("aria-selected", on ? "true" : "false");
      }
      for (var p = 0; p < panels.length; p++) {
        var match = panels[p].getAttribute("data-code-panel") === lang;
        panels[p].hidden = !match;
      }
      if (copyBtn) copyBtn.textContent = "Copy";
    }

    for (var t = 0; t < tabs.length; t++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          show(btn.getAttribute("data-code-tab"));
        });
      })(tabs[t]);
    }

    root.addEventListener("keydown", function (e) {
      if (!e.target.matches("[data-code-tab]")) return;
      var order = ["html", "css", "js"];
      var idx = order.indexOf(active);
      if (e.key === "ArrowRight") {
        e.preventDefault();
        show(order[(idx + 1) % order.length]);
        root.querySelector('[data-code-tab="' + active + '"]').focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        show(order[(idx - 1 + order.length) % order.length]);
        root.querySelector('[data-code-tab="' + active + '"]').focus();
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = sources[active] || "";
        function done() {
          copyBtn.textContent = "Copied";
          if (live) live.textContent = "Code copied to clipboard";
          setTimeout(function () {
            copyBtn.textContent = "Copy";
            if (live) live.textContent = "";
          }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(function () {
            fallbackCopy(text);
            done();
          });
        } else {
          fallbackCopy(text);
          done();
        }
      });
    }

    function fallbackCopy(text) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch (e) {}
      document.body.removeChild(ta);
    }

    // Fill panels
    for (var key in sources) {
      if (!Object.prototype.hasOwnProperty.call(sources, key)) continue;
      var panel = root.querySelector('[data-code-panel="' + key + '"] code');
      if (panel) panel.innerHTML = escapeHtml(sources[key]);
    }

    show("html");
  }

  window.LIM = window.LIM || {};
  window.LIM.codeTabs = { init: init };
  window.LIMCodeTabs = window.LIM.codeTabs;
})();
