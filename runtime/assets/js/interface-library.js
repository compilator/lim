/* interface-library.js — catalog rendering, search, filters (LIM) */

(function () {
  var DEBOUNCE_MS = 120;
  var state = null;

  var THUMB = {
    header: '<div class="pattern-thumbnail pattern-thumbnail--header"><i></i><i></i><i></i></div>',
    "mega-menu": '<div class="pattern-thumbnail pattern-thumbnail--mega"><b></b><span><i></i><i></i><i></i></span></div>',
    sidebar: '<div class="pattern-thumbnail pattern-thumbnail--sidebar"><aside></aside><main><i></i><i></i></main></div>',
    breadcrumbs: '<div class="pattern-thumbnail pattern-thumbnail--crumbs"><i></i><em>/</em><i></i><em>/</em><i></i></div>',
    pagination: '<div class="pattern-thumbnail pattern-thumbnail--pages"><i></i><i class="on"></i><i></i><i></i></div>',
    tabs: '<div class="pattern-thumbnail pattern-thumbnail--tabs"><i class="on"></i><i></i><i></i><b></b></div>',
    "search-bar": '<div class="pattern-thumbnail pattern-thumbnail--search"><i></i></div>',
    hero: '<div class="pattern-thumbnail pattern-thumbnail--hero"><i></i><i></i><b></b></div>',
    "feature-grid": '<div class="pattern-thumbnail pattern-thumbnail--pricing"><i></i><i></i><i></i></div>',
    pricing: '<div class="pattern-thumbnail pattern-thumbnail--pricing"><i></i><i></i><i></i></div>',
    faq: '<div class="pattern-thumbnail pattern-thumbnail--acc"><i></i><i></i><i></i></div>',
    cta: '<div class="pattern-thumbnail pattern-thumbnail--hero"><i></i><b></b></div>',
    "product-card": '<div class="pattern-thumbnail pattern-thumbnail--product"><b></b><i></i><i></i></div>',
    cart: '<div class="pattern-thumbnail pattern-thumbnail--cart"><i></i><i></i><b></b></div>',
    checkout: '<div class="pattern-thumbnail pattern-thumbnail--forms"><i></i><i></i><span></span></div>',
    article: '<div class="pattern-thumbnail pattern-thumbnail--content"><i></i><i></i><i></i></div>',
    documentation: '<div class="pattern-thumbnail pattern-thumbnail--sidebar"><aside></aside><main><i></i><i></i></main></div>',
    "code-block": '<div class="pattern-thumbnail pattern-thumbnail--cmd"><i></i><b></b><b></b></div>',
    input: '<div class="pattern-thumbnail pattern-thumbnail--field"><label></label><i></i></div>',
    checkbox: '<div class="pattern-thumbnail pattern-thumbnail--forms"><i></i><i></i></div>',
    select: '<div class="pattern-thumbnail pattern-thumbnail--field"><label></label><i></i></div>',
    uploader: '<div class="pattern-thumbnail pattern-thumbnail--modal"><b><i></i><i></i></b></div>',
    toast: '<div class="pattern-thumbnail pattern-thumbnail--toast"><i></i></div>',
    modal: '<div class="pattern-thumbnail pattern-thumbnail--modal"><b><i></i><i></i><span></span></b></div>',
    tooltip: '<div class="pattern-thumbnail pattern-thumbnail--fb"><i></i></div>',
    "empty-state": '<div class="pattern-thumbnail pattern-thumbnail--fb"><i></i></div>',
    accordion: '<div class="pattern-thumbnail pattern-thumbnail--acc"><i></i><i></i><i></i></div>',
    calendar: '<div class="pattern-thumbnail pattern-thumbnail--pricing"><i></i><i></i><i></i></div>',
    "cookie-banner": '<div class="pattern-thumbnail pattern-thumbnail--cookie"><i></i><span></span></div>',
    "theme-switcher": '<div class="pattern-thumbnail pattern-thumbnail--util"><i></i><i></i></div>'
  };

  var CAT_FALLBACK = {
    Navigation: "nav",
    Marketing: "mkt",
    Commerce: "shop",
    Content: "content",
    Dashboard: "dash",
    Forms: "forms",
    Feedback: "fb",
    Utilities: "util"
  };

  function escapeHtml(s) {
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

  function statusLabel(status) {
    if (window.LIM && window.LIM.i18n) return t("status." + status, status);
    if (window.LIM && window.LIM.statusLabel) return window.LIM.statusLabel(status);
    if (status === "ready") return "Ready";
    if (status === "preview") return "Preview";
    if (status === "future") return "Future";
    return "Planned";
  }

  function thumbnail(pattern) {
    if (THUMB[pattern.slug]) return THUMB[pattern.slug];
    var fb = CAT_FALLBACK[pattern.category] || "util";
    return '<div class="pattern-thumbnail pattern-thumbnail--' + fb + '"><i></i><i></i><i></i></div>';
  }

  function localize(pattern) {
    if (window.LIM && window.LIM.catalog && window.LIM.catalog.localizePattern) {
      return window.LIM.catalog.localizePattern(pattern);
    }
    return pattern;
  }

  function categoryLabel(categoryKey) {
    if (window.LIM && window.LIM.catalog && window.LIM.catalog.getCategoryLabel) {
      return window.LIM.catalog.getCategoryLabel(categoryKey);
    }
    return categoryKey;
  }

  function difficultyLabel(level) {
    return t("pattern.difficulty." + level, level);
  }

  function cardHtml(raw) {
    var pattern = localize(raw);
    var categoryKey = raw.category;
    var featured = pattern.featured ? " is-featured" : "";
    var status = pattern.status || "planned";
    var searchBlob = [
      raw.title,
      pattern.title,
      raw.description,
      pattern.description,
      categoryKey,
      pattern.category,
      (raw.aliases || []).join(" "),
      raw.slug,
      status
    ]
      .join(" ")
      .toLowerCase();
    return (
      '<a class="library-card principle-preview' + featured + '" href="interfaces/' + escapeHtml(pattern.slug) + '.html"' +
      ' data-lib-card data-slug="' + escapeHtml(pattern.slug) + '"' +
      ' data-title="' + escapeHtml(String(pattern.title).toLowerCase()) + '"' +
      ' data-category="' + escapeHtml(categoryKey) + '"' +
      ' data-difficulty="' + escapeHtml(pattern.difficulty) + '"' +
      ' data-status="' + escapeHtml(status) + '"' +
      ' data-icon="' + escapeHtml(pattern.icon) + '"' +
      ' data-aliases="' + escapeHtml((pattern.aliases || []).join(" ")) + '"' +
      ' data-description="' + escapeHtml(String(pattern.description).toLowerCase()) + '"' +
      ' data-search="' + escapeHtml(searchBlob) + '">' +
      '<div class="library-card__header">' +
      '<span class="library-card__category">' + escapeHtml(pattern.category) + "</span>" +
      '<span class="library-card__status lib-status lib-status--' + escapeHtml(status) + '">' +
      (status === "ready"
        ? '<i class="fa-solid fa-check" aria-hidden="true"></i> '
        : status === "preview"
          ? '<i class="fa-solid fa-eye" aria-hidden="true"></i> '
          : "") +
      statusLabel(status) +
      "</span></div>" +
      '<div class="library-card__preview" aria-hidden="true">' +
      '<i class="fa-solid fa-' + escapeHtml(pattern.icon) + ' library-card__icon"></i>' +
      thumbnail(raw) +
      "</div>" +
      '<div class="library-card__content">' +
      "<h2>" + escapeHtml(pattern.title) + "</h2>" +
      "<p>" + escapeHtml(pattern.description) + "</p>" +
      "</div>" +
      '<div class="library-card__footer">' +
      "<span>" + escapeHtml(difficultyLabel(pattern.difficulty)) + "</span>" +
      "<span>" + escapeHtml(t("buttons.viewPattern", "View pattern →")) + "</span>" +
      "</div></a>"
    );
  }

  function getParams() {
    var params = new URLSearchParams(window.location.search);
    return {
      q: params.get("q") || "",
      category: params.get("category") || "All"
    };
  }

  function setParams(q, category) {
    var url = new URL(window.location.href);
    if (q) url.searchParams.set("q", q);
    else url.searchParams.delete("q");
    if (category && category !== "All") url.searchParams.set("category", category);
    else url.searchParams.delete("category");
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  function refreshLabels() {
    if (!state) return;
    var patterns = window.LIMData.patterns;
    state.grid.innerHTML = patterns.map(cardHtml).join("");
    state.cards = Array.prototype.slice.call(state.grid.querySelectorAll("[data-lib-card]"));
    var filterBtns = state.filters.querySelectorAll(".lib-filter");
    for (var fi = 0; fi < filterBtns.length; fi++) {
      var f = filterBtns[fi].getAttribute("data-filter");
      filterBtns[fi].textContent = f === "All" ? t("library.all", "All") : categoryLabel(f);
    }
    var statSpans = document.querySelectorAll("[data-stat-category] > span");
    for (var si = 0; si < statSpans.length; si++) {
      var parent = statSpans[si].parentElement;
      var key = parent && parent.getAttribute("data-stat-category");
      if (key) statSpans[si].textContent = categoryLabel(key);
    }
    state.apply();
  }

  function initLibrary() {
    if (!window.LIMData) return;
    var search = document.querySelector("[data-lib-search]");
    var filters = document.querySelector("[data-lib-filters]");
    var grid = document.querySelector("[data-lib-grid]");
    var stats = document.querySelector("[data-lib-stats]");
    if (!search || !filters || !grid) return;

    function boot() {
      if (state) {
        refreshLabels();
        return;
      }
      paintLibrary(search, filters, grid, stats);
    }

    if (window.LIM && window.LIM.catalog && window.LIM.catalog.load) {
      window.LIM.catalog.load().then(boot).catch(boot);
    } else {
      boot();
    }
  }

  function paintLibrary(search, filters, grid, stats) {
    var patterns = window.LIMData.patterns;
    var empty = document.querySelector("[data-lib-empty]");
    var visibleEl = document.querySelector("[data-lib-visible]");
    var totalEl = document.querySelector("[data-lib-total]");
    var clearBtn = document.querySelector("[data-lib-clear]");
    var activeCategory = "All";
    var timer = null;

    var baseCounts = {};
    for (var i = 0; i < patterns.length; i++) {
      var cat = patterns[i].category;
      baseCounts[cat] = (baseCounts[cat] || 0) + 1;
    }

    if (stats) {
      stats.innerHTML = window.LIMData.categories
        .map(function (c) {
          return (
            '<button type="button" class="lib-stat" data-stat-category="' +
            c +
            '"><strong data-stat-count="' +
            c +
            '">' +
            (baseCounts[c] || 0) +
            "</strong><span>" +
            escapeHtml(categoryLabel(c)) +
            "</span></button>"
          );
        })
        .join("");
    }

    grid.innerHTML = patterns.map(cardHtml).join("");
    var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-lib-card]"));

    filters.innerHTML =
      '<button type="button" class="lib-filter is-active" data-filter="All" role="tab" aria-selected="true">' +
      t("library.all", "All") +
      "</button>" +
      window.LIMData.categories
        .map(function (c) {
          return (
            '<button type="button" class="lib-filter" data-filter="' +
            c +
            '" role="tab" aria-selected="false">' +
            escapeHtml(categoryLabel(c)) +
            "</button>"
          );
        })
        .join("");

    function setStatCounts(counts) {
      var nodes = document.querySelectorAll("[data-stat-count]");
      for (var s = 0; s < nodes.length; s++) {
        var key = nodes[s].getAttribute("data-stat-count");
        nodes[s].textContent = String(counts[key] || 0);
      }
    }

    function matches(card, query) {
      if (!query) return true;
      var hay = (
        card.getAttribute("data-search") ||
        [
          card.getAttribute("data-title") || "",
          card.getAttribute("data-category") || "",
          card.getAttribute("data-description") || "",
          card.getAttribute("data-difficulty") || "",
          card.getAttribute("data-icon") || "",
          card.getAttribute("data-aliases") || "",
          card.getAttribute("data-slug") || "",
          card.getAttribute("data-status") || ""
        ].join(" ")
      ).toLowerCase();
      return hay.indexOf(query) !== -1;
    }

    function apply() {
      var query = (search.value || "").trim().toLowerCase();
      var visible = 0;
      var filteredCounts = {};
      cards = state ? state.cards : cards;

      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var category = card.getAttribute("data-category") || "";
        var matchCat = activeCategory === "All" || category === activeCategory;
        var show = matchCat && matches(card, query);
        card.hidden = !show;
        card.classList.toggle("is-active-result", show && !!query);
        if (show) {
          visible += 1;
          filteredCounts[category] = (filteredCounts[category] || 0) + 1;
        }
      }

      if (visibleEl) visibleEl.textContent = String(visible);
      if (empty) empty.hidden = visible !== 0;
      if (clearBtn) clearBtn.hidden = !(query || activeCategory !== "All");

      if (query) {
        setStatCounts(filteredCounts);
        if (totalEl) {
          totalEl.textContent = visible + " " + t("library.patternsTotal", "Interface Patterns");
        }
      } else {
        setStatCounts(baseCounts);
        if (totalEl) {
          totalEl.textContent =
            patterns.length + " " + t("library.patternsTotal", "Interface Patterns");
        }
      }

      setParams(search.value.trim(), activeCategory);
    }

    function setFilter(category) {
      activeCategory = category;
      if (state) state.activeCategory = category;
      var buttons = filters.querySelectorAll(".lib-filter");
      for (var i = 0; i < buttons.length; i++) {
        var on = buttons[i].getAttribute("data-filter") === category;
        buttons[i].classList.toggle("is-active", on);
        buttons[i].setAttribute("aria-selected", on ? "true" : "false");
      }
      var statsBtns = document.querySelectorAll("[data-stat-category]");
      for (var j = 0; j < statsBtns.length; j++) {
        statsBtns[j].classList.toggle("is-active", statsBtns[j].getAttribute("data-stat-category") === category);
      }
      apply();
    }

    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".lib-filter");
      if (!btn) return;
      setFilter(btn.getAttribute("data-filter") || "All");
    });

    filters.addEventListener("keydown", function (e) {
      var tabs = Array.prototype.slice.call(filters.querySelectorAll(".lib-filter"));
      var idx = tabs.indexOf(document.activeElement);
      if (idx < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var next = e.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
        tabs[next].focus();
        setFilter(tabs[next].getAttribute("data-filter") || "All");
      }
    });

    if (stats) {
      stats.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-stat-category]");
        if (!btn) return;
        var cat = btn.getAttribute("data-stat-category");
        setFilter(activeCategory === cat ? "All" : cat);
      });
    }

    search.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(apply, DEBOUNCE_MS);
    });

    search.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && search.value) {
        search.value = "";
        apply();
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        search.value = "";
        setFilter("All");
      });
    }

    state = {
      search: search,
      filters: filters,
      grid: grid,
      cards: cards,
      apply: apply,
      setFilter: setFilter,
      activeCategory: activeCategory
    };

    var initial = getParams();
    if (initial.q) search.value = initial.q;
    var startCat = initial.category;
    if (window.LIMData.categories.indexOf(startCat) === -1 && startCat !== "All") startCat = "All";
    setFilter(startCat);
  }

  window.LIM = window.LIM || {};
  window.LIM.library = { init: initLibrary };
  window.LIMLibrary = window.LIM.library;
})();
