/* flow-history.js — History API + per-scene scroll restoration */

(function () {
  var scrollMap = new Map();
  var onNavigate = null;
  var bound = false;

  function saveScroll(url) {
    scrollMap.set(url, window.scrollY || 0);
  }

  function getScroll(url) {
    return scrollMap.has(url) ? scrollMap.get(url) : 0;
  }

  function push(url, state) {
    state = state || {};
    state.flow = true;
    window.history.pushState(state, "", url);
  }

  function replace(url, state) {
    state = state || {};
    state.flow = true;
    window.history.replaceState(state, "", url);
  }

  function onPopState(e) {
    if (!onNavigate) return;
    var state = e.state || {};
    onNavigate({
      url: window.location.pathname + window.location.search,
      slug: state.slug || null,
      fromPopstate: true
    });
  }

  function init(options) {
    options = options || {};
    onNavigate = options.onNavigate || null;
    if (bound) return;
    bound = true;
    window.addEventListener("popstate", onPopState);
  }

  function destroy() {
    if (!bound) return;
    bound = false;
    window.removeEventListener("popstate", onPopState);
    onNavigate = null;
  }

  window.LIM = window.LIM || {};
  window.LIM.FlowHistory = {
    saveScroll: saveScroll,
    getScroll: getScroll,
    push: push,
    replace: replace,
    init: init,
    destroy: destroy
  };
})();
