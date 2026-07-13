/* interface-detail.js — builds pattern documentation pages (LIM) */

(function () {
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function t(key, fallback) {
    if (window.LIM && window.LIM.i18n) {
      var v = window.LIM.i18n.t(key);
      if (v && v !== key) return v;
    }
    return fallback || key;
  }

  function lang() {
    return window.LIM && window.LIM.i18n ? window.LIM.i18n.getLanguage() : "en";
  }

  function statusLabel(status) {
    return t("status." + status, status);
  }

  function hasDemo(status) {
    return status === "ready" || status === "preview";
  }

  function listHtml(items) {
    items = items || [];
    return "<ul>" + items.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul>";
  }

  function tocLink(id, label) {
    return '<a href="#' + id + '">' + esc(label) + "</a>";
  }

  function resolveDocs(slug) {
    var L = lang();
    var premium =
      window.LIM && window.LIM.premiumPatterns && window.LIM.premiumPatterns.get
        ? window.LIM.premiumPatterns.get(slug, L)
        : null;
    if (premium) return premium;
    var base =
      (window.LIM && window.LIM.patternContent && window.LIM.patternContent[slug]) ||
      (window.LIMPatternContent && window.LIMPatternContent[slug]);
    if (!base) return null;
    if (L === "ru" && window.LIM && window.LIM.patternContentRu && window.LIM.patternContentRu[slug]) {
      return window.LIM.patternContentRu[slug];
    }
    return base;
  }

  function localizePatternMeta(pattern) {
    if (window.LIM && window.LIM.catalog && window.LIM.catalog.localizePattern) {
      return window.LIM.catalog.localizePattern(pattern);
    }
    return pattern;
  }

  function auditHtml(docs) {
    var items = docs.audit || [];
    if (!items.length) return "";
    var html = '<section class="detail-section" id="audit"><h2>' + esc(t("pattern.audit", "Audit")) + "</h2>";
    items.forEach(function (item) {
      html += '<div class="audit-grid">';
      html += '<div class="audit-card audit-card--bad"><span class="audit-card__label">' + esc(t("pattern.bad", "Bad")) + "</span>";
      html += "<p>" + esc(item.bad) + "</p><strong>" + esc(t("pattern.whyBad", "Why this fails")) + "</strong><p>" + esc(item.whyBad) + "</p></div>";
      html += '<div class="audit-card audit-card--good"><span class="audit-card__label">' + esc(t("pattern.good", "Good")) + "</span>";
      html += "<p>" + esc(item.good) + "</p><strong>" + esc(t("pattern.whyGood", "Why this works")) + "</strong><p>" + esc(item.whyGood) + "</p></div>";
      html += "</div>";
    });
    html += "</section>";
    return html;
  }

  function chipsHtml(title, items, id) {
    items = items || [];
    if (!items.length) return "";
    var data = window.LIM.data || window.LIMData;
    return (
      '<section class="detail-section" id="' +
      id +
      '"><h2>' +
      esc(title) +
      '</h2><div class="relation-chips">' +
      items
        .map(function (item) {
          var slug = String(item)
            .toLowerCase()
            .replace(/\s*\/\s*/g, " ")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
          var known =
            data && data.bySlug
              ? data.bySlug(slug) ||
                data.bySlug(String(item).toLowerCase().replace(/\s+/g, "-"))
              : null;
          if (!known && data && data.patterns) {
            known = data.patterns.find(function (p) {
              return p.title.toLowerCase() === String(item).toLowerCase();
            });
          }
          if (known) {
            return (
              '<a href="' +
              esc(known.slug) +
              '.html">' +
              esc(item) +
              "</a>"
            );
          }
          return "<span>" + esc(item) + "</span>";
        })
        .join("") +
      "</div></section>"
    );
  }

  function mistakesHtml(docs) {
    var items = docs.commonMistakes || [];
    if (!items.length) return "";
    var html = '<section class="detail-section" id="mistakes"><h2>' + esc(t("pattern.commonMistakes", "Common Mistakes")) + "</h2>";
    items.forEach(function (item, i) {
      html += '<article class="mistake-card"><h3>' + (i + 1) + ". " + esc(item.title) + "</h3>";
      html += '<div class="audit-grid"><div class="audit-card audit-card--bad"><span class="audit-card__label">' + esc(t("pattern.bad", "Bad")) + "</span><p>" + esc(item.bad) + "</p></div>";
      html += '<div class="audit-card audit-card--good"><span class="audit-card__label">' + esc(t("pattern.good", "Good")) + "</span><p>" + esc(item.good) + "</p></div></div></article>";
    });
    html += "</section>";
    return html;
  }

  function buildReady(pattern, docs) {
    var related = ((window.LIM.data || window.LIMData).related(pattern.slug, 4) || []).map(localizePatternMeta);
    var navRaw = (window.LIM.data || window.LIMData).neighbors(pattern.slug);
    var nav = {
      prev: navRaw && navRaw.prev ? localizePatternMeta(navRaw.prev) : null,
      next: navRaw && navRaw.next ? localizePatternMeta(navRaw.next) : null
    };
    var isPremium = !!(docs && docs.premium) || (docs && (docs.audit || docs.usedIn || docs.commonMistakes));

    var sections = [
      ["demo", t("pattern.liveDemo", "Live Demo")],
      ["anatomy", t("pattern.anatomy", "Anatomy")],
      ["variants", t("pattern.variants", "Variants")],
      ["states", t("pattern.states", "States")],
      ["accessibility", t("pattern.accessibility", "Accessibility")],
      ["motion", t("pattern.motion", "Motion")],
      ["do-dont", t("pattern.doDont", "Do / Don’t")]
    ];
    if (docs.audit) sections.push(["audit", t("pattern.audit", "Audit")]);
    if (docs.usedIn) sections.push(["used-in", t("pattern.usedIn", "Used in")]);
    if (docs.uses) sections.push(["uses", t("pattern.uses", "Uses")]);
    if (docs.commonMistakes) sections.push(["mistakes", t("pattern.commonMistakes", "Common Mistakes")]);
    sections.push(
      ["related", t("pattern.related", "Related Patterns")],
      ["ai-prompt", t("pattern.aiPrompt", "AI Prompt")],
      ["code", t("pattern.code", "Code")]
    );

    var toc = sections.map(function (s) { return tocLink(s[0], s[1]); }).join("");
    var anatomyItems = (docs.anatomy || [])
      .map(function (item, i) {
        return (
          '<li><span class="anatomy-marker" aria-hidden="true">' +
          (i + 1) +
          "</span><span>" +
          esc(item) +
          "</span></li>"
        );
      })
      .join("");

    var html = "";
    html +=
      '<div class="detail-toc-mobile"><details><summary>' +
      esc(t("navigation.onThisPage", "On this page")) +
      '</summary><nav aria-label="' +
      esc(t("navigation.onThisPage", "On this page")) +
      '">' +
      toc +
      "</nav></details></div>";
    html += '<header class="detail-hero">';
    html +=
      '<nav class="detail-breadcrumbs" aria-label="Breadcrumb"><a href="../interface-library.html">' +
      esc(t("navigation.breadcrumbLibrary", "Library")) +
      '</a><span aria-hidden="true">/</span><a href="../interface-library.html?category=' +
      encodeURIComponent(pattern.categoryKey || pattern.category) +
      '">' +
      esc(pattern.category) +
      '</a><span aria-hidden="true">/</span><span>' +
      esc(pattern.title) +
      "</span></nav>";
    html +=
      '<div class="detail-meta"><span class="detail-meta__pill">' +
      esc(pattern.category) +
      '</span><span class="detail-meta__pill lib-status lib-status--' +
      esc(pattern.status) +
      '">' +
      (pattern.status === "ready"
        ? '<i class="fa-solid fa-check" aria-hidden="true"></i> '
        : '<i class="fa-solid fa-eye" aria-hidden="true"></i> ') +
      statusLabel(pattern.status) +
      '</span><span class="detail-meta__pill">' +
      esc(t("pattern.difficulty." + pattern.difficulty, pattern.difficulty)) +
      "</span></div>";
    html += "<h1>" + esc(pattern.title) + "</h1>";
    html += '<p class="detail-hero__lead">' + esc(docs.definition || pattern.description) + "</p>";
    if (pattern.status === "preview") {
      html += '<p class="detail-preview-note">' + esc(t("status.previewNote")) + "</p>";
    }
    if (isPremium && pattern.status === "ready") {
      html +=
        '<p class="detail-preview-note" style="background:transparent;border-style:dashed">' +
        esc(t("pattern.premiumNote", "LIM premium reference: full documentation section set.")) +
        "</p>";
    }
    html += "</header>";

    html += '<section class="detail-section" id="demo"><h2>' + esc(t("pattern.liveDemo", "Live Demo")) + '</h2><div data-demo-root></div></section>';

    var diagram =
      pattern.slug === "header"
        ? '<div class="anatomy-header-wire" aria-hidden="true"><span class="anatomy-marker">1</span><span class="wire-brand"></span><span class="anatomy-marker">2</span><span class="wire-nav"></span><span class="wire-nav"></span><span class="wire-nav"></span><span class="anatomy-marker">4</span><span class="wire-cta"></span><span class="anatomy-marker">5</span><span class="wire-menu"></span></div>'
        : '<i class="fa-solid fa-' + esc(pattern.icon) + '" style="font-size:2rem;color:var(--text-tertiary)" aria-hidden="true"></i>';
    html +=
      '<section class="detail-section" id="anatomy"><h2>' +
      esc(t("pattern.anatomy", "Anatomy")) +
      '</h2><div class="anatomy-card"><div class="anatomy-diagram">' +
      diagram +
      '</div><ol class="anatomy-list">' +
      anatomyItems +
      "</ol></div></section>";

    html += '<section class="detail-section" id="variants"><h2>' + esc(t("pattern.variants", "Variants")) + "</h2>" + listHtml(docs.variants) + "</section>";
    html += '<section class="detail-section" id="states"><h2>' + esc(t("pattern.states", "States")) + "</h2>" + listHtml(docs.states) + "</section>";
    html += '<section class="detail-section" id="accessibility"><h2>' + esc(t("pattern.accessibility", "Accessibility")) + "</h2>" + listHtml(docs.a11y) + "</section>";
    html += '<section class="detail-section" id="motion"><h2>' + esc(t("pattern.motion", "Motion")) + "</h2>" + listHtml(docs.motion) + "</section>";

    html += '<section class="detail-section" id="do-dont"><h2>' + esc(t("pattern.doDont", "Do / Don’t")) + '</h2><div class="detail-grid-2">';
    html += '<div class="guideline-card guideline-card--do"><h3>' + esc(t("pattern.do", "Do")) + "</h3>" + listHtml((docs.useWhen || []).slice(0, 4)) + "</div>";
    html += '<div class="guideline-card guideline-card--dont"><h3>' + esc(t("pattern.dont", "Don’t")) + "</h3>" + listHtml((docs.avoidWhen || []).slice(0, 4)) + "</div>";
    html += "</div></section>";

    html += auditHtml(docs);
    html += chipsHtml(t("pattern.usedIn", "Used in"), docs.usedIn, "used-in");
    html += chipsHtml(t("pattern.uses", "Uses"), docs.uses, "uses");
    html += mistakesHtml(docs);

    html += '<section class="detail-section" id="related"><h2>' + esc(t("pattern.related", "Related Patterns")) + '</h2><div class="related-grid">';
    html += related
      .map(function (r) {
        return (
          '<a href="' + esc(r.slug) + '.html"><strong>' + esc(r.title) + "</strong><span>" + esc(r.description) + "</span></a>"
        );
      })
      .join("");
    html += "</div></section>";

    var promptText = "";
    html +=
      '<section class="detail-section" id="ai-prompt"><div data-ai-prompt="pattern:' +
      esc(pattern.slug) +
      '" data-ai-title="' +
      esc(t("aiPrompt.title", "AI Prompt")) +
      '"></div></section>';
    window.__LIM_PATTERN_PROMPT__ = null;

    html += '<section class="detail-section" id="code"><h2>' + esc(t("pattern.code", "Code")) + '</h2><div class="code-panel" data-code-root>';
    html += '<div class="code-panel__bar"><div class="code-panel__tabs" role="tablist" aria-label="Code language">';
    html += '<button type="button" role="tab" data-code-tab="html" aria-selected="true">HTML</button>';
    html += '<button type="button" role="tab" data-code-tab="css" aria-selected="false">CSS</button>';
    html += '<button type="button" role="tab" data-code-tab="js" aria-selected="false">JavaScript</button>';
    html += '</div><button type="button" class="code-panel__copy" data-code-copy>' + esc(t("buttons.copy", "Copy")) + "</button></div>";
    html += '<div class="u-sr-only" aria-live="polite" data-code-live></div>';
    html += '<pre data-code-panel="html"><code></code></pre>';
    html += '<pre data-code-panel="css" hidden><code></code></pre>';
    html += '<pre data-code-panel="js" hidden><code></code></pre>';
    html += '</div><p class="code-note">' + esc(t("pattern.codeNote")) + "</p></section>";

    html += '<nav class="detail-pager" aria-label="Pattern pagination">';
    if (nav.prev) {
      html +=
        '<a href="' +
        esc(nav.prev.slug) +
        '.html"><span>' +
        esc(t("pattern.previous", "Previous")) +
        "</span>" +
        esc(nav.prev.title) +
        "</a>";
    } else html += "<span></span>";
    if (nav.next) {
      html +=
        '<a href="' +
        esc(nav.next.slug) +
        '.html" style="text-align:right"><span>' +
        esc(t("pattern.next", "Next")) +
        "</span>" +
        esc(nav.next.title) +
        "</a>";
    }
    html += "</nav>";

    return { html: html, toc: toc };
  }

  function buildStub(pattern) {
    var navRaw = (window.LIM.data || window.LIMData).neighbors(pattern.slug);
    var nav = {
      prev: navRaw && navRaw.prev ? localizePatternMeta(navRaw.prev) : null,
      next: navRaw && navRaw.next ? localizePatternMeta(navRaw.next) : null
    };
    var related = ((window.LIM.data || window.LIMData).related(pattern.slug, 4) || []).map(localizePatternMeta);
    var html = "";
    html += '<header class="detail-hero">';
    html +=
      '<nav class="detail-breadcrumbs" aria-label="Breadcrumb"><a href="../interface-library.html">' +
      esc(t("navigation.breadcrumbLibrary", "Library")) +
      '</a><span aria-hidden="true">/</span><span>' +
      esc(pattern.category) +
      '</span><span aria-hidden="true">/</span><span>' +
      esc(pattern.title) +
      "</span></nav>";
    html +=
      '<div class="detail-meta"><span class="detail-meta__pill">' +
      esc(pattern.category) +
      '</span><span class="detail-meta__pill lib-status lib-status--' +
      esc(pattern.status) +
      '">' +
      statusLabel(pattern.status) +
      '</span><span class="detail-meta__pill">' +
      esc(t("pattern.difficulty." + pattern.difficulty, pattern.difficulty)) +
      "</span></div>";
    html += "<h1>" + esc(pattern.title) + "</h1>";
    html += '<p class="detail-hero__lead">' + esc(pattern.description) + "</p></header>";
    html +=
      '<section class="detail-section" id="roadmap"><h2>' +
      esc(t("pattern.roadmap", "Roadmap")) +
      "</h2><p>" +
      esc(t("pattern.roadmapLead")) +
      "</p></section>";
    html += '<section class="detail-section" id="related"><h2>' + esc(t("pattern.related", "Related Patterns")) + '</h2><div class="related-grid">';
    html += related
      .map(function (r) {
        return '<a href="' + esc(r.slug) + '.html"><strong>' + esc(r.title) + "</strong><span>" + esc(r.description) + "</span></a>";
      })
      .join("");
    html += "</div></section>";
    html += '<nav class="detail-pager" aria-label="Pattern pagination">';
    if (nav.prev) html += '<a href="' + esc(nav.prev.slug) + '.html"><span>' + esc(t("pattern.previous")) + "</span>" + esc(nav.prev.title) + "</a>";
    else html += "<span></span>";
    if (nav.next) html += '<a href="' + esc(nav.next.slug) + '.html" style="text-align:right"><span>' + esc(t("pattern.next")) + "</span>" + esc(nav.next.title) + "</a>";
    html += "</nav>";
    return { html: html, toc: tocLink("roadmap", t("pattern.roadmap", "Roadmap")) + tocLink("related", t("pattern.related", "Related Patterns")) };
  }

  function bindToc(root) {
    var links = root.querySelectorAll(".detail-toc a, .detail-toc-mobile a");
    var map = [];
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (href.charAt(0) !== "#") continue;
      var el = document.getElementById(href.slice(1));
      if (el) map.push({ link: links[i], el: el });
    }
    function sync() {
      var y = window.scrollY + 96;
      var current = map[0] ? map[0].link : null;
      for (var i = 0; i < map.length; i++) {
        if (map[i].el.offsetTop <= y) current = map[i].link;
      }
      for (var j = 0; j < links.length; j++) links[j].classList.remove("is-active");
      if (current) current.classList.add("is-active");
    }
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  }

  function loadDemo(slug, mount, codeRoot) {
    var existing = window.LIMDemos && window.LIMDemos[slug];
    function run(demo) {
      if (!demo || !mount) return;
      mount.innerHTML =
        demo.toolbarHtml +
        '<div class="demo-stage" data-demo-frame><div class="demo-stage__frame" data-demo-viewport><div class="demo-viewport" data-demo-theme="light">' +
        demo.html +
        "</div></div></div>";
      if (demo.init) demo.init(mount);
      if (window.LIMDemoControls) window.LIMDemoControls.init(mount);
      if (window.LIMCodeTabs && codeRoot) window.LIMCodeTabs.init(codeRoot, demo.code || { html: "", css: "", js: "" });
    }
    if (existing) {
      run(existing);
      return;
    }
    var script = document.createElement("script");
    script.src = "../assets/js/demos/" + slug + ".js";
    script.onload = function () {
      run(window.LIMDemos && window.LIMDemos[slug]);
    };
    script.onerror = function () {
      if (mount) {
        mount.innerHTML =
          '<div class="callout"><div class="callout__body"><span class="callout__title">' +
          esc(t("library.demo", "Demo")) +
          "</span><p>" +
          esc(t("messages.demoUnavailable")) +
          "</p></div></div>";
      }
    };
    document.body.appendChild(script);
  }

  function render() {
    var main = document.querySelector("[data-interface-detail]");
    if (!main || (!(window.LIM && window.LIM.data) && !window.LIMData)) return;
    var dataApi = window.LIM.data || window.LIMData;
    var slug = document.body.getAttribute("data-pattern");
    var raw = dataApi.bySlug(slug);
    if (!raw) {
      main.innerHTML = "<p>" + esc(t("messages.error", "Something went wrong.")) + "</p>";
      return;
    }
    function paint() {
      var pattern = localizePatternMeta(raw);
      document.title = pattern.title + " — " + t("meta.libraryTitle", "Interface Library");
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", pattern.description);
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", pattern.title + " — " + t("meta.libraryTitle"));
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", pattern.description);
      var docs = resolveDocs(slug);
      var built = hasDemo(pattern.status) && docs ? buildReady(pattern, docs) : buildStub(pattern);
      main.innerHTML =
        '<div class="detail-shell"><div class="detail-main">' +
        built.html +
        '</div><aside class="detail-toc" aria-label="' +
        esc(t("navigation.onThisPage", "On this page")) +
        '"><p class="detail-toc__title">' +
        esc(t("navigation.onThisPage", "On this page")) +
        "</p><nav>" +
        built.toc +
        "</nav></aside></div>";
      bindToc(main);
      if (window.LIM && window.LIM.aiPrompt) {
        document.querySelectorAll("[data-ai-prompt]").forEach(function (el) {
          el.removeAttribute("data-ai-ready");
        });
        window.LIM.aiPrompt.init();
      }
      if (hasDemo(pattern.status)) {
        loadDemo(slug, main.querySelector("[data-demo-root]"), main.querySelector("[data-code-root]"));
      }
    }
    if (window.LIM && window.LIM.catalog && window.LIM.catalog.load) {
      window.LIM.catalog.load().then(paint).catch(paint);
    } else {
      paint();
    }
  }

  function init() {
    render();
    window.addEventListener("lim:languagechange", function () {
      render();
    });
  }

  window.LIM = window.LIM || {};
  window.LIM.detail = { init: init, render: render };
  window.LIMDetail = window.LIM.detail;
})();
