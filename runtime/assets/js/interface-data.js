/* interface-data.js — Layered Interface Method (LIM) pattern catalog */
(function (global) {
  var PATTERNS = [
  {
    "slug": "header",
    "title": "Header",
    "category": "Navigation",
    "description": "Site-wide top bar with brand, links, and actions.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "window-maximize",
    "featured": false,
    "demoType": "header",
    "aliases": [
      "nav",
      "navbar",
      "top bar",
      "site header"
    ]
  },
  {
    "slug": "mega-menu",
    "title": "Mega Menu",
    "category": "Navigation",
    "description": "Large multi-column navigation panel for complex IA.",
    "difficulty": "Advanced",
    "status": "preview",
    "icon": "table-cells-large",
    "featured": false,
    "demoType": "mega-menu",
    "aliases": [
      "megamenu",
      "flyout"
    ]
  },
  {
    "slug": "sidebar",
    "title": "Sidebar",
    "category": "Navigation",
    "description": "Persistent vertical navigation for documentation and apps.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "rectangle-list",
    "featured": false,
    "demoType": "sidebar",
    "aliases": [
      "side nav",
      "sidenav"
    ]
  },
  {
    "slug": "breadcrumbs",
    "title": "Breadcrumbs",
    "category": "Navigation",
    "description": "Hierarchical path showing current location in the site.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "angles-right",
    "featured": false,
    "demoType": "breadcrumbs",
    "aliases": [
      "crumb",
      "path"
    ]
  },
  {
    "slug": "pagination",
    "title": "Pagination",
    "category": "Navigation",
    "description": "Paged navigation through long result sets.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "ellipsis",
    "featured": false,
    "demoType": "pagination",
    "aliases": [
      "pager",
      "pages"
    ]
  },
  {
    "slug": "tabs",
    "title": "Tabs",
    "category": "Navigation",
    "description": "Horizontal section switcher within a page context.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "folder",
    "featured": false,
    "demoType": "tabs",
    "aliases": [
      "tablist",
      "tab bar"
    ]
  },
  {
    "slug": "bottom-navigation",
    "title": "Bottom Navigation",
    "category": "Navigation",
    "description": "Mobile-first primary destinations along the bottom edge.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "mobile-screen-button",
    "featured": false,
    "demoType": "bottom-navigation",
    "aliases": []
  },
  {
    "slug": "toolbar",
    "title": "Toolbar",
    "category": "Navigation",
    "description": "Compact action strip for contextual page tools.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "screwdriver-wrench",
    "featured": false,
    "demoType": "toolbar",
    "aliases": []
  },
  {
    "slug": "dock",
    "title": "Dock",
    "category": "Navigation",
    "description": "Pinned utility strip for frequent global actions.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "grip",
    "featured": false,
    "demoType": "dock",
    "aliases": []
  },
  {
    "slug": "command-palette",
    "title": "Command Palette",
    "category": "Navigation",
    "description": "Keyboard-first search for pages and actions.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "terminal",
    "featured": false,
    "demoType": "command-palette",
    "aliases": []
  },
  {
    "slug": "search-bar",
    "title": "Search Bar",
    "category": "Navigation",
    "description": "Primary query input for site-wide discovery.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "magnifying-glass",
    "featured": false,
    "demoType": "search-bar",
    "aliases": [
      "search field",
      "site search"
    ]
  },
  {
    "slug": "search-results",
    "title": "Search Results",
    "category": "Navigation",
    "description": "Structured listing of matches with ranking and filters.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "list-ul",
    "featured": false,
    "demoType": "search-results",
    "aliases": []
  },
  {
    "slug": "filters",
    "title": "Filters",
    "category": "Navigation",
    "description": "Faceted controls that refine a content collection.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "filter",
    "featured": false,
    "demoType": "filters",
    "aliases": []
  },
  {
    "slug": "sorting",
    "title": "Sorting",
    "category": "Navigation",
    "description": "Ordering controls for lists, catalogs, and tables.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "arrow-down-wide-short",
    "featured": false,
    "demoType": "sorting",
    "aliases": []
  },
  {
    "slug": "footer-navigation",
    "title": "Footer Navigation",
    "category": "Navigation",
    "description": "Secondary link groups in the site footer.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "window-minimize",
    "featured": false,
    "demoType": "footer-navigation",
    "aliases": []
  },
  {
    "slug": "skip-link",
    "title": "Skip Link",
    "category": "Navigation",
    "description": "Accessibility jump to main content.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "forward-step",
    "featured": false,
    "demoType": "skip-link",
    "aliases": []
  },
  {
    "slug": "anchor-navigation",
    "title": "Anchor Navigation",
    "category": "Navigation",
    "description": "In-page jump links for long scrolling pages.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "anchor",
    "featured": false,
    "demoType": "anchor-navigation",
    "aliases": []
  },
  {
    "slug": "segmented-control",
    "title": "Segmented Control",
    "category": "Navigation",
    "description": "Mutually exclusive view or mode switcher.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "toggle-on",
    "featured": false,
    "demoType": "segmented-control",
    "aliases": []
  },
  {
    "slug": "language-switcher",
    "title": "Language Switcher",
    "category": "Navigation",
    "description": "Locale and language selection control.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "language",
    "featured": false,
    "demoType": "language-switcher",
    "aliases": []
  },
  {
    "slug": "account-menu",
    "title": "Account Menu",
    "category": "Navigation",
    "description": "User account dropdown with profile and session actions.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "circle-user",
    "featured": false,
    "demoType": "account-menu",
    "aliases": []
  },
  {
    "slug": "mobile-drawer",
    "title": "Mobile Drawer",
    "category": "Navigation",
    "description": "Off-canvas navigation panel for small screens.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "bars",
    "featured": false,
    "demoType": "mobile-drawer",
    "aliases": []
  },
  {
    "slug": "sticky-subnav",
    "title": "Sticky Subnav",
    "category": "Navigation",
    "description": "Secondary navigation that sticks under the header.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "thumbtack",
    "featured": false,
    "demoType": "sticky-subnav",
    "aliases": []
  },
  {
    "slug": "table-of-contents",
    "title": "Table of Contents",
    "category": "Navigation",
    "description": "On-this-page outline for long articles and docs.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "list",
    "featured": false,
    "demoType": "table-of-contents",
    "aliases": []
  },
  {
    "slug": "context-menu",
    "title": "Context Menu",
    "category": "Navigation",
    "description": "Right-click or long-press action menu.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "ellipsis-vertical",
    "featured": false,
    "demoType": "context-menu",
    "aliases": []
  },
  {
    "slug": "notification-menu",
    "title": "Notification Menu",
    "category": "Navigation",
    "description": "Header panel for alerts and system messages.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "bell",
    "featured": false,
    "demoType": "notification-menu",
    "aliases": []
  },
  {
    "slug": "hero",
    "title": "Hero",
    "category": "Marketing",
    "description": "Dominant first viewport with message, support, and CTA.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "panorama",
    "featured": false,
    "demoType": "hero",
    "aliases": [
      "banner",
      "landing hero"
    ]
  },
  {
    "slug": "feature-grid",
    "title": "Feature Grid",
    "category": "Marketing",
    "description": "Modular grid of product or service capabilities.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "table-cells",
    "featured": false,
    "demoType": "feature-grid",
    "aliases": [
      "features",
      "feature cards"
    ]
  },
  {
    "slug": "pricing",
    "title": "Pricing",
    "category": "Marketing",
    "description": "Plan comparison with emphasis on conversion.",
    "difficulty": "Intermediate",
    "status": "ready",
    "icon": "tags",
    "featured": false,
    "demoType": "pricing",
    "aliases": [
      "plans",
      "pricing table"
    ]
  },
  {
    "slug": "testimonials",
    "title": "Testimonials",
    "category": "Marketing",
    "description": "Social proof quotes from customers or partners.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "quote-left",
    "featured": false,
    "demoType": "testimonials",
    "aliases": []
  },
  {
    "slug": "faq",
    "title": "FAQ",
    "category": "Marketing",
    "description": "Expandable answers to common questions.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "circle-question",
    "featured": false,
    "demoType": "faq",
    "aliases": [
      "questions",
      "accordion faq"
    ]
  },
  {
    "slug": "cta",
    "title": "CTA",
    "category": "Marketing",
    "description": "Focused call-to-action block driving one next step.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "arrow-pointer",
    "featured": false,
    "demoType": "cta",
    "aliases": [
      "call to action",
      "conversion"
    ]
  },
  {
    "slug": "logo-cloud",
    "title": "Logo Cloud",
    "category": "Marketing",
    "description": "Trusted brand marks for credibility.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "shapes",
    "featured": false,
    "demoType": "logo-cloud",
    "aliases": []
  },
  {
    "slug": "timeline",
    "title": "Timeline",
    "category": "Marketing",
    "description": "Sequential story of process, history, or roadmap.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "timeline",
    "featured": false,
    "demoType": "timeline",
    "aliases": []
  },
  {
    "slug": "comparison",
    "title": "Comparison",
    "category": "Marketing",
    "description": "Side-by-side evaluation of options or competitors.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "code-compare",
    "featured": false,
    "demoType": "comparison",
    "aliases": []
  },
  {
    "slug": "stats",
    "title": "Stats",
    "category": "Marketing",
    "description": "Key metrics presented as a scannable strip or grid.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "chart-simple",
    "featured": false,
    "demoType": "stats",
    "aliases": []
  },
  {
    "slug": "gallery",
    "title": "Gallery",
    "category": "Marketing",
    "description": "Curated visual collection for campaigns and work.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "images",
    "featured": false,
    "demoType": "gallery",
    "aliases": []
  },
  {
    "slug": "newsletter",
    "title": "Newsletter",
    "category": "Marketing",
    "description": "Email capture with value proposition.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "envelope-open-text",
    "featured": false,
    "demoType": "newsletter",
    "aliases": []
  },
  {
    "slug": "blog-grid",
    "title": "Blog Grid",
    "category": "Marketing",
    "description": "Editorial index of articles and stories.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "newspaper",
    "featured": false,
    "demoType": "blog-grid",
    "aliases": []
  },
  {
    "slug": "announcement-bar",
    "title": "Announcement Bar",
    "category": "Marketing",
    "description": "Thin top banner for launches and notices.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "bullhorn",
    "featured": false,
    "demoType": "announcement-bar",
    "aliases": []
  },
  {
    "slug": "split-hero",
    "title": "Split Hero",
    "category": "Marketing",
    "description": "Two-column hero with copy and media.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "table-columns",
    "featured": false,
    "demoType": "split-hero",
    "aliases": []
  },
  {
    "slug": "video-hero",
    "title": "Video Hero",
    "category": "Marketing",
    "description": "Cinematic hero driven by motion media.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "circle-play",
    "featured": false,
    "demoType": "video-hero",
    "aliases": []
  },
  {
    "slug": "team-grid",
    "title": "Team Grid",
    "category": "Marketing",
    "description": "People cards for company and about pages.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "users",
    "featured": false,
    "demoType": "team-grid",
    "aliases": []
  },
  {
    "slug": "process-steps",
    "title": "Process Steps",
    "category": "Marketing",
    "description": "Numbered journey explaining how something works.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "list-ol",
    "featured": false,
    "demoType": "process-steps",
    "aliases": []
  },
  {
    "slug": "integrations",
    "title": "Integrations",
    "category": "Marketing",
    "description": "Partner and tool ecosystem showcase.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "puzzle-piece",
    "featured": false,
    "demoType": "integrations",
    "aliases": []
  },
  {
    "slug": "case-study-grid",
    "title": "Case Study Grid",
    "category": "Marketing",
    "description": "Portfolio of narrative product stories.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "briefcase",
    "featured": false,
    "demoType": "case-study-grid",
    "aliases": []
  },
  {
    "slug": "press-mentions",
    "title": "Press Mentions",
    "category": "Marketing",
    "description": "Media logos and coverage highlights.",
    "difficulty": "Basic",
    "status": "future",
    "icon": "microphone-lines",
    "featured": false,
    "demoType": "press-mentions",
    "aliases": []
  },
  {
    "slug": "contact-block",
    "title": "Contact Block",
    "category": "Marketing",
    "description": "Reach-out section with channels and form.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "address-card",
    "featured": false,
    "demoType": "contact-block",
    "aliases": []
  },
  {
    "slug": "social-proof-bar",
    "title": "Social Proof Bar",
    "category": "Marketing",
    "description": "Compact trust signals under the hero.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "shield-halved",
    "featured": false,
    "demoType": "social-proof-bar",
    "aliases": []
  },
  {
    "slug": "marquee",
    "title": "Marquee",
    "category": "Marketing",
    "description": "Continuous strip of logos or keywords.",
    "difficulty": "Intermediate",
    "status": "future",
    "icon": "arrows-left-right",
    "featured": false,
    "demoType": "marquee",
    "aliases": []
  },
  {
    "slug": "footer-cta",
    "title": "Footer CTA",
    "category": "Marketing",
    "description": "Final conversion block above the footer.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "arrow-right-to-bracket",
    "featured": false,
    "demoType": "footer-cta",
    "aliases": []
  },
  {
    "slug": "awards",
    "title": "Awards",
    "category": "Marketing",
    "description": "Recognition badges and accomplishments.",
    "difficulty": "Basic",
    "status": "future",
    "icon": "award",
    "featured": false,
    "demoType": "awards",
    "aliases": []
  },
  {
    "slug": "product-card",
    "title": "Product Card",
    "category": "Commerce",
    "description": "Compact product summary with media, price, and action.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "box",
    "featured": false,
    "demoType": "product-card",
    "aliases": [
      "product tile",
      "sku card"
    ]
  },
  {
    "slug": "product-gallery",
    "title": "Product Gallery",
    "category": "Commerce",
    "description": "Media viewer for product imagery and variants.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "images",
    "featured": false,
    "demoType": "product-gallery",
    "aliases": []
  },
  {
    "slug": "cart",
    "title": "Cart",
    "category": "Commerce",
    "description": "Editable basket of selected products.",
    "difficulty": "Intermediate",
    "status": "preview",
    "icon": "cart-shopping",
    "featured": false,
    "demoType": "cart",
    "aliases": [
      "basket",
      "shopping cart"
    ]
  },
  {
    "slug": "checkout",
    "title": "Checkout",
    "category": "Commerce",
    "description": "Multi-step purchase flow to payment confirmation.",
    "difficulty": "Advanced",
    "status": "preview",
    "icon": "credit-card",
    "featured": false,
    "demoType": "checkout",
    "aliases": [
      "purchase flow",
      "payment"
    ]
  },
  {
    "slug": "wishlist",
    "title": "Wishlist",
    "category": "Commerce",
    "description": "Saved products for later consideration.",
    "difficulty": "Intermediate",
    "status": "future",
    "icon": "heart",
    "featured": false,
    "demoType": "wishlist",
    "aliases": []
  },
  {
    "slug": "reviews",
    "title": "Reviews",
    "category": "Commerce",
    "description": "Customer ratings and written feedback.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "star",
    "featured": false,
    "demoType": "reviews",
    "aliases": []
  },
  {
    "slug": "catalog",
    "title": "Catalog",
    "category": "Commerce",
    "description": "Browsable product collection with filters.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "book-open",
    "featured": false,
    "demoType": "catalog",
    "aliases": []
  },
  {
    "slug": "categories",
    "title": "Categories",
    "category": "Commerce",
    "description": "Taxonomy landing for commerce navigation.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "layer-group",
    "featured": false,
    "demoType": "categories",
    "aliases": []
  },
  {
    "slug": "mini-cart",
    "title": "Mini Cart",
    "category": "Commerce",
    "description": "Quick cart drawer without leaving the page.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "basket-shopping",
    "featured": false,
    "demoType": "mini-cart",
    "aliases": []
  },
  {
    "slug": "variant-picker",
    "title": "Variant Picker",
    "category": "Commerce",
    "description": "Options selector for size, color, and configuration.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "swatchbook",
    "featured": false,
    "demoType": "variant-picker",
    "aliases": []
  },
  {
    "slug": "quick-view",
    "title": "Quick View",
    "category": "Commerce",
    "description": "Lightweight product preview overlay.",
    "difficulty": "Intermediate",
    "status": "future",
    "icon": "eye",
    "featured": false,
    "demoType": "quick-view",
    "aliases": []
  },
  {
    "slug": "related-products",
    "title": "Related Products",
    "category": "Commerce",
    "description": "Recommendations adjacent to a product.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "link",
    "featured": false,
    "demoType": "related-products",
    "aliases": []
  },
  {
    "slug": "recently-viewed",
    "title": "Recently Viewed",
    "category": "Commerce",
    "description": "History of browsed products.",
    "difficulty": "Basic",
    "status": "future",
    "icon": "clock-rotate-left",
    "featured": false,
    "demoType": "recently-viewed",
    "aliases": []
  },
  {
    "slug": "order-summary",
    "title": "Order Summary",
    "category": "Commerce",
    "description": "Totals, taxes, and discounts before payment.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "receipt",
    "featured": false,
    "demoType": "order-summary",
    "aliases": []
  },
  {
    "slug": "promo-code",
    "title": "Promo Code",
    "category": "Commerce",
    "description": "Discount code entry and validation.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "ticket",
    "featured": false,
    "demoType": "promo-code",
    "aliases": []
  },
  {
    "slug": "shipping-selector",
    "title": "Shipping Selector",
    "category": "Commerce",
    "description": "Delivery method and address choices.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "truck",
    "featured": false,
    "demoType": "shipping-selector",
    "aliases": []
  },
  {
    "slug": "payment-methods",
    "title": "Payment Methods",
    "category": "Commerce",
    "description": "Selectable payment instruments and wallets.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "wallet",
    "featured": false,
    "demoType": "payment-methods",
    "aliases": []
  },
  {
    "slug": "size-guide",
    "title": "Size Guide",
    "category": "Commerce",
    "description": "Sizing reference for apparel and physical goods.",
    "difficulty": "Basic",
    "status": "future",
    "icon": "ruler",
    "featured": false,
    "demoType": "size-guide",
    "aliases": []
  },
  {
    "slug": "stock-badge",
    "title": "Stock Badge",
    "category": "Commerce",
    "description": "Availability indicator on cards and PDPs.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "boxes-stacked",
    "featured": false,
    "demoType": "stock-badge",
    "aliases": []
  },
  {
    "slug": "bundle-offer",
    "title": "Bundle Offer",
    "category": "Commerce",
    "description": "Grouped products sold together.",
    "difficulty": "Intermediate",
    "status": "future",
    "icon": "box-open",
    "featured": false,
    "demoType": "bundle-offer",
    "aliases": []
  },
  {
    "slug": "order-tracking",
    "title": "Order Tracking",
    "category": "Commerce",
    "description": "Shipment status timeline for customers.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "location-dot",
    "featured": false,
    "demoType": "order-tracking",
    "aliases": []
  },
  {
    "slug": "returns-form",
    "title": "Returns Form",
    "category": "Commerce",
    "description": "Post-purchase return initiation flow.",
    "difficulty": "Intermediate",
    "status": "future",
    "icon": "rotate-left",
    "featured": false,
    "demoType": "returns-form",
    "aliases": []
  },
  {
    "slug": "compare-products",
    "title": "Compare Products",
    "category": "Commerce",
    "description": "Attribute comparison across selected items.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "scale-balanced",
    "featured": false,
    "demoType": "compare-products",
    "aliases": []
  },
  {
    "slug": "gift-card",
    "title": "Gift Card",
    "category": "Commerce",
    "description": "Digital or physical gift purchase pattern.",
    "difficulty": "Intermediate",
    "status": "future",
    "icon": "gift",
    "featured": false,
    "demoType": "gift-card",
    "aliases": []
  },
  {
    "slug": "article",
    "title": "Article",
    "category": "Content",
    "description": "Long-form editorial layout with reading rhythm.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "file-lines",
    "featured": false,
    "demoType": "article",
    "aliases": [
      "blog post",
      "longform"
    ]
  },
  {
    "slug": "documentation",
    "title": "Documentation",
    "category": "Content",
    "description": "Structured reference with nav, TOC, and sections.",
    "difficulty": "Intermediate",
    "status": "ready",
    "icon": "book",
    "featured": false,
    "demoType": "documentation",
    "aliases": [
      "docs",
      "reference"
    ]
  },
  {
    "slug": "knowledge-base",
    "title": "Knowledge Base",
    "category": "Content",
    "description": "Searchable help center of articles and guides.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "circle-info",
    "featured": false,
    "demoType": "knowledge-base",
    "aliases": []
  },
  {
    "slug": "code-block",
    "title": "Code Block",
    "category": "Content",
    "description": "Syntax-ready code presentation with copy action.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "code",
    "featured": false,
    "demoType": "code-block",
    "aliases": [
      "snippet",
      "code sample"
    ]
  },
  {
    "slug": "table",
    "title": "Table",
    "category": "Content",
    "description": "Tabular data presentation for specs and comparisons.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "table",
    "featured": false,
    "demoType": "table",
    "aliases": []
  },
  {
    "slug": "charts",
    "title": "Charts",
    "category": "Content",
    "description": "Visual data encoding for reports and storytelling.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "chart-column",
    "featured": false,
    "demoType": "charts",
    "aliases": []
  },
  {
    "slug": "quote",
    "title": "Quote",
    "category": "Content",
    "description": "Emphasized excerpt or pull quote.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "quote-right",
    "featured": false,
    "demoType": "quote",
    "aliases": []
  },
  {
    "slug": "image-gallery",
    "title": "Image Gallery",
    "category": "Content",
    "description": "Content-focused media browsing experience.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "image",
    "featured": false,
    "demoType": "image-gallery",
    "aliases": []
  },
  {
    "slug": "video",
    "title": "Video",
    "category": "Content",
    "description": "Embedded or native video player block.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "video",
    "featured": false,
    "demoType": "video",
    "aliases": []
  },
  {
    "slug": "callout",
    "title": "Callout",
    "category": "Content",
    "description": "Highlighted note, tip, or warning in prose.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "comment-dots",
    "featured": false,
    "demoType": "callout",
    "aliases": []
  },
  {
    "slug": "author-bio",
    "title": "Author Bio",
    "category": "Content",
    "description": "Writer identity block under articles.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "user-pen",
    "featured": false,
    "demoType": "author-bio",
    "aliases": []
  },
  {
    "slug": "related-articles",
    "title": "Related Articles",
    "category": "Content",
    "description": "Next-read suggestions after content.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "link",
    "featured": false,
    "demoType": "related-articles",
    "aliases": []
  },
  {
    "slug": "footnotes",
    "title": "Footnotes",
    "category": "Content",
    "description": "Reference notes linked from body text.",
    "difficulty": "Intermediate",
    "status": "future",
    "icon": "superscript",
    "featured": false,
    "demoType": "footnotes",
    "aliases": []
  },
  {
    "slug": "definition-list",
    "title": "Definition List",
    "category": "Content",
    "description": "Term and description pairs for glossaries.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "list-check",
    "featured": false,
    "demoType": "definition-list",
    "aliases": []
  },
  {
    "slug": "reading-progress",
    "title": "Reading Progress",
    "category": "Content",
    "description": "Scroll progress indicator for long reads.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "bars-progress",
    "featured": false,
    "demoType": "reading-progress",
    "aliases": []
  },
  {
    "slug": "tag-cloud",
    "title": "Tag Cloud",
    "category": "Content",
    "description": "Weighted collection of topical tags.",
    "difficulty": "Basic",
    "status": "future",
    "icon": "tags",
    "featured": false,
    "demoType": "tag-cloud",
    "aliases": []
  },
  {
    "slug": "changelog",
    "title": "Changelog",
    "category": "Content",
    "description": "Versioned list of product changes.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "clock-rotate-left",
    "featured": false,
    "demoType": "changelog",
    "aliases": []
  },
  {
    "slug": "glossary",
    "title": "Glossary",
    "category": "Content",
    "description": "Alphabetized definitions for domain terms.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "spell-check",
    "featured": false,
    "demoType": "glossary",
    "aliases": []
  },
  {
    "slug": "embed",
    "title": "Embed",
    "category": "Content",
    "description": "Third-party content frame with safe presentation.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "code",
    "featured": false,
    "demoType": "embed",
    "aliases": []
  },
  {
    "slug": "audio-player",
    "title": "Audio Player",
    "category": "Content",
    "description": "Controls for podcast or sound content.",
    "difficulty": "Intermediate",
    "status": "future",
    "icon": "volume-high",
    "featured": false,
    "demoType": "audio-player",
    "aliases": []
  },
  {
    "slug": "series-nav",
    "title": "Series Nav",
    "category": "Content",
    "description": "Navigation across a multi-part content series.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "book-open-reader",
    "featured": false,
    "demoType": "series-nav",
    "aliases": []
  },
  {
    "slug": "spec-sheet",
    "title": "Spec Sheet",
    "category": "Content",
    "description": "Dense technical attributes in readable form.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "clipboard-list",
    "featured": false,
    "demoType": "spec-sheet",
    "aliases": []
  },
  {
    "slug": "overview",
    "title": "Overview",
    "category": "Dashboard",
    "description": "High-level dashboard landing with key widgets.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "gauge-high",
    "featured": false,
    "demoType": "overview",
    "aliases": []
  },
  {
    "slug": "kpi-cards",
    "title": "KPI Cards",
    "category": "Dashboard",
    "description": "Metric tiles for performance at a glance.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "chart-line",
    "featured": false,
    "demoType": "kpi-cards",
    "aliases": []
  },
  {
    "slug": "activity-feed",
    "title": "Activity Feed",
    "category": "Dashboard",
    "description": "Chronological stream of system events.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "wave-square",
    "featured": false,
    "demoType": "activity-feed",
    "aliases": []
  },
  {
    "slug": "data-table",
    "title": "Data Table",
    "category": "Dashboard",
    "description": "Dense operational table with sorting and actions.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "table-list",
    "featured": false,
    "demoType": "data-table",
    "aliases": []
  },
  {
    "slug": "filters-bar",
    "title": "Filters Bar",
    "category": "Dashboard",
    "description": "Dashboard-level refinement controls.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "filter-circle-dollar",
    "featured": false,
    "demoType": "filters-bar",
    "aliases": []
  },
  {
    "slug": "date-range",
    "title": "Date Range",
    "category": "Dashboard",
    "description": "Temporal scope picker for analytics views.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "calendar-days",
    "featured": false,
    "demoType": "date-range",
    "aliases": []
  },
  {
    "slug": "chart-panel",
    "title": "Chart Panel",
    "category": "Dashboard",
    "description": "Contained chart with legend and controls.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "chart-area",
    "featured": false,
    "demoType": "chart-panel",
    "aliases": []
  },
  {
    "slug": "widget-grid",
    "title": "Widget Grid",
    "category": "Dashboard",
    "description": "Rearrangeable modules on a dashboard canvas.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "grip",
    "featured": false,
    "demoType": "widget-grid",
    "aliases": []
  },
  {
    "slug": "user-table",
    "title": "User Table",
    "category": "Dashboard",
    "description": "Admin listing of people and permissions.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "users",
    "featured": false,
    "demoType": "user-table",
    "aliases": []
  },
  {
    "slug": "settings-nav",
    "title": "Settings Nav",
    "category": "Dashboard",
    "description": "Secondary navigation for configuration areas.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "gear",
    "featured": false,
    "demoType": "settings-nav",
    "aliases": []
  },
  {
    "slug": "alert-banner",
    "title": "Alert Banner",
    "category": "Dashboard",
    "description": "Persistent system status across the dashboard.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "triangle-exclamation",
    "featured": false,
    "demoType": "alert-banner",
    "aliases": []
  },
  {
    "slug": "audit-log",
    "title": "Audit Log",
    "category": "Dashboard",
    "description": "Immutable history of sensitive actions.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "clipboard-check",
    "featured": false,
    "demoType": "audit-log",
    "aliases": []
  },
  {
    "slug": "empty-dashboard",
    "title": "Empty Dashboard",
    "category": "Dashboard",
    "description": "First-run state before data exists.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "inbox",
    "featured": false,
    "demoType": "empty-dashboard",
    "aliases": []
  },
  {
    "slug": "export-menu",
    "title": "Export Menu",
    "category": "Dashboard",
    "description": "Download and share options for reports.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "file-export",
    "featured": false,
    "demoType": "export-menu",
    "aliases": []
  },
  {
    "slug": "saved-views",
    "title": "Saved Views",
    "category": "Dashboard",
    "description": "Named filter and layout presets.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "bookmark",
    "featured": false,
    "demoType": "saved-views",
    "aliases": []
  },
  {
    "slug": "status-board",
    "title": "Status Board",
    "category": "Dashboard",
    "description": "Operational states across entities or services.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "table-columns",
    "featured": false,
    "demoType": "status-board",
    "aliases": []
  },
  {
    "slug": "resource-list",
    "title": "Resource List",
    "category": "Dashboard",
    "description": "Inventory of projects, files, or assets.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "server",
    "featured": false,
    "demoType": "resource-list",
    "aliases": []
  },
  {
    "slug": "usage-meter",
    "title": "Usage Meter",
    "category": "Dashboard",
    "description": "Quota and consumption visualization.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "gauge",
    "featured": false,
    "demoType": "usage-meter",
    "aliases": []
  },
  {
    "slug": "permission-matrix",
    "title": "Permission Matrix",
    "category": "Dashboard",
    "description": "Role-to-capability mapping interface.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "user-shield",
    "featured": false,
    "demoType": "permission-matrix",
    "aliases": []
  },
  {
    "slug": "drilldown",
    "title": "Drilldown",
    "category": "Dashboard",
    "description": "Progressive detail from summary to record.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "magnifying-glass-chart",
    "featured": false,
    "demoType": "drilldown",
    "aliases": []
  },
  {
    "slug": "input",
    "title": "Input",
    "category": "Forms",
    "description": "Single-line text field with label and states.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "i-cursor",
    "featured": false,
    "demoType": "input",
    "aliases": [
      "text field",
      "text input"
    ]
  },
  {
    "slug": "textarea",
    "title": "Textarea",
    "category": "Forms",
    "description": "Multi-line text entry for longer content.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "align-left",
    "featured": false,
    "demoType": "textarea",
    "aliases": []
  },
  {
    "slug": "checkbox",
    "title": "Checkbox",
    "category": "Forms",
    "description": "Binary or multi-select option control.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "square-check",
    "featured": false,
    "demoType": "checkbox",
    "aliases": [
      "tick",
      "check"
    ]
  },
  {
    "slug": "radio",
    "title": "Radio",
    "category": "Forms",
    "description": "Single-choice option within a group.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "circle-dot",
    "featured": false,
    "demoType": "radio",
    "aliases": []
  },
  {
    "slug": "toggle",
    "title": "Toggle",
    "category": "Forms",
    "description": "Immediate on/off switch for settings.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "toggle-on",
    "featured": false,
    "demoType": "toggle",
    "aliases": []
  },
  {
    "slug": "select",
    "title": "Select",
    "category": "Forms",
    "description": "Dropdown choice from a predefined list.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "chevron-down",
    "featured": false,
    "demoType": "select",
    "aliases": [
      "dropdown",
      "select menu"
    ]
  },
  {
    "slug": "autocomplete",
    "title": "Autocomplete",
    "category": "Forms",
    "description": "Suggest-as-you-type selection field.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "wand-magic-sparkles",
    "featured": false,
    "demoType": "autocomplete",
    "aliases": []
  },
  {
    "slug": "date-picker",
    "title": "Date Picker",
    "category": "Forms",
    "description": "Calendar-assisted date selection.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "calendar-day",
    "featured": false,
    "demoType": "date-picker",
    "aliases": []
  },
  {
    "slug": "uploader",
    "title": "Uploader",
    "category": "Forms",
    "description": "File selection and upload progress pattern.",
    "difficulty": "Advanced",
    "status": "preview",
    "icon": "cloud-arrow-up",
    "featured": false,
    "demoType": "uploader",
    "aliases": [
      "file upload",
      "dropzone"
    ]
  },
  {
    "slug": "stepper",
    "title": "Stepper",
    "category": "Forms",
    "description": "Multi-step form progress and navigation.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "list-ol",
    "featured": false,
    "demoType": "stepper",
    "aliases": []
  },
  {
    "slug": "form-group",
    "title": "Form Group",
    "category": "Forms",
    "description": "Label, control, and helper text composition.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "object-group",
    "featured": false,
    "demoType": "form-group",
    "aliases": []
  },
  {
    "slug": "helper-text",
    "title": "Helper Text",
    "category": "Forms",
    "description": "Supporting guidance under a field.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "circle-info",
    "featured": false,
    "demoType": "helper-text",
    "aliases": []
  },
  {
    "slug": "error-message",
    "title": "Error Message",
    "category": "Forms",
    "description": "Inline validation feedback for a field.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "circle-exclamation",
    "featured": false,
    "demoType": "error-message",
    "aliases": []
  },
  {
    "slug": "multi-select",
    "title": "Multi Select",
    "category": "Forms",
    "description": "Select multiple values from a list.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "list-check",
    "featured": false,
    "demoType": "multi-select",
    "aliases": []
  },
  {
    "slug": "slider",
    "title": "Slider",
    "category": "Forms",
    "description": "Continuous or stepped numeric input.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "sliders",
    "featured": false,
    "demoType": "slider",
    "aliases": []
  },
  {
    "slug": "rating",
    "title": "Rating",
    "category": "Forms",
    "description": "Star or score input for qualitative feedback.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "star-half-stroke",
    "featured": false,
    "demoType": "rating",
    "aliases": []
  },
  {
    "slug": "tag-input",
    "title": "Tag Input",
    "category": "Forms",
    "description": "Create and manage a list of tags.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "tag",
    "featured": false,
    "demoType": "tag-input",
    "aliases": []
  },
  {
    "slug": "password-field",
    "title": "Password Field",
    "category": "Forms",
    "description": "Secure text entry with reveal control.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "key",
    "featured": false,
    "demoType": "password-field",
    "aliases": []
  },
  {
    "slug": "otp",
    "title": "OTP",
    "category": "Forms",
    "description": "One-time passcode entry pattern.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "shield",
    "featured": false,
    "demoType": "otp",
    "aliases": []
  },
  {
    "slug": "phone-input",
    "title": "Phone Input",
    "category": "Forms",
    "description": "Localized telephone number entry.",
    "difficulty": "Intermediate",
    "status": "future",
    "icon": "phone",
    "featured": false,
    "demoType": "phone-input",
    "aliases": []
  },
  {
    "slug": "color-picker",
    "title": "Color Picker",
    "category": "Forms",
    "description": "Visual selection of a color value.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "palette",
    "featured": false,
    "demoType": "color-picker",
    "aliases": []
  },
  {
    "slug": "search-input",
    "title": "Search Input",
    "category": "Forms",
    "description": "Field optimized for query submission.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "magnifying-glass",
    "featured": false,
    "demoType": "search-input",
    "aliases": []
  },
  {
    "slug": "toast",
    "title": "Toast",
    "category": "Feedback",
    "description": "Brief ephemeral confirmation at the viewport edge.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "message",
    "featured": false,
    "demoType": "toast",
    "aliases": [
      "snack",
      "flash message"
    ]
  },
  {
    "slug": "notification",
    "title": "Notification",
    "category": "Feedback",
    "description": "Persistent or semi-persistent system message.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "bell",
    "featured": false,
    "demoType": "notification",
    "aliases": []
  },
  {
    "slug": "dialog",
    "title": "Dialog",
    "category": "Feedback",
    "description": "Focused conversational prompt requiring a decision.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "comments",
    "featured": false,
    "demoType": "dialog",
    "aliases": []
  },
  {
    "slug": "modal",
    "title": "Modal",
    "category": "Feedback",
    "description": "Blocking overlay for critical tasks or details.",
    "difficulty": "Intermediate",
    "status": "ready",
    "icon": "window-restore",
    "featured": false,
    "demoType": "modal",
    "aliases": [
      "overlay",
      "dialog modal"
    ]
  },
  {
    "slug": "tooltip",
    "title": "Tooltip",
    "category": "Feedback",
    "description": "Short contextual hint on hover or focus.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "comment",
    "featured": false,
    "demoType": "tooltip",
    "aliases": [
      "hint",
      "hover tip"
    ]
  },
  {
    "slug": "popover",
    "title": "Popover",
    "category": "Feedback",
    "description": "Rich floating panel anchored to a control.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "window-maximize",
    "featured": false,
    "demoType": "popover",
    "aliases": []
  },
  {
    "slug": "progress",
    "title": "Progress",
    "category": "Feedback",
    "description": "Determinate or indeterminate task progress.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "spinner",
    "featured": false,
    "demoType": "progress",
    "aliases": []
  },
  {
    "slug": "skeleton",
    "title": "Skeleton",
    "category": "Feedback",
    "description": "Placeholder shapes while content loads.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "grip-lines",
    "featured": false,
    "demoType": "skeleton",
    "aliases": []
  },
  {
    "slug": "empty-state",
    "title": "Empty State",
    "category": "Feedback",
    "description": "Helpful composition when there is no data.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "inbox",
    "featured": false,
    "demoType": "empty-state",
    "aliases": [
      "no data",
      "blank state"
    ]
  },
  {
    "slug": "error-state",
    "title": "Error State",
    "category": "Feedback",
    "description": "Recovery-oriented presentation of failure.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "circle-xmark",
    "featured": false,
    "demoType": "error-state",
    "aliases": []
  },
  {
    "slug": "success-state",
    "title": "Success State",
    "category": "Feedback",
    "description": "Clear confirmation after a completed action.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "circle-check",
    "featured": false,
    "demoType": "success-state",
    "aliases": []
  },
  {
    "slug": "banner-alert",
    "title": "Banner Alert",
    "category": "Feedback",
    "description": "Page-level alert with severity and action.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "triangle-exclamation",
    "featured": false,
    "demoType": "banner-alert",
    "aliases": []
  },
  {
    "slug": "inline-validation",
    "title": "Inline Validation",
    "category": "Feedback",
    "description": "Field-level feedback during form entry.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "check-double",
    "featured": false,
    "demoType": "inline-validation",
    "aliases": []
  },
  {
    "slug": "confirm-dialog",
    "title": "Confirm Dialog",
    "category": "Feedback",
    "description": "Explicit confirmation before destructive actions.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "circle-question",
    "featured": false,
    "demoType": "confirm-dialog",
    "aliases": []
  },
  {
    "slug": "loading-spinner",
    "title": "Loading Spinner",
    "category": "Feedback",
    "description": "Compact busy indicator for short waits.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "arrows-rotate",
    "featured": false,
    "demoType": "loading-spinner",
    "aliases": []
  },
  {
    "slug": "badge",
    "title": "Badge",
    "category": "Feedback",
    "description": "Compact status or count indicator.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "certificate",
    "featured": false,
    "demoType": "badge",
    "aliases": []
  },
  {
    "slug": "snackbar",
    "title": "Snackbar",
    "category": "Feedback",
    "description": "Actionable temporary message bar.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "comment-dots",
    "featured": false,
    "demoType": "snackbar",
    "aliases": []
  },
  {
    "slug": "status-dot",
    "title": "Status Dot",
    "category": "Feedback",
    "description": "Minimal presence or health indicator.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "circle",
    "featured": false,
    "demoType": "status-dot",
    "aliases": []
  },
  {
    "slug": "accordion",
    "title": "Accordion",
    "category": "Utilities",
    "description": "Stacked expandable sections for dense content.",
    "difficulty": "Basic",
    "status": "ready",
    "icon": "bars-staggered",
    "featured": false,
    "demoType": "accordion",
    "aliases": [
      "collapse",
      "disclosure"
    ]
  },
  {
    "slug": "data-table-utility",
    "title": "Data Table Utility",
    "category": "Utilities",
    "description": "Utility table with selection and bulk actions.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "table",
    "featured": false,
    "demoType": "data-table-utility",
    "aliases": []
  },
  {
    "slug": "tree",
    "title": "Tree",
    "category": "Utilities",
    "description": "Hierarchical expandable node structure.",
    "difficulty": "Advanced",
    "status": "planned",
    "icon": "sitemap",
    "featured": false,
    "demoType": "tree",
    "aliases": []
  },
  {
    "slug": "calendar",
    "title": "Calendar",
    "category": "Utilities",
    "description": "Month view for events and availability.",
    "difficulty": "Advanced",
    "status": "preview",
    "icon": "calendar",
    "featured": false,
    "demoType": "calendar",
    "aliases": [
      "date grid",
      "month view"
    ]
  },
  {
    "slug": "kanban",
    "title": "Kanban",
    "category": "Utilities",
    "description": "Column board for workflow states.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "table-columns",
    "featured": false,
    "demoType": "kanban",
    "aliases": []
  },
  {
    "slug": "chat",
    "title": "Chat",
    "category": "Utilities",
    "description": "Conversational message stream for support or collab.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "comments",
    "featured": false,
    "demoType": "chat",
    "aliases": []
  },
  {
    "slug": "utility-timeline",
    "title": "Utility Timeline",
    "category": "Utilities",
    "description": "Event chronology for activity and history.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "timeline",
    "featured": false,
    "demoType": "utility-timeline",
    "aliases": []
  },
  {
    "slug": "metrics",
    "title": "Metrics",
    "category": "Utilities",
    "description": "Compact measurement cards for utilities and ops.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "chart-pie",
    "featured": false,
    "demoType": "metrics",
    "aliases": []
  },
  {
    "slug": "maps",
    "title": "Maps",
    "category": "Utilities",
    "description": "Geographic visualization and location selection.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "map-location-dot",
    "featured": false,
    "demoType": "maps",
    "aliases": []
  },
  {
    "slug": "cookie-banner",
    "title": "Cookie Banner",
    "category": "Utilities",
    "description": "Consent and preference capture for privacy.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "cookie-bite",
    "featured": false,
    "demoType": "cookie-banner",
    "aliases": [
      "consent",
      "gdpr"
    ]
  },
  {
    "slug": "divider",
    "title": "Divider",
    "category": "Utilities",
    "description": "Subtle separation between content groups.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "minus",
    "featured": false,
    "demoType": "divider",
    "aliases": []
  },
  {
    "slug": "avatar",
    "title": "Avatar",
    "category": "Utilities",
    "description": "User or entity identity mark.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "circle-user",
    "featured": false,
    "demoType": "avatar",
    "aliases": []
  },
  {
    "slug": "avatar-group",
    "title": "Avatar Group",
    "category": "Utilities",
    "description": "Stacked identities for shared ownership.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "user-group",
    "featured": false,
    "demoType": "avatar-group",
    "aliases": []
  },
  {
    "slug": "chip",
    "title": "Chip",
    "category": "Utilities",
    "description": "Compact removable or selectable token.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "tag",
    "featured": false,
    "demoType": "chip",
    "aliases": []
  },
  {
    "slug": "drawer",
    "title": "Drawer",
    "category": "Utilities",
    "description": "Side panel for secondary tasks.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "window-restore",
    "featured": false,
    "demoType": "drawer",
    "aliases": []
  },
  {
    "slug": "sheet",
    "title": "Sheet",
    "category": "Utilities",
    "description": "Bottom or modal sheet for mobile tasks.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "file",
    "featured": false,
    "demoType": "sheet",
    "aliases": []
  },
  {
    "slug": "back-to-top",
    "title": "Back to Top",
    "category": "Utilities",
    "description": "Shortcut returning to the page start.",
    "difficulty": "Basic",
    "status": "planned",
    "icon": "arrow-up",
    "featured": false,
    "demoType": "back-to-top",
    "aliases": []
  },
  {
    "slug": "split-pane",
    "title": "Split Pane",
    "category": "Utilities",
    "description": "Resizable dual-panel workspace.",
    "difficulty": "Advanced",
    "status": "future",
    "icon": "grip-lines-vertical",
    "featured": false,
    "demoType": "split-pane",
    "aliases": []
  },
  {
    "slug": "theme-switcher",
    "title": "Theme Switcher",
    "category": "Utilities",
    "description": "Control for light and dark appearance.",
    "difficulty": "Basic",
    "status": "preview",
    "icon": "circle-half-stroke",
    "featured": false,
    "demoType": "theme-switcher",
    "aliases": [
      "dark mode",
      "appearance"
    ]
  },
  {
    "slug": "scroll-spy",
    "title": "Scroll Spy",
    "category": "Utilities",
    "description": "Sync navigation with scroll position.",
    "difficulty": "Intermediate",
    "status": "planned",
    "icon": "location-crosshairs",
    "featured": false,
    "demoType": "scroll-spy",
    "aliases": []
  }
];

  var CATEGORIES = ["Navigation","Marketing","Commerce","Content","Dashboard","Forms","Feedback","Utilities"];

  function bySlug(slug) {
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i].slug === slug) return PATTERNS[i];
    }
    return null;
  }

  function related(slug, limit) {
    var current = bySlug(slug);
    if (!current) return [];
    var list = [];
    for (var i = 0; i < PATTERNS.length; i++) {
      var p = PATTERNS[i];
      if (p.slug === slug) continue;
      if (p.category === current.category) list.push(p);
    }
    return list.slice(0, limit || 4);
  }

  function neighbors(slug) {
    var idx = -1;
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i].slug === slug) { idx = i; break; }
    }
    if (idx < 0) return { prev: null, next: null };
    return {
      prev: idx > 0 ? PATTERNS[idx - 1] : null,
      next: idx < PATTERNS.length - 1 ? PATTERNS[idx + 1] : null
    };
  }

  function counts() {
    var c = { ready: 0, preview: 0, planned: 0, future: 0 };
    for (var i = 0; i < PATTERNS.length; i++) {
      var s = PATTERNS[i].status || "planned";
      if (c[s] == null) c[s] = 0;
      c[s]++;
    }
    return c;
  }

  var api = {
    patterns: PATTERNS,
    categories: CATEGORIES,
    bySlug: bySlug,
    related: related,
    neighbors: neighbors,
    counts: counts,
    readyCount: function () { return counts().ready; }
  };

  global.LIM = global.LIM || {};
  global.LIM.data = api;
  global.LIMData = api;
})(typeof window !== "undefined" ? window : globalThis);
