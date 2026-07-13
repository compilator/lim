/* home-hero.config.js — canonical Runtime hero slide list */

(function () {
  window.LIM = window.LIM || {};

  /**
   * Place optimized WebP/AVIF files in:
   * runtime/assets/media/hero/slides/
   */
  window.LIM.heroSlides = [
    {
      id: "slide-01",
      desktop: "/assets/media/hero/slides/slide-01-desktop.webp",
      mobile: "/assets/media/hero/slides/slide-01-mobile.webp",
      alt: {
        en: "LIM interface scene",
        ru: "Интерфейсная сцена LIM"
      }
    },
    {
      id: "slide-02",
      desktop: "/assets/media/hero/slides/slide-02-desktop.webp",
      mobile: "/assets/media/hero/slides/slide-02-mobile.webp",
      alt: {
        en: "Human-adaptive interface",
        ru: "Человеко-адаптивный интерфейс"
      }
    }
  ];

  window.LIM.heroSlideSettings = {
    intervalMs: 8000,
    transitionMs: 1200,
    mobileBreakpoint: 767
  };
})();
