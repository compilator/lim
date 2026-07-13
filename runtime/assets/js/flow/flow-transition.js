/* flow-transition.js — spatial scene transitions (translateX + opacity) */

(function () {
  var DURATION_MS = 420;

  function prefersReduced() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function run(viewport, outgoing, incoming, direction, reduced) {
    reduced = reduced || prefersReduced();
    if (!viewport || !incoming) return Promise.resolve();

    incoming.classList.add("flow-scene--incoming");
    incoming.classList.add(
      direction === "back" ? "flow-scene--from-left" : "flow-scene--from-right"
    );
    viewport.appendChild(incoming);

    if (reduced || !outgoing) {
      if (outgoing && outgoing.parentNode) outgoing.parentNode.removeChild(outgoing);
      incoming.classList.remove("flow-scene--from-left", "flow-scene--from-right", "flow-scene--incoming");
      incoming.classList.add("flow-scene--active");
      return Promise.resolve();
    }

    outgoing.classList.add("flow-scene--outgoing");
    outgoing.classList.add(
      direction === "back" ? "flow-scene--to-right" : "flow-scene--to-left"
    );

    if (outgoing.offsetHeight) outgoing.offsetHeight;

    incoming.classList.add("flow-scene--active");
    outgoing.classList.add("flow-scene--exit");

    return new Promise(function (resolve) {
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        if (outgoing && outgoing.parentNode) outgoing.parentNode.removeChild(outgoing);
        incoming.classList.remove(
          "flow-scene--from-left",
          "flow-scene--from-right",
          "flow-scene--incoming"
        );
        resolve();
      }

      incoming.addEventListener("transitionend", function onEnd(e) {
        if (e.propertyName !== "transform" && e.propertyName !== "opacity") return;
        incoming.removeEventListener("transitionend", onEnd);
        finish();
      });

      window.setTimeout(finish, DURATION_MS + 60);
    });
  }

  window.LIM = window.LIM || {};
  window.LIM.FlowTransition = {
    DURATION_MS: DURATION_MS,
    run: run
  };
})();
