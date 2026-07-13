/* mobile-navigation-lab.js — experimental mobile docs navigation (lab only) */

(function (global) {
  var LIM = global.LIM || (global.LIM = {});
  var ROOT_ATTR = "data-mobile-nav-lab";
  var reducedMotion = false;
  var state = {
    mode: "desktop",
    sidebar: "on",
    activeId: null,
    attentionId: null,
    expandedId: null,
    progress: 0,
    readIds: {},
    pointer: "unknown",
    menuOpen: false
  };

  function t(key, fallback) {
    if (LIM.i18n && typeof LIM.i18n.t === "function") {
      var v = LIM.i18n.t(key);
      if (v && v !== key) return v;
    }
    return fallback || key;
  }

  function emit(name, detail) {
    document.dispatchEvent(
      new CustomEvent(name, {
        detail: Object.assign(
          {
            chapter: (LIM.pageNavigation && LIM.pageNavigation.chapter && LIM.pageNavigation.chapter.slug) || null,
            language: LIM.i18n && LIM.i18n.getLanguage ? LIM.i18n.getLanguage() : document.documentElement.lang || "en",
            viewportMode: state.mode,
            inputMethod: state.pointer
          },
          detail || {}
        )
      })
    );
  }

  function resolveHref(href) {
    if (!href) return "#";
    if (/^(https?:|mailto:|#|\/)/.test(href)) return href;
    var depth = (location.pathname.match(/\//g) || []).length - 1;
    if (location.pathname.indexOf("/pages/") !== -1 || location.pathname.indexOf("/interfaces/") !== -1) {
      return "../" + href;
    }
    return href;
  }

  function collectSections(root) {
    var nodes = Array.prototype.slice.call(root.querySelectorAll("h2[id]"));
    return nodes
      .filter(function (h) {
        var n = h;
        while (n && n !== document.body) {
          if (n.hidden) return false;
          n = n.parentElement;
        }
        return true;
      })
      .map(function (h) {
        return {
          id: h.id,
          el: h.closest(".section") || h.parentElement || h,
          heading: h,
          title: h.textContent.replace(/\s+/g, " ").trim(),
          titleKey: h.getAttribute("data-i18n") || null
        };
      });
  }

  function buildPageNavigation(root) {
    var chapterSlug = document.body.getAttribute("data-chapter") || "introduction";
    var chapter = LIM.getChapter ? LIM.getChapter(chapterSlug) : null;
    var sections = collectSections(root).map(function (s) {
      return {
        id: s.id,
        title: s.title,
        titleKey: s.titleKey,
        el: s.el,
        heading: s.heading
      };
    });

    var chapters = (LIM.chapters || []).map(function (ch) {
      return {
        slug: ch.slug,
        title: ch.navTitle || ch.title,
        titleKey: "chapters." + ch.slug + ".navTitle",
        href: resolveHref(ch.href),
        mvpPrimary: !!ch.mvpPrimary
      };
    });

    LIM.pageNavigation = {
      chapter: {
        slug: chapterSlug,
        title: chapter ? chapter.navTitle || chapter.title : chapterSlug,
        titleKey: "chapters." + chapterSlug + ".title"
      },
      sections: sections,
      chapters: chapters
    };
    return LIM.pageNavigation;
  }

  function detectMode() {
    var w = window.innerWidth;
    var coarse = window.matchMedia("(pointer: coarse)").matches;
    var noHover = window.matchMedia("(hover: none)").matches;
    var narrow = w <= 860;
    var mid = w <= 1100;
    var touchish = coarse || noHover;

    var mode = "desktop";
    if (narrow || (touchish && w <= 920)) mode = "mobile";
    else if (mid || (touchish && w <= 1180)) mode = "tablet";

    var sidebar = w > 860 ? "on" : "off";
    if (mode === "tablet" && w <= 860) sidebar = "off";

    state.mode = mode;
    state.sidebar = sidebar;
    state.pointer = coarse ? "coarse" : window.matchMedia("(pointer: fine)").matches ? "fine" : "unknown";

    document.documentElement.setAttribute("data-lim-nav-mode", mode);
    document.documentElement.setAttribute("data-lim-nav-sidebar", sidebar);
    return mode;
  }

  function contentBounds(root) {
    var end =
      root.querySelector("[data-ai-prompt], [data-chapter-nav], .chapter-nav, .ai-prompt-section") || null;
    var top = root.getBoundingClientRect().top + window.scrollY;
    var bottom = end
      ? end.getBoundingClientRect().top + window.scrollY
      : root.getBoundingClientRect().bottom + window.scrollY;
    return { top: top, bottom: Math.max(top + 1, bottom) };
  }

  function syncRailMarkers(activeId) {
    var dots = Array.prototype.slice.call(document.querySelectorAll("[data-lim-mrail-dot]"));
    if (!dots.length) return;
    var activeIdx = -1;
    for (var i = 0; i < dots.length; i++) {
      if (dots[i].getAttribute("data-section-id") === activeId) {
        activeIdx = i;
        break;
      }
    }
    if (activeIdx < 0) activeIdx = 0;

    dots.forEach(function (btn, i) {
      var past = i < activeIdx;
      var active = i === activeIdx;
      btn.classList.toggle("is-past", past);
      btn.classList.toggle("is-read", past);
      btn.classList.toggle("is-active", active);
      btn.classList.toggle("is-future", i > activeIdx);
      btn.setAttribute("aria-current", active ? "true" : "false");
      if (past || active) state.readIds[btn.getAttribute("data-section-id")] = true;
    });

    /* Progress fill ends at the active marker center — not raw scroll % */
    var track = document.querySelector(".lim-mrail__track");
    var fill = document.querySelector("[data-lim-mrail-progress]");
    var activeBtn = dots[activeIdx];
    if (!track || !fill || !activeBtn) return;
    var trackRect = track.getBoundingClientRect();
    var glyph = activeBtn.querySelector(".lim-mrail__glyph") || activeBtn;
    var glyphRect = glyph.getBoundingClientRect();
    var centerY = glyphRect.top + glyphRect.height / 2 - trackRect.top;
    var pct = trackRect.height > 0 ? (centerY / trackRect.height) * 100 : 0;
    pct = Math.max(0, Math.min(100, pct));
    fill.style.height = pct.toFixed(2) + "%";
    state.progress = pct / 100;
  }

  function updateProgress(root) {
    var b = contentBounds(root);
    var y = window.scrollY + window.innerHeight * 0.28;
    var ratio = (y - b.top) / (b.bottom - b.top);
    var scrollProgress = Math.max(0, Math.min(1, ratio));
    /* Keep scroll progress for debug/sheet; visual rail uses active marker */
    if (!document.querySelector("[data-lim-mrail-dot]")) {
      state.progress = scrollProgress;
      var fill = document.querySelector("[data-lim-mrail-progress]");
      if (fill) fill.style.height = (scrollProgress * 100).toFixed(2) + "%";
    }
    var sheetProg = document.querySelector("[data-lim-msheet-progress]");
    if (sheetProg) {
      sheetProg.textContent =
        t("mobileNav.readingProgress", "Reading progress") +
        ": " +
        Math.round((state.progress || scrollProgress) * 100) +
        "%";
    }
  }

  function setActive(id, opts) {
    opts = opts || {};
    if (!id) return;
    if (id === state.activeId && !opts.force) {
      state.attentionId = id;
      syncRailMarkers(id);
      return;
    }
    state.activeId = id;
    state.attentionId = id;
    state.readIds[id] = true;

    var sections = (LIM.pageNavigation && LIM.pageNavigation.sections) || [];
    sections.forEach(function (s) {
      if (s.el) s.el.classList.toggle("is-attention", s.id === id && !opts.fast);
    });

    syncRailMarkers(id);
    emit("lim:attention-change", { sectionId: id, fast: !!opts.fast });
    refreshDebug();
  }

  function closeLabel() {
    state.expandedId = null;
    document.querySelectorAll("[data-lim-mrail-label]").forEach(function (el) {
      el.classList.remove("is-open");
    });
    document.querySelectorAll("[data-lim-mrail-dot]").forEach(function (btn) {
      btn.classList.remove("is-expanded");
      btn.setAttribute("aria-expanded", "false");
    });
  }

  function openLabel(id) {
    closeLabel();
    state.expandedId = id;
    var btn = document.querySelector('[data-lim-mrail-dot][data-section-id="' + id + '"]');
    var label = document.querySelector('[data-lim-mrail-label][data-section-id="' + id + '"]');
    if (btn) {
      btn.classList.add("is-expanded");
      btn.setAttribute("aria-expanded", "true");
    }
    if (label) label.classList.add("is-open");
    emit("lim:navigation-marker-open", { sectionId: id });
  }

  function navigateTo(id, method) {
    var sec = ((LIM.pageNavigation && LIM.pageNavigation.sections) || []).find(function (s) {
      return s.id === id;
    });
    if (!sec || !sec.heading) return;
    var behavior = reducedMotion ? "auto" : "smooth";
    sec.heading.scrollIntoView({ behavior: behavior, block: "start" });
    setActive(id, { fast: true });
    closeLabel();
    closeSheet();
    emit("lim:navigation-marker-navigate", { sectionId: id, inputMethod: method || state.pointer });
    emit("lim:section-navigate", { sectionId: id, inputMethod: method || state.pointer });
  }

  function buildRail(nav) {
    var existing = document.querySelector("[data-lim-mrail]");
    if (existing) existing.remove();

    var rail = document.createElement("nav");
    rail.className = "lim-mrail";
    rail.setAttribute("data-lim-mrail", "");
    rail.setAttribute("aria-label", t("mobileNav.readingRail", "Reading progress"));

    var track = document.createElement("div");
    track.className = "lim-mrail__track";
    track.setAttribute("aria-hidden", "true");
    var progress = document.createElement("div");
    progress.className = "lim-mrail__progress";
    progress.setAttribute("data-lim-mrail-progress", "");
    track.appendChild(progress);
    rail.appendChild(track);

    var list = document.createElement("ul");
    list.className = "lim-mrail__list";

    nav.sections.forEach(function (s) {
      var li = document.createElement("li");
      li.className = "lim-mrail__item";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lim-mrail__dot";
      btn.setAttribute("data-lim-mrail-dot", "");
      btn.setAttribute("data-section-id", s.id);
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", s.title);
      btn.innerHTML = '<span class="lim-mrail__glyph" aria-hidden="true"></span>';

      var label = document.createElement("div");
      label.className = "lim-mrail__label";
      label.setAttribute("data-lim-mrail-label", "");
      label.setAttribute("data-section-id", s.id);
      var idx = String(nav.sections.indexOf(s) + 1).padStart(2, "0");
      if (window.LIM && window.LIM.NavCard && window.LIM.NavCard.render) {
        var card = window.LIM.NavCard.render({
          tag: "div",
          className: "lim-nav-card--panel",
          title: s.title,
          meta: idx + " · " + t("mobileNav.tapAgain", "Tap again to go"),
          icon: "fa-bookmark",
          actionLabel: t("mobileNav.go", "Go"),
          onAction: function () {
            navigateTo(s.id, "marker-label");
          }
        });
        label.appendChild(card);
      } else {
        label.innerHTML =
          '<button type="button" class="lim-mrail__label-btn" data-lim-mrail-go>' +
          '<span data-lim-mrail-title></span>' +
          '<span class="lim-mrail__meta" data-lim-mrail-pct></span>' +
          "</button>";
        label.querySelector("[data-lim-mrail-title]").textContent = s.title;
      }

      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (state.expandedId === s.id) {
          navigateTo(s.id, "marker-tap2");
        } else {
          openLabel(s.id);
          var meta = label.querySelector(".lim-nav-card__meta, [data-lim-mrail-pct]");
          if (meta) {
            meta.textContent =
              Math.round(state.progress * 100) +
              "% · " +
              t("mobileNav.tapAgain", "Tap again to go");
          }
        }
      });

      var goBtn = label.querySelector("[data-lim-mrail-go]");
      if (goBtn) {
        goBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          navigateTo(s.id, "marker-label");
        });
      }

      li.appendChild(btn);
      li.appendChild(label);
      list.appendChild(li);
    });

    rail.appendChild(list);
    document.body.appendChild(rail);
  }

  function buildMenuButton() {
    /* Use the real LIM M/X button (bottom-right) — no second menu control */
    var existing = document.querySelector("[data-lim-mmenu]");
    if (existing) existing.remove();
    document.documentElement.setAttribute("data-lim-menu-side", "right");
    document.documentElement.style.setProperty("--lim-mobile-menu-side", "right");
  }

  function chapterTitle(ch) {
    if (ch.titleKey && LIM.i18n) {
      var v = t(ch.titleKey, ch.title);
      if (v) return v;
    }
    return ch.title;
  }

  function buildSheet() {
    /* Site chapters use LIM Navigation Drawer — remove legacy sheet. */
    var old = document.querySelector("[data-lim-msheet]");
    if (old) old.remove();
    var oldBd = document.querySelector("[data-lim-msheet-backdrop]");
    if (oldBd) oldBd.remove();
  }

  function openSheet() {
    if (window.LIM && window.LIM.navigation && window.LIM.navigation.open) {
      window.LIM.navigation.open();
    } else if (window.LIM && window.LIM.menu) {
      window.LIM.menu.open();
    }
  }

  function closeSheet() {
    if (window.LIM && window.LIM.navigation && window.LIM.navigation.close) {
      window.LIM.navigation.close();
    } else if (window.LIM && window.LIM.menu) {
      window.LIM.menu.close();
    }
  }

  function observeSections(nav) {
    var pending = null;
    var lastChange = 0;
    var observer = new IntersectionObserver(
      function (entries) {
        var best = null;
        var bestScore = -1;
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var rect = entry.boundingClientRect;
          var mid = window.innerHeight * 0.38;
          var score = 1 - Math.min(1, Math.abs(rect.top - mid) / window.innerHeight);
          if (score > bestScore) {
            bestScore = score;
            best = entry.target;
          }
        });
        if (!best) return;
        var id = best.id || (best.querySelector && best.querySelector("h2[id]") && best.querySelector("h2[id]").id);
        if (!id) {
          nav.sections.forEach(function (s) {
            if (s.el === best || s.heading === best) id = s.id;
          });
        }
        if (!id) return;
        var now = Date.now();
        var fast = now - lastChange < 120;
        if (pending) clearTimeout(pending);
        pending = setTimeout(
          function () {
            setActive(id, { fast: fast });
            lastChange = Date.now();
          },
          fast ? 0 : 90
        );
      },
      {
        root: null,
        rootMargin: "-28% 0px -42% 0px",
        threshold: [0, 0.15, 0.35, 0.6]
      }
    );

    nav.sections.forEach(function (s) {
      observer.observe(s.heading);
      if (s.el && s.el !== s.heading) observer.observe(s.el);
    });
  }

  function refreshLabels() {
    var root =
      document.querySelector("[data-reading-root]") || document.querySelector(".docs-main");
    if (!root) return;
    var nav = buildPageNavigation(root);
    buildRail(nav);
    buildMenuButton();
    buildSheet(nav);
    observeSections(nav);
    if (state.activeId) setActive(state.activeId, { fast: true });
    updateProgress(root);
  }

  function buildDebug() {
    var params = new URLSearchParams(location.search);
    if (params.get("debug-nav") !== "1") return;
    document.documentElement.setAttribute("data-lim-nav-debug", "1");
    var panel = document.createElement("aside");
    panel.className = "lim-nav-debug";
    panel.setAttribute("data-lim-nav-debug-panel", "");
    panel.setAttribute("aria-live", "polite");
    document.body.appendChild(panel);
    refreshDebug();
  }

  function refreshDebug() {
    var panel = document.querySelector("[data-lim-nav-debug-panel]");
    if (!panel) return;
    panel.innerHTML =
      "<strong>LIM nav debug</strong><br>" +
      "mode: " +
      state.mode +
      "<br>sidebar: " +
      state.sidebar +
      "<br>active: " +
      (state.activeId || "—") +
      "<br>attention: " +
      (state.attentionId || "—") +
      "<br>progress: " +
      Math.round(state.progress * 100) +
      "%<br>pointer: " +
      state.pointer +
      "<br>viewport: " +
      window.innerWidth +
      "×" +
      window.innerHeight +
      "<br>menu side: " +
      getComputedStyle(document.documentElement).getPropertyValue("--lim-mobile-menu-side").trim() +
      "<br>reduced motion: " +
      reducedMotion;
  }

  function onScroll() {
    var root = document.querySelector("[data-reading-root]") || document.querySelector(".docs-main");
    if (root) updateProgress(root);
    if (state.activeId) syncRailMarkers(state.activeId);
    if (state.expandedId) closeLabel();
    refreshDebug();
  }

  function init() {
    if (!document.body.hasAttribute(ROOT_ATTR) && !document.documentElement.hasAttribute(ROOT_ATTR)) {
      return;
    }
    document.documentElement.setAttribute(ROOT_ATTR, "");
    document.body.setAttribute(ROOT_ATTR, "");

    reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.style.setProperty("--lim-mobile-menu-side", "right");
    document.documentElement.setAttribute("data-lim-menu-side", "right");

    var root =
      document.querySelector("[data-reading-root]") ||
      document.querySelector("[data-toc-root]") ||
      document.querySelector(".docs-main");
    if (!root) return;

    var nav = buildPageNavigation(root);
    if (!nav.sections.length) return;

    detectMode();
    buildRail(nav);
    buildMenuButton();
    buildSheet(nav);
    observeSections(nav);
    updateProgress(root);
    buildDebug();

    if (nav.sections[0]) setActive(nav.sections[0].id, { fast: true });

    var scrollQueued = false;
    window.addEventListener(
      "scroll",
      function () {
        if (scrollQueued) return;
        scrollQueued = true;
        requestAnimationFrame(function () {
          scrollQueued = false;
          onScroll();
        });
      },
      { passive: true }
    );

    window.addEventListener("resize", function () {
      detectMode();
      refreshDebug();
    });

    document.addEventListener("click", function (e) {
      if (!state.expandedId) return;
      if (e.target.closest("[data-lim-mrail]")) return;
      closeLabel();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (state.menuOpen) closeSheet();
        else closeLabel();
      }
    });

    window.addEventListener("lim:languagechange", refreshLabels);

    LIM.mobileNavLab = {
      getState: function () {
        return Object.assign({}, state);
      },
      openSheet: openSheet,
      closeSheet: closeSheet,
      navigateTo: navigateTo
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
