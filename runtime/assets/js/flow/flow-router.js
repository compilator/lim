/* flow-router.js — spatial chapter routing for LIM Flow Engine */

(function () {
  var EXCLUDED_SLUGS = { library: true };

  function chapters() {
    return (window.LIM && window.LIM.chapters) || [];
  }

  function flowChapters() {
    return chapters().filter(function (ch) {
      return !EXCLUDED_SLUGS[ch.slug];
    });
  }

  function chapterIndex(slug) {
    var list = chapters();
    for (var i = 0; i < list.length; i++) {
      if (list[i].slug === slug) return i;
    }
    return -1;
  }

  function getChapter(slug) {
    var i = chapterIndex(slug);
    return i >= 0 ? chapters()[i] : null;
  }

  function normalizePath(pathname) {
    var path = (pathname || "").replace(/\\/g, "/");
    if (!path || path === "/") return "/index.html";
    if (path.charAt(path.length - 1) === "/") return path + "index.html";
    return path;
  }

  function resolveSlugFromUrl(pathname) {
    var path = normalizePath(pathname);
    var file = path.split("/").pop() || "index.html";
    var list = chapters();
    for (var i = 0; i < list.length; i++) {
      var href = list[i].href.split("#")[0];
      var hrefFile = href.split("/").pop() || href;
      if (hrefFile === file) return list[i].slug;
      if (file === "index.html" && list[i].slug === "introduction") return "introduction";
    }
    return null;
  }

  function resolveAbsoluteUrl(chapter) {
    if (!chapter) return null;
    var href = chapter.href.split("#")[0];
    if (href.charAt(0) === "/") return href;
    return "/" + href.replace(/^\//, "");
  }

  function resolveUrlFromSlug(slug) {
    return resolveAbsoluteUrl(getChapter(slug));
  }

  function isFlowChapter(slug) {
    return !!slug && !EXCLUDED_SLUGS[slug] && chapterIndex(slug) >= 0;
  }

  function isFlowUrl(url) {
    try {
      var target = new URL(url, window.location.origin);
      if (target.origin !== window.location.origin) return false;
      var slug = resolveSlugFromUrl(target.pathname);
      return isFlowChapter(slug);
    } catch (e) {
      return false;
    }
  }

  function getDirection(fromSlug, toSlug) {
    var fromIdx = chapterIndex(fromSlug);
    var toIdx = chapterIndex(toSlug);
    if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return "none";
    return toIdx > fromIdx ? "forward" : "back";
  }

  function flowNeighbors(slug) {
    var list = flowChapters();
    var idx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i].slug === slug) {
        idx = i;
        break;
      }
    }
    if (idx < 0) return { prev: null, next: null };
    return {
      prev: idx > 0 ? list[idx - 1] : null,
      next: idx < list.length - 1 ? list[idx + 1] : null
    };
  }

  window.LIM = window.LIM || {};
  window.LIM.FlowRouter = {
    flowChapters: flowChapters,
    chapterIndex: chapterIndex,
    getChapter: getChapter,
    normalizePath: normalizePath,
    resolveSlugFromUrl: resolveSlugFromUrl,
    resolveAbsoluteUrl: resolveAbsoluteUrl,
    resolveUrlFromSlug: resolveUrlFromSlug,
    isFlowChapter: isFlowChapter,
    isFlowUrl: isFlowUrl,
    getDirection: getDirection,
    flowNeighbors: flowNeighbors
  };
})();
