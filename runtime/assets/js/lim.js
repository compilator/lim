/* lim.js — Layered Interface Method core namespace */

(function (global) {
  var LIM = global.LIM || {};

  LIM.version = "1.0.0";
  LIM.libraryVersion = "0.1.0";
  LIM.name = "Layered Interface Method";
  LIM.fullName = "Layered Interface Method";
  LIM.nameRu = "Логика Интерфейсных Моделей";
  LIM.fullNameRu = "ЛИМ — Логика Интерфейсных Моделей";
  LIM.abbrevRu = "ЛИМ";
  LIM.abbrev = "LIM";
  LIM.descriptor =
    "An authorial design method for calm, precise and layered digital interfaces.";
  LIM.descriptorRu =
    "Авторская методология проектирования спокойных, точных и многослойных цифровых интерфейсов.";

  /**
   * Official documentation chapters in reading order.
   * href values are absolute from site root.
   */
  LIM.chapters = [
    {
      slug: "introduction",
      title: "Overview",
      navTitle: "Overview",
      href: "index.html",
      description: "What Layered Interface Method is and why layered interfaces matter.",
      mvpPrimary: true,
      status: "ready"
    },
    {
      slug: "guidelines",
      title: "Guidelines",
      navTitle: "Guidelines",
      href: "documentation.html",
      description: "The official documentation hub and chapter map.",
      mvpPrimary: true,
      status: "ready"
    },
    {
      slug: "library",
      title: "Interface Library",
      navTitle: "Interface Library",
      href: "interface-library.html",
      description: "177 interface patterns with demos, guidance, and code.",
      mvpPrimary: true,
      status: "ready"
    },
    {
      slug: "philosophy",
      title: "Philosophy",
      navTitle: "Philosophy",
      href: "pages/philosophy.html",
      description: "Principles behind calm, precise, layered product design.",
      mvpPrimary: false,
      status: "ready"
    },
    {
      slug: "human-adaptive",
      title: "Human Adaptive Interaction",
      navTitle: "Human Adaptive",
      href: "pages/human-adaptive.html",
      description: "Design for humans, input, reach, attention, haptics, and context — not viewports alone.",
      mvpPrimary: true,
      status: "ready"
    },
    {
      slug: "foundations",
      title: "Foundations",
      navTitle: "Foundations",
      href: "pages/visual-language.html",
      description: "Tokens, type, color, space, and structural foundations.",
      mvpPrimary: false,
      status: "ready"
    },
    {
      slug: "typography",
      title: "Typography",
      navTitle: "Typography",
      href: "pages/typography.html",
      description: "System typography stack and optical type rules.",
      mvpPrimary: false,
      status: "ready"
    },
    {
      slug: "motion",
      title: "Motion Language",
      navTitle: "Motion",
      href: "pages/motion-language.html",
      description: "Motion that explains state without competing with content.",
      mvpPrimary: true,
      status: "ready"
    },
    {
      slug: "components",
      title: "Components",
      navTitle: "Components",
      href: "pages/components.html",
      description: "Reusable building blocks composed with Layered Interface Method rules.",
      mvpPrimary: false,
      status: "planned"
    },
    {
      slug: "patterns",
      title: "Patterns",
      navTitle: "Patterns",
      href: "pages/patterns.html",
      description: "Composed interface solutions for real product contexts.",
      mvpPrimary: true,
      status: "preview"
    },
    {
      slug: "case-studies",
      title: "Case Studies",
      navTitle: "Case Studies",
      href: "pages/case-studies.html",
      description: "How LIM decisions shape product perception.",
      mvpPrimary: false,
      status: "planned"
    },
    {
      slug: "playground",
      title: "Playground",
      navTitle: "Playground",
      href: "pages/playground.html",
      description: "Experiment with LIM tokens and interface behaviors.",
      mvpPrimary: true,
      status: "preview"
    },
    {
      slug: "prompts",
      title: "Prompts",
      navTitle: "Prompts",
      href: "pages/prompts.html",
      description: "Production prompts for generating LIM-aligned interfaces.",
      mvpPrimary: true,
      status: "ready"
    },
    {
      slug: "about",
      title: "About",
      navTitle: "About",
      href: "pages/about.html",
      description: "Authorship, intent, and how to use this method.",
      mvpPrimary: false,
      status: "ready"
    },
    {
      slug: "research",
      title: "Research Lab",
      navTitle: "Research",
      href: "pages/research.html",
      description: "Experimental research materials — not part of official LIM until validated.",
      mvpPrimary: true,
      status: "preview"
    }
  ];

  LIM.mvpNavSlugs = [
    "introduction",
    "guidelines",
    "library",
    "research",
    "motion",
    "human-adaptive",
    "patterns",
    "playground",
    "prompts"
  ];

  /**
   * Unified LIM Navigation System — single source of truth for menus.
   * Icons: Font Awesome 7 solid.
   */
  LIM.navIcons = {
    introduction: "fa-house",
    guidelines: "fa-book-open",
    library: "fa-layer-group",
    research: "fa-flask",
    motion: "fa-wave-square",
    "human-adaptive": "fa-hand",
    patterns: "fa-table-cells-large",
    playground: "fa-cubes",
    prompts: "fa-terminal",
    philosophy: "fa-lightbulb",
    foundations: "fa-compass",
    typography: "fa-font",
    components: "fa-puzzle-piece",
    "case-studies": "fa-briefcase",
    about: "fa-circle-info"
  };

  LIM.navGroups = [
    {
      id: "documentation",
      titleKey: "navSystem.groups.documentation",
      title: "Documentation",
      slugs: ["introduction", "guidelines", "library", "research", "motion", "human-adaptive"]
    },
    {
      id: "building",
      titleKey: "navSystem.groups.building",
      title: "Building",
      slugs: ["patterns", "playground", "prompts"]
    },
    {
      id: "about",
      titleKey: "navSystem.groups.about",
      title: "About",
      slugs: ["philosophy", "foundations", "about"]
    }
  ];

  LIM.prompts = {
    introduction:
      "Explain Layered Interface Method (LIM) as an authorial design method for calm, precise and layered digital interfaces. Cover hierarchy, space, one dominant action, accessibility, and why motion must explain state rather than decorate.",
    guidelines:
      "Write a documentation outline for LIM Guidelines. Include foundations, motion, components, patterns, accessibility, and how teams should adopt the method without copying other design systems.",
    library:
      "Generate a catalog entry for a LIM Interface Library pattern. Include definition, when to use, when to avoid, anatomy, accessibility, motion, and a short AI prompt for implementation in HTML/CSS/vanilla JS.",
    philosophy:
      "Describe the philosophy of Layered Interface Method. Emphasize calm hierarchy, intentional emptiness, semantic structure, and spatial interface as a concept—not as the product name.",
    "human-adaptive":
      "Explain LIM Human Adaptive Interaction: behavioral equivalence across mouse/touch/keyboard/pen, human reach model, attention zone instead of hover on touch, input-native component contracts, progressive sensor use, environmental awareness, and LIM.haptics semantic tokens. End with: Design for Humans. Not for Viewports.",
    foundations:
      "Define LIM Foundations: color tokens for light/dark, typography scale, spacing rhythm, borders, focus states, and how they support calm product UI without decorative noise.",
    motion:
      "Create motion guidance for Layered Interface Method. Prefer opacity and transform, short durations, meaningful easing, hierarchy of motion, reduced-motion support, and no bounce or decorative loops. Include duration tokens and when not to animate.",
    components:
      "Design a calm UI component set following LIM: clear hierarchy, 44px touch targets, visible focus, light/dark themes, subtle state transitions, HTML/CSS/vanilla JS only.",
    patterns:
      "Compose an interface pattern with LIM rules: one job per section, one dominant CTA, accessible landmarks, responsive behavior, and no dependence on hover for critical actions.",
    "case-studies":
      "Write a short case study showing how LIM improves clarity: before/after hierarchy, reduced motion noise, stronger primary action, and measurable UX perception benefits.",
    playground:
      "Propose interactive playground experiments for LIM tokens: theme, duration, easing, spacing density, and focus visibility—using HTML, CSS, and vanilla JavaScript only.",
    prompts:
      "Create a reusable production prompt template for generating LIM interfaces. Require semantic HTML, accessibility, light/dark themes, calm motion, and no framework dependencies.",
    about:
      "Summarize Layered Interface Method for an about page: authorial method by Alexander Lim, purpose, scope of the Interface Library, and how teams should apply it responsibly.",
    research:
      "Explain LIM Research Lab as an experimental area. Cover the research cycle from observation to Interface Library, stress that ideas stay hypotheses until literature review or practical validation, and list topics: Human Reach, Attention Zone, Behavioral Equivalence, Environmental Awareness, Sensor Driven UX, Haptic Confirmation, Reading Rail, Input Native Design."
  };

  function chapterIndex(slug) {
    for (var i = 0; i < LIM.chapters.length; i++) {
      if (LIM.chapters[i].slug === slug) return i;
    }
    return -1;
  }

  LIM.getChapter = function (slug) {
    var i = chapterIndex(slug);
    return i >= 0 ? LIM.chapters[i] : null;
  };

  LIM.neighbors = function (slug) {
    var i = chapterIndex(slug);
    if (i < 0) return { prev: null, next: null };
    return {
      prev: i > 0 ? LIM.chapters[i - 1] : null,
      next: i < LIM.chapters.length - 1 ? LIM.chapters[i + 1] : null
    };
  };

  /** Resolve chapter href relative to current page depth (0 root, 1 pages/). */
  LIM.hrefFor = function (chapter, depth) {
    if (!chapter) return "#";
    var href = chapter.href;
    if (!depth) return href;
    if (href.indexOf("pages/") === 0) return href.replace(/^pages\//, "");
    return "../" + href;
  };

  LIM.statusLabel = function (status) {
    if (LIM.i18n && LIM.i18n.t) {
      var key = "status." + (status || "planned");
      var label = LIM.i18n.t(key);
      if (label && label !== key) return label;
    }
    if (status === "ready") return "Ready";
    if (status === "preview") return "Preview";
    if (status === "future") return "Future";
    return "Planned";
  };

  /** Resolve chapter display fields from the active locale. */
  LIM.localizedChapter = function (chapter) {
    if (LIM.i18n && LIM.i18n.localizedChapter) return LIM.i18n.localizedChapter(chapter);
    return chapter;
  };

  /** Documentation flow scope — Interface Library excluded from spatial MVP. */
  LIM.flowScopeSlugs = LIM.chapters
    .filter(function (ch) {
      return ch.slug !== "library";
    })
    .map(function (ch) {
      return ch.slug;
    });

  global.LIM = LIM;
})(typeof window !== "undefined" ? window : globalThis);
