/* navigation.js — LIM Navigation System: TOC + Floating Drawer + Nav Card */

(function () {
  var MENU_ID = "lim-menu";
  var BACKDROP_ID = "lim-nav-backdrop";
  var OVERLAY_ID = "lim-nav-overlay";
  var TOGGLE_ID = "lim-nav-toggle";
  var GITHUB_URL = "https://github.com/compilator/";
  var PANEL_MS = 350;
  var busy = false;
  var openTimer = null;
  var previouslyFocused = null;
  var focusableSelector =
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function t(key, fallback) {
    if (window.LIM && window.LIM.i18n && typeof window.LIM.i18n.t === "function") {
      var v = window.LIM.i18n.t(key);
      if (v && v !== key) return v;
    }
    return fallback;
  }

  function assetUrl(rel) {
    var home = homeHref();
    if (home === "/" || home === "/index.html") return "/" + rel.replace(/^\//, "");
    if (/index\.html$/i.test(home)) return home.replace(/index\.html$/i, "") + rel;
    if (home.indexOf("../") === 0) return "../" + rel;
    return rel;
  }

  function ensureStyles() {
    if (!document.querySelector('link[data-lim-nav-css]')) {
      var css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = assetUrl("assets/css/lim-navigation.css");
      css.setAttribute("data-lim-nav-css", "");
      document.head.appendChild(css);
    }
    if (!document.querySelector('link[data-lim-fa]')) {
      var fa = document.createElement("link");
      fa.rel = "stylesheet";
      fa.href = assetUrl("assets/vendor/fontawesome/css/all.min.css");
      fa.setAttribute("data-lim-fa", "");
      document.head.appendChild(fa);
    }
  }

  function setActiveNav() {
    var path = window.location.pathname.replace(/\\/g, "/");
    var file = path.split("/").pop() || "index.html";
    if (file === "" || file === "/") file = "index.html";

    var links = document.querySelectorAll(
      "[data-docs-nav] a, [data-lim-menu] [data-lim-nav-link], .lim-nav-card[data-lim-nav-link]"
    );
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      var target = href.split("#")[0].split("/").pop() || "";
      if (target === "") target = "index.html";
      var active =
        target === file ||
        (file === "index.html" && (target === "index.html" || href === "/" || href.endsWith("/")));
      links[i].classList.toggle("is-active", active);
      if (active) links[i].setAttribute("aria-current", "page");
      else links[i].removeAttribute("aria-current");
    }
  }

  function isVisibleHeading(h) {
    var node = h;
    while (node && node !== document.body) {
      if (node.hidden) return false;
      if (node.getAttribute && node.getAttribute("aria-hidden") === "true") return false;
      node = node.parentElement;
    }
    return true;
  }

  function buildToc() {
    var root = document.querySelector("[data-toc-root]") || document.querySelector(".docs-main");
    var list = document.querySelector("[data-toc-list]");
    if (!root || !list) return;

    var headings = Array.prototype.slice
      .call(root.querySelectorAll("h2[id], h3[id]"))
      .filter(isVisibleHeading);
    list.innerHTML = "";
    list.classList.add("lim-nav-toc");

    if (!headings.length) {
      var empty = document.createElement("li");
      empty.innerHTML =
        '<span class="u-text-sm u-text-secondary">' + t("navigation.onThisPage", "On this page") + "</span>";
      list.appendChild(empty);
      return;
    }

    var h2Index = 0;
    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      var li = document.createElement("li");
      var title = h.textContent.replace(/\s+/g, " ").trim();
      var isH3 = h.tagName === "H3";
      if (!isH3) h2Index += 1;
      var meta = !isH3
        ? String(h2Index).padStart(2, "0")
        : "";
      var card = renderNavCard({
        href: "#" + h.id,
        title: title,
        meta: meta || undefined,
        icon: isH3 ? "fa-minus" : "fa-bookmark",
        className: "lim-nav-card--toc" + (isH3 ? " lim-nav-card--toc-h3 toc-h3" : "")
      });
      li.appendChild(card);
      list.appendChild(li);
    }

    observeToc(headings, list);
  }

  function observeToc(headings, list) {
    if (!("IntersectionObserver" in window)) return;
    var links = list.querySelectorAll("a.lim-nav-card, a");
    var map = {};
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (href.charAt(0) === "#") map[href.slice(1)] = links[i];
    }

    var current = "";
    var io = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) current = entries[i].target.id;
        }
        for (var id in map) {
          var active = id === current;
          map[id].classList.toggle("is-active", active);
          if (active) map[id].setAttribute("aria-current", "true");
          else map[id].removeAttribute("aria-current");
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    for (var j = 0; j < headings.length; j++) io.observe(headings[j]);
  }

  function slugFromHref(href) {
    var file = (href || "").split("#")[0].split("/").pop() || "";
    if (!file || file === "index.html" || file === "") return "introduction";
    if (file === "documentation.html") return "guidelines";
    if (file === "interface-library.html") return "library";
    if (file === "motion-language.html") return "motion";
    if (file === "visual-language.html") return "foundations";
    return file.replace(/\.html$/i, "");
  }

  function enhanceHeaderNav() {
    var links = document.querySelectorAll(".header-links a");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.querySelector(".lim-nav-card__icon, .header-links__icon")) continue;
      var slug = slugFromHref(a.getAttribute("href") || "");
      var icon = iconForSlug(slug);
      a.classList.add("lim-header-nav-link");
      a.setAttribute("data-nav-slug", slug);
      var iconEl = document.createElement("span");
      iconEl.className = "header-links__icon lim-nav-card__icon";
      iconEl.setAttribute("aria-hidden", "true");
      iconEl.innerHTML = '<i class="fa-solid ' + icon + '"></i>';
      a.insertBefore(iconEl, a.firstChild);
    }
  }

  function homeHref() {
    var brand = document.querySelector(".brand.lim-logo, a.brand");
    return brand ? brand.getAttribute("href") || "index.html" : "index.html";
  }

  function resolveHref(chapterHref) {
    var home = homeHref();
    var href = chapterHref || "index.html";

    if (home === "/" || home === "/index.html") {
      if (href === "index.html") return "/";
      return "/" + href.replace(/^\//, "");
    }

    if (href === "index.html") return home;

    if (/index\.html$/i.test(home)) {
      return home.replace(/index\.html$/i, "") + href;
    }
    if (home.endsWith("/")) return home + href;
    return href;
  }

  function menuIconSvg() {
    var mPath =
      "M1355.32 246.02 C1355.72 245.993 1356.13 245.993 1356.53 246.02 H1367 C1371.97 246.02 1376 250.05 1376 255.02 V435 C1376 439.97 1371.97 444 1367 444 H1358 V265.772 L1223.52 410.168 C1220.16 413.773 1214.52 413.973 1210.91 410.616 L1210.23 409.979 C1210.11 409.881 1210 409.779 1209.88 409.674 L1206.23 406.257 L1204.32 404.483 L1204.33 404.478 L1067 276.063 V435.02 C1067 439.991 1062.97 444.02 1058 444.02 H1049 V246.02 H1058 C1061.1 246.02 1063.83 247.588 1065.45 249.972 L1216.65 391.361 L1349.39 248.839 C1349.62 248.595 1349.86 248.367 1350.1 248.154 L1352 246.02 H1355.32Z";

    return (
      '<svg class="lim-menu-btn__svg" viewBox="1040 240 345 215" aria-hidden="true" focusable="false">' +
      '<path class="lim-menu-icon__mark" fill="currentColor" d="' +
      mPath +
      '"/>' +
      '<g class="lim-menu-icon__x" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round">' +
      '<path d="M1095 270 L1310 425"/>' +
      '<path d="M1310 270 L1095 425"/>' +
      "</g>" +
      "</svg>"
    );
  }

  function githubIcon() {
    return (
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">' +
      '<path d="M9 5.5h10.5A2.5 2.5 0 0 1 22 8v11.5A2.5 2.5 0 0 1 19.5 22H9A2.5 2.5 0 0 1 6.5 19.5V8A2.5 2.5 0 0 1 9 5.5Z" stroke="currentColor" stroke-width="1.6"/>' +
      '<path d="M15.5 5.5V4A2.5 2.5 0 0 0 13 1.5H4A2.5 2.5 0 0 0 1.5 4v11A2.5 2.5 0 0 0 4 17.5h1.5" stroke="currentColor" stroke-width="1.6"/>' +
      "</svg>"
    );
  }

  function navKeyForSlug(slug) {
    var map = {
      introduction: "overview",
      guidelines: "guidelines",
      library: "library",
      philosophy: "philosophy",
      "human-adaptive": "humanAdaptive",
      foundations: "foundations",
      typography: "typography",
      motion: "motion",
      components: "components",
      patterns: "patterns",
      "case-studies": "caseStudies",
      playground: "playground",
      prompts: "prompts",
      about: "about",
      research: "research"
    };
    return map[slug] || slug;
  }

  function iconForSlug(slug) {
    var icons = (window.LIM && window.LIM.navIcons) || {};
    return icons[slug] || "fa-circle";
  }

  function labelForChapter(ch) {
    if (!ch) return "";
    return t("navigation." + navKeyForSlug(ch.slug), ch.navTitle || ch.title);
  }

  function getNavGroups() {
    var groups = (window.LIM && window.LIM.navGroups) || [];
    return groups.map(function (g) {
      var items = (g.slugs || [])
        .map(function (slug) {
          var ch = window.LIM && window.LIM.getChapter ? window.LIM.getChapter(slug) : null;
          if (!ch) return null;
          return {
            slug: slug,
            href: resolveHref(ch.href),
            label: labelForChapter(ch),
            description: t("chapters." + slug + ".description", ch.description || ""),
            icon: iconForSlug(slug),
            status: ch.status || "ready"
          };
        })
        .filter(Boolean);
      return {
        id: g.id,
        title: t(g.titleKey, g.title || g.id),
        items: items
      };
    });
  }

  /**
   * LIM Navigation Card — shared across Drawer, Reading Rail, Context.
   * opts: { href, title, meta, icon, active, tag, actionLabel, onAction, className, asButton }
   */
  function renderNavCard(opts) {
    opts = opts || {};
    var tag = opts.tag || (opts.href ? "a" : "div");
    var active = !!opts.active;
    var cls =
      "lim-nav-card" +
      (opts.className ? " " + opts.className : "") +
      (active ? " is-active" : "");
    var icon = opts.icon || "fa-circle";
    var html =
      '<span class="lim-nav-card__icon" aria-hidden="true"><i class="fa-solid ' +
      icon +
      '"></i></span>' +
      '<span class="lim-nav-card__body">' +
      '<span class="lim-nav-card__title"></span>' +
      (opts.meta ? '<span class="lim-nav-card__meta"></span>' : "") +
      "</span>";

    if (opts.actionLabel) {
      html += '<button type="button" class="lim-nav-card__action" data-lim-nav-card-action></button>';
    }

    var el = document.createElement(tag);
    el.className = cls;
    if (opts.href && tag === "a") {
      el.href = opts.href;
      el.setAttribute("data-lim-nav-link", "");
      if (opts.slug) el.setAttribute("data-nav-slug", opts.slug);
    }
    if (tag === "button") el.type = "button";
    if (active) el.setAttribute("aria-current", opts.href ? "page" : "true");
    el.innerHTML = html;
    el.querySelector(".lim-nav-card__title").textContent = opts.title || "";
    var meta = el.querySelector(".lim-nav-card__meta");
    if (meta) meta.textContent = opts.meta || "";
    var action = el.querySelector("[data-lim-nav-card-action]");
    if (action) {
      action.textContent = opts.actionLabel;
      if (typeof opts.onAction === "function") {
        action.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          opts.onAction(e);
        });
      }
    }
    return el;
  }

  function buildGroupedNavHtml() {
    var groups = getNavGroups();
    return groups
      .map(function (g) {
        var items = g.items
          .map(function (item) {
            return (
              "<li>" +
              '<a class="lim-nav-card" href="' +
              item.href +
              '" data-lim-nav-link data-nav-slug="' +
              item.slug +
              '">' +
              '<span class="lim-nav-card__icon" aria-hidden="true"><i class="fa-solid ' +
              item.icon +
              '"></i></span>' +
              '<span class="lim-nav-card__body">' +
              '<span class="lim-nav-card__title">' +
              item.label.replace(/</g, "&lt;") +
              "</span>" +
              "</span>" +
              "</a>" +
              "</li>"
            );
          })
          .join("");
        return (
          '<div class="lim-menu__group" data-nav-group="' +
          g.id +
          '">' +
          '<p class="lim-menu__group-title">' +
          g.title.replace(/</g, "&lt;") +
          "</p>" +
          '<ul class="lim-menu__list">' +
          items +
          "</ul></div>"
        );
      })
      .join("");
  }

  function ensureOverlayRoot() {
    var root = document.getElementById(OVERLAY_ID);
    if (root) return root;
    root = document.createElement("div");
    root.id = OVERLAY_ID;
    root.className = "lim-nav-overlay";
    root.setAttribute("data-lim-nav-overlay", "");
    document.body.appendChild(root);
    return root;
  }

  function stripHeaderMenuButtons() {
    var actions = document.querySelectorAll(".site-header__actions, .home-header .site-header__actions");
    for (var i = 0; i < actions.length; i++) {
      var legacy = actions[i].querySelectorAll(
        ".lim-menu-btn, .nav-toggle, a.icon-btn[href*='github.com']"
      );
      for (var j = 0; j < legacy.length; j++) legacy[j].remove();
    }
  }

  function ensureMenuButton() {
    stripHeaderMenuButtons();
    var overlay = ensureOverlayRoot();
    var btn = document.getElementById(TOGGLE_ID);
    if (!btn) {
      btn = overlay.querySelector("[data-nav-toggle].lim-menu-btn");
    }
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = TOGGLE_ID;
      btn.className = "lim-menu-btn lim-menu-btn--fab";
      btn.setAttribute("data-nav-toggle", "");
      overlay.appendChild(btn);
    }

    /* Migrate button out of header if it somehow still lives there */
    if (btn.parentElement !== overlay) {
      overlay.appendChild(btn);
    }

    btn.classList.add("lim-menu-btn", "lim-menu-btn--fab");
    btn.id = TOGGLE_ID;
    btn.setAttribute("aria-controls", MENU_ID);
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("data-i18n-aria", "navigation.openNav");
    btn.setAttribute("aria-label", t("navigation.openNav", "Open menu"));
    btn.innerHTML = menuIconSvg();
    return btn;
  }

  function ensureBackdrop() {
    var overlay = ensureOverlayRoot();
    var existing = document.getElementById(BACKDROP_ID);
    if (existing) {
      if (existing.parentElement !== overlay) overlay.insertBefore(existing, overlay.firstChild);
      return existing;
    }
    var el = document.createElement("div");
    el.id = BACKDROP_ID;
    el.className = "lim-nav-backdrop";
    el.setAttribute("data-lim-nav-backdrop", "");
    el.hidden = true;
    overlay.insertBefore(el, overlay.firstChild);
    return el;
  }

  function ensureMenu() {
    var overlay = ensureOverlayRoot();
    var existing = document.getElementById(MENU_ID);
    if (existing) {
      if (existing.parentElement !== overlay) {
        var btn = overlay.querySelector("[data-nav-toggle]");
        if (btn) overlay.insertBefore(existing, btn);
        else overlay.appendChild(existing);
      }
      refreshMenuContent(existing);
      if (!existing.querySelector("[data-lim-nav-live]")) {
        var liveEl = document.createElement("div");
        liveEl.className = "lim-nav-live";
        liveEl.setAttribute("data-lim-nav-live", "");
        liveEl.setAttribute("aria-live", "polite");
        liveEl.setAttribute("aria-atomic", "true");
        existing.appendChild(liveEl);
      }
      if (!existing.getAttribute("data-lim-nav-state")) {
        existing.setAttribute("data-lim-nav-state", "closed");
      }
      var head = existing.querySelector(".lim-menu__head");
      if (head && !head.querySelector(".lim-menu__brand")) {
        var brand = document.createElement("p");
        brand.className = "lim-menu__brand";
        brand.textContent = "LIM";
        head.insertBefore(brand, head.firstChild);
      }
      return existing;
    }

    var root = document.createElement("div");
    root.id = MENU_ID;
    root.className = "lim-menu";
    root.setAttribute("data-lim-menu", "");
    root.setAttribute("data-lim-nav-state", "closed");
    root.setAttribute("hidden", "");
    root.setAttribute("aria-hidden", "true");

    var versionLabel =
      window.LIM && window.LIM.version
        ? String(window.LIM.version).split(".").slice(0, 2).join(".")
        : "1.0";
    var version =
      (window.LIM && window.LIM.name ? window.LIM.name : "Layered Interface Method") +
      " v" +
      versionLabel;

    root.innerHTML =
      '<div class="lim-menu__panel" data-lim-menu-panel role="dialog" aria-modal="true" aria-labelledby="lim-menu-title">' +
      '<div class="lim-menu__inner">' +
      '<div class="lim-menu__head">' +
      '<p class="lim-menu__brand">LIM</p>' +
      '<p class="lim-menu__head-title" id="lim-menu-title">' +
      t("navSystem.menuTitle", "Navigate") +
      "</p>" +
      "</div>" +
      '<nav class="lim-menu__nav" aria-label="' +
      t("navigation.primary", "Primary") +
      '" data-lim-menu-nav>' +
      buildGroupedNavHtml() +
      "</nav>" +
      '<div class="lim-menu__footer">' +
      '<p class="lim-menu__meta" data-lim-version>' +
      version +
      "</p>" +
      '<a class="lim-menu__github" href="' +
      GITHUB_URL +
      '" target="_blank" rel="noopener noreferrer" data-i18n-aria="navigation.github" aria-label="GitHub">' +
      githubIcon() +
      "<span>GitHub</span></a>" +
      "</div></div></div>" +
      '<div class="lim-nav-live" data-lim-nav-live aria-live="polite" aria-atomic="true"></div>';

    var toggle = overlay.querySelector("[data-nav-toggle]");
    if (toggle) overlay.insertBefore(root, toggle);
    else overlay.appendChild(root);
    return root;
  }

  function refreshMenuContent(menu) {
    var nav = menu.querySelector("[data-lim-menu-nav]");
    if (nav) nav.innerHTML = buildGroupedNavHtml();
    var title = menu.querySelector("#lim-menu-title");
    if (title) title.textContent = t("navSystem.menuTitle", "Navigate");
    setActiveNav();
  }

  function getFocusable(container) {
    return Array.prototype.slice.call(container.querySelectorAll(focusableSelector)).filter(function (el) {
      return !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true";
    });
  }

  function setBackgroundInert(active) {
    var overlay = document.getElementById(OVERLAY_ID);
    var header = document.querySelector("[data-site-header]");
    var kids = document.body.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (overlay && el === overlay) continue;
      if (el.id === MENU_ID || el.id === BACKDROP_ID || el.id === OVERLAY_ID) continue;
      if (header && el === header) continue;
      if (el.matches("[data-home-hero]")) {
        el.removeAttribute("aria-hidden");
        if ("inert" in el) el.inert = false;
        continue;
      }
      if (active) {
        el.setAttribute("aria-hidden", "true");
      } else {
        if (el.hasAttribute("data-progress") || el.classList.contains("progress")) {
          el.setAttribute("aria-hidden", "true");
        } else {
          el.removeAttribute("aria-hidden");
        }
        if ("inert" in el) el.inert = false;
      }
    }
    if (header) {
      header.removeAttribute("aria-hidden");
      if ("inert" in header) header.inert = false;
    }
  }

  var scrollLockY = 0;

  function lockPageScroll() {
    scrollLockY = window.scrollY || window.pageYOffset || 0;
    document.documentElement.classList.add("lim-menu-scroll-lock");
    document.body.style.position = "fixed";
    document.body.style.top = "-" + scrollLockY + "px";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
  }

  function unlockPageScroll() {
    document.documentElement.classList.remove("lim-menu-scroll-lock");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollLockY);
  }

  function readHiddenEdgePx(panel) {
    var raw = getComputedStyle(panel).getPropertyValue("--lim-nav-hidden-edge").trim();
    var n = parseFloat(raw);
    return isNaN(n) ? 16 : n;
  }

  function bindSwipeClose(menu, panel, backdrop, api) {
    if (!panel || !window.PointerEvent) return;

    var startX = 0;
    var startY = 0;
    var currentX = 0;
    var dragging = false;
    var axisLocked = null;
    var pointerId = null;
    var lastT = 0;
    var lastX = 0;
    var velocity = 0;
    var openEdge = 16;
    var raf = 0;
    var pendingX = 0;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function applyTransform(x) {
      currentX = Math.max(0, x);
      var w = panel.offsetWidth || window.innerWidth;
      var p = Math.min(1, currentX / Math.max(1, w - openEdge));
      panel.style.transform =
        "translate3d(" + (openEdge + currentX) + "px, 0, 0)";
      if (backdrop) backdrop.style.opacity = String(Math.max(0, 1 - p));
    }

    function flush() {
      raf = 0;
      applyTransform(pendingX);
    }

    function queueTransform(x) {
      pendingX = x;
      if (!raf) raf = requestAnimationFrame(flush);
    }

    function clearInline() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      panel.style.transform = "";
      panel.style.transition = "";
      if (backdrop) {
        backdrop.style.opacity = "";
        backdrop.style.transition = "";
      }
    }

    function onPointerDown(e) {
      if (api.getState() !== "open") return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      openEdge = readHiddenEdgePx(panel);
      startX = e.clientX;
      startY = e.clientY;
      lastX = startX;
      lastT = performance.now();
      currentX = 0;
      velocity = 0;
      dragging = true;
      axisLocked = null;
      pointerId = e.pointerId;
      try {
        panel.setPointerCapture(pointerId);
      } catch (err) {}
    }

    function onPointerMove(e) {
      if (!dragging || e.pointerId !== pointerId) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;

      if (axisLocked === null && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
        axisLocked = Math.abs(dx) > Math.abs(dy) * 1.15 ? "x" : "y";
        if (axisLocked === "x") {
          api.setState("dragging");
          panel.style.transition = "none";
          if (backdrop) backdrop.style.transition = "none";
        }
      }

      if (axisLocked !== "x") return;

      if (dx < 0) dx = 0;
      var now = performance.now();
      var dt = Math.max(1, now - lastT);
      velocity = ((e.clientX - lastX) / dt) * 1000;
      lastX = e.clientX;
      lastT = now;
      queueTransform(dx);
      if (e.cancelable) e.preventDefault();
    }

    function finish(shouldClose) {
      dragging = false;
      pointerId = null;
      axisLocked = null;

      if (reduced) {
        clearInline();
        if (shouldClose) api.close({ force: true });
        else api.setState("open");
        return;
      }

      var w = panel.offsetWidth || window.innerWidth;
      if (shouldClose) {
        panel.style.transition =
          "transform " + PANEL_MS + "ms var(--ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1))";
        if (backdrop) {
          backdrop.style.transition =
            "opacity " + PANEL_MS + "ms var(--ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1))";
          backdrop.style.opacity = "0";
        }
        panel.style.transform = "translate3d(100%, 0, 0)";
        api.setState("closing");
        window.setTimeout(function () {
          clearInline();
          api.close({ force: true, immediate: true });
        }, PANEL_MS);
      } else {
        panel.style.transition =
          "transform 320ms var(--ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1))";
        if (backdrop) {
          backdrop.style.transition =
            "opacity 320ms var(--ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1))";
          backdrop.style.opacity = "1";
        }
        panel.style.transform = "translate3d(" + openEdge + "px, 0, 0)";
        window.setTimeout(function () {
          clearInline();
          api.setState("open");
        }, 320);
      }
    }

    function onPointerUp(e) {
      if (!dragging || e.pointerId !== pointerId) return;
      if (axisLocked !== "x") {
        dragging = false;
        pointerId = null;
        axisLocked = null;
        return;
      }
      var shouldClose = currentX > 72 || velocity > 650;
      finish(shouldClose);
    }

    function onPointerCancel(e) {
      if (!dragging || e.pointerId !== pointerId) return;
      finish(false);
    }

    panel.addEventListener("pointerdown", onPointerDown);
    panel.addEventListener("pointermove", onPointerMove, { passive: false });
    panel.addEventListener("pointerup", onPointerUp);
    panel.addEventListener("pointercancel", onPointerCancel);
  }

  var menuBound = false;

  function bindMenu() {
    if (menuBound) return;
    menuBound = true;
    ensureStyles();
    ensureOverlayRoot();
    var backdrop = ensureBackdrop();
    var menu = ensureMenu();
    var toggle = ensureMenuButton();
    if (!toggle || !menu) return;

    var panel = menu.querySelector("[data-lim-menu-panel]");
    var header = document.querySelector("[data-site-header]");
    var live = menu.querySelector("[data-lim-nav-live]");
    var navState = "closed";
    var transitionTimer = null;

    function setState(next) {
      navState = next;
      menu.setAttribute("data-lim-nav-state", next);
      menu.classList.toggle(
        "is-open",
        next === "open" || next === "opening" || next === "dragging" || next === "closing"
      );
      backdrop.classList.toggle(
        "is-open",
        next === "open" || next === "opening" || next === "dragging"
      );
    }

    function getState() {
      return navState;
    }

    function isInteractive() {
      return navState === "open";
    }

    setState("closed");
    document.body.classList.remove("lim-menu-open");
    setBackgroundInert(false);

    var legacyBackdrop = document.querySelector("[data-nav-backdrop]");
    if (legacyBackdrop) {
      legacyBackdrop.classList.remove("is-open");
      legacyBackdrop.setAttribute("hidden", "");
      legacyBackdrop.style.display = "none";
    }

    function onKeydown(e) {
      if (navState !== "open" && navState !== "dragging") return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      var panelFocusables = getFocusable(panel);
      var chain = panelFocusables.concat([toggle]);
      if (!chain.length) return;
      var first = chain[0];
      var last = chain[chain.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    function announce(msg) {
      if (!live) return;
      live.textContent = "";
      window.setTimeout(function () {
        live.textContent = msg;
      }, 20);
    }

    function open() {
      if (navState !== "closed") return;
      previouslyFocused = document.activeElement;
      menu.hidden = false;
      menu.removeAttribute("hidden");
      backdrop.hidden = false;
      backdrop.removeAttribute("hidden");
      void menu.offsetWidth;

      setState("opening");
      menu.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", t("navigation.closeNav", "Close menu"));
      document.body.classList.add("lim-menu-open");
      if (header) header.classList.add("lim-menu-active");
      lockPageScroll();
      setBackgroundInert(true);
      document.addEventListener("keydown", onKeydown, true);
      announce(t("navigation.menuOpened", "Navigation menu opened"));
      document.dispatchEvent(new CustomEvent("lim:nav-drawer-open"));

      if (transitionTimer) window.clearTimeout(transitionTimer);
      transitionTimer = window.setTimeout(function () {
        if (navState === "opening") setState("open");
      }, PANEL_MS);
    }

    function close(opts) {
      opts = opts || {};
      if (
        !opts.force &&
        navState !== "open" &&
        navState !== "dragging" &&
        navState !== "opening"
      ) {
        return;
      }

      setState("closing");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", t("navigation.openNav", "Open menu"));
      if (header) header.classList.remove("lim-menu-active");
      document.removeEventListener("keydown", onKeydown, true);
      document.dispatchEvent(new CustomEvent("lim:nav-drawer-close"));
      announce(t("navigation.menuClosed", "Navigation menu closed"));

      var delay = opts.immediate ? 0 : PANEL_MS;
      if (openTimer) window.clearTimeout(openTimer);
      if (transitionTimer) window.clearTimeout(transitionTimer);
      openTimer = window.setTimeout(function () {
        setState("closed");
        menu.setAttribute("aria-hidden", "true");
        menu.hidden = true;
        menu.setAttribute("hidden", "");
        backdrop.hidden = true;
        document.body.classList.remove("lim-menu-open");
        setBackgroundInert(false);
        unlockPageScroll();
        try {
          toggle.focus();
        } catch (err) {}
      }, delay);
    }

    var api = {
      open: open,
      close: close,
      setState: setState,
      getState: getState,
      isOpen: function () {
        return navState === "open" || navState === "opening" || navState === "dragging";
      }
    };

    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      if (navState === "opening" || navState === "closing" || navState === "dragging") return;
      if (navState === "open") close();
      else if (navState === "closed") open();
    });

    backdrop.addEventListener("click", function () {
      if (navState === "open") close();
    });

    menu.addEventListener("click", function (e) {
      var link = e.target.closest("a[data-lim-nav-link]");
      if (link && (navState === "open" || navState === "dragging")) close();
    });

    bindSwipeClose(menu, panel, backdrop, api);

    window.addEventListener("lim:languagechange", function () {
      toggle.setAttribute(
        "aria-label",
        api.isOpen()
          ? t("navigation.closeNav", "Close menu")
          : t("navigation.openNav", "Open menu")
      );
      refreshMenuContent(menu);
    });

    window.LIM = window.LIM || {};
    window.LIM.menu = {
      open: open,
      close: close,
      isOpen: api.isOpen,
      getState: getState
    };
  }

  window.LIM = window.LIM || {};
  window.LIM.NavCard = { render: renderNavCard };
  window.LIM.navigation = {
    init: function () {
      ensureStyles();
      setActiveNav();
      enhanceHeaderNav();
      bindMenu();
      buildToc();
      setActiveNav();
    },
    buildToc: buildToc,
    getGroups: getNavGroups,
    renderCard: renderNavCard,
    open: function (opts) {
      if (window.LIM.menu) window.LIM.menu.open(opts);
    },
    close: function () {
      if (window.LIM.menu) window.LIM.menu.close();
    },
    groups: function () {
      return (window.LIM && window.LIM.navGroups) || [];
    },
    icons: function () {
      return (window.LIM && window.LIM.navIcons) || {};
    }
  };
  /* Canonical alias — single data surface for all menus */
  window.LIM.navigation.data = window.LIM.navGroups;
  window.LIMNavigation = window.LIM.navigation;
})();
