/* pattern-content.js — documentation bodies for Ready LIM patterns */
(function (global) {
  var CONTENT = {
  "header": {
    "definition": "Site-wide top bar with brand, primary navigation, and one dominant action.",
    "anatomy": [
      "Brand — logo and product name, always linked home",
      "Primary navigation — 4–7 top-level destinations",
      "Utility navigation — secondary helpers when needed",
      "Primary action — single dominant CTA",
      "Mobile trigger — opens the drawer on small viewports",
      "Active state — current page marked beyond color alone",
      "Container — full-width bar with constrained inner content",
      "Safe spacing — 64–80px height and 44×44 touch targets"
    ],
    "variants": [
      "Default sticky-capable header",
      "Header with utility links",
      "Compact marketing header"
    ],
    "states": [
      "Default",
      "Hover / focus on links",
      "Active page",
      "Mobile drawer open",
      "Scrolled (optional sticky)"
    ],
    "useWhen": [
      "The site needs persistent global navigation",
      "Primary sections must be reachable from every page",
      "There is one main call-to-action",
      "Brand must keep a stable position"
    ],
    "avoidWhen": [
      "The screen is a focused flow without global navigation",
      "The header consumes too much vertical space",
      "All actions compete with equal visual weight",
      "The menu has too many items without grouping"
    ],
    "rules": [
      "Keep 4–7 primary desktop items",
      "Use one dominant action",
      "Target 64–80px height",
      "Touch targets at least 44×44px",
      "Mark the active section with more than color",
      "Mobile navigation must not depend on hover",
      "Use sticky only when it clearly helps orientation"
    ],
    "responsive": [
      "Desktop shows full nav and CTA",
      "Tablet collapses primary links into the drawer while keeping CTA when space allows",
      "Mobile uses a menu button and accessible drawer"
    ],
    "a11y": [
      "Use semantic <header>",
      "Wrap links in <nav aria-label=\"Primary\">",
      "Menu button uses aria-expanded and aria-controls",
      "Escape closes the drawer and returns focus",
      "Focus is visible and not trapped incorrectly",
      "Tab order stays logical",
      "Support 200% zoom and prefers-reduced-motion",
      "Maintain sufficient contrast",
      "Active page uses aria-current=\"page\""
    ],
    "motion": [
      "Drawer fades and slides in 200–320ms",
      "Hover and focus states stay subtle",
      "No decorative parallax or glow",
      "Respect prefers-reduced-motion"
    ],
    "aiPrompt": "Create a responsive website header following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- one dominant primary action;\n- 4–7 primary navigation items;\n- semantic header and nav landmarks;\n- accessible mobile drawer;\n- visible keyboard focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- no decorative motion;\n- no excessive glassmorphism;\n- no dependency on hover;\n- HTML, CSS and vanilla JavaScript."
  },
  "mega-menu": {
    "definition": "Multi-column navigation panel for deep information architecture.",
    "anatomy": [
      "Mega Menu container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Mega Menu",
      "Compact Mega Menu"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Use for complex product catalogs and multi-section sites.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Mega Menu interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "sidebar": {
    "definition": "Persistent vertical navigation for apps and documentation.",
    "anatomy": [
      "Sidebar container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Sidebar",
      "Compact Sidebar"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Keep groups short and mark the current item clearly.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Sidebar interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "breadcrumbs": {
    "definition": "Hierarchical path showing location in the site tree.",
    "anatomy": [
      "Breadcrumbs container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Breadcrumbs",
      "Compact Breadcrumbs"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Use for deep hierarchies; avoid on flat sites.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Breadcrumbs interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "pagination": {
    "definition": "Paged controls for long result sets.",
    "anatomy": [
      "Pagination container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Pagination",
      "Compact Pagination"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Always expose current page and total context.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Pagination interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "tabs": {
    "definition": "In-page section switcher with one active panel.",
    "anatomy": [
      "Tabs container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Tabs",
      "Compact Tabs"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Do not use tabs for primary site navigation.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Tabs interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "search-bar": {
    "definition": "Primary query field for discovery.",
    "anatomy": [
      "Search Bar container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Search Bar",
      "Compact Search Bar"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Support keyboard submit and a clear accessible label.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Search Bar interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "hero": {
    "definition": "Dominant first viewport with message and CTA.",
    "anatomy": [
      "Hero container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Hero",
      "Compact Hero"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "One headline, one support line, one primary action.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Hero interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "feature-grid": {
    "definition": "Modular grid of capabilities.",
    "anatomy": [
      "Feature Grid container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Feature Grid",
      "Compact Feature Grid"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Equal visual weight; avoid dense paragraphs.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Feature Grid interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "pricing": {
    "definition": "Plan comparison oriented to conversion.",
    "anatomy": [
      "Pricing container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Pricing",
      "Compact Pricing"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Highlight one recommended plan without noise.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Pricing interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "faq": {
    "definition": "Expandable answers to common questions.",
    "anatomy": [
      "Faq container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Faq",
      "Compact Faq"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "One open section at a time is often clearer.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Faq interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "cta": {
    "definition": "Focused conversion block with one next step.",
    "anatomy": [
      "Cta container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Cta",
      "Compact Cta"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Avoid competing buttons of equal weight.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Cta interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "product-card": {
    "definition": "Compact product summary with media, price, and action.",
    "anatomy": [
      "Product Card container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Product Card",
      "Compact Product Card"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Keep actions obvious and prices scannable.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Product Card interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "cart": {
    "definition": "Editable basket before checkout.",
    "anatomy": [
      "Cart container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Cart",
      "Compact Cart"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Show line totals and an obvious checkout path.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Cart interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "checkout": {
    "definition": "Purchase flow toward payment confirmation.",
    "anatomy": [
      "Checkout container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Checkout",
      "Compact Checkout"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Reduce distraction; expose progress.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Checkout interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "article": {
    "definition": "Long-form editorial layout with reading rhythm.",
    "anatomy": [
      "Article container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Article",
      "Compact Article"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Prioritize measure, hierarchy, and quiet chrome.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Article interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "documentation": {
    "definition": "Structured reference with nav and sections.",
    "anatomy": [
      "Documentation container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Documentation",
      "Compact Documentation"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Pair sidebar navigation with on-page anchors.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Documentation interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "code-block": {
    "definition": "Code presentation with copy action.",
    "anatomy": [
      "Code Block container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Code Block",
      "Compact Code Block"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Preserve whitespace and keyboard-accessible copy.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Code Block interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "input": {
    "definition": "Labeled single-line text field with helper and error states.",
    "anatomy": [
      "Input container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Input",
      "Compact Input"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Associate label, hint, and errors with aria.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Input interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "checkbox": {
    "definition": "Binary or multi-select option control.",
    "anatomy": [
      "Checkbox container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Checkbox",
      "Compact Checkbox"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Use a fieldset/legend for groups.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Checkbox interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "select": {
    "definition": "Dropdown choice from a predefined list.",
    "anatomy": [
      "Select container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Select",
      "Compact Select"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Prefer native select unless custom UX is required.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Select interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "uploader": {
    "definition": "File selection with progress feedback.",
    "anatomy": [
      "Uploader container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Uploader",
      "Compact Uploader"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Support keyboard and announce status changes.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Uploader interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "toast": {
    "definition": "Brief ephemeral confirmation at the edge.",
    "anatomy": [
      "Toast container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Toast",
      "Compact Toast"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Do not put critical errors only in toasts.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Toast interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "modal": {
    "definition": "Blocking overlay for critical tasks.",
    "anatomy": [
      "Modal container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Modal",
      "Compact Modal"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Trap focus while open; restore on close.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Modal interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "tooltip": {
    "definition": "Short contextual hint on hover or focus.",
    "anatomy": [
      "Tooltip container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Tooltip",
      "Compact Tooltip"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Never place essential information only in a tooltip.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Tooltip interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "empty-state": {
    "definition": "Helpful composition when there is no data.",
    "anatomy": [
      "Empty State container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Empty State",
      "Compact Empty State"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Explain why it is empty and offer a next step.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Empty State interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "accordion": {
    "definition": "Stacked expandable sections for dense content.",
    "anatomy": [
      "Accordion container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Accordion",
      "Compact Accordion"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Ensure each summary is a real button-like control.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Accordion interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "calendar": {
    "definition": "Month grid for events or availability.",
    "anatomy": [
      "Calendar container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Calendar",
      "Compact Calendar"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Expose selected date to assistive tech.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Calendar interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "cookie-banner": {
    "definition": "Consent and preference capture.",
    "anatomy": [
      "Cookie Banner container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Cookie Banner",
      "Compact Cookie Banner"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Do not block the entire product without necessity.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Cookie Banner interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  },
  "theme-switcher": {
    "definition": "Control for light and dark appearance.",
    "anatomy": [
      "Theme Switcher container",
      "Primary content",
      "Supporting text",
      "Interactive control",
      "State feedback",
      "Spacing rhythm"
    ],
    "variants": [
      "Default Theme Switcher",
      "Compact Theme Switcher"
    ],
    "states": [
      "Default",
      "Hover / focus",
      "Active / selected",
      "Disabled / empty"
    ],
    "useWhen": [
      "Persist preference and respect system setting.",
      "The pattern matches user expectations for this task"
    ],
    "avoidWhen": [
      "A simpler control already solves the need",
      "The pattern adds chrome without clarity"
    ],
    "rules": [
      "Keep hierarchy calm and singular in purpose",
      "Prefer one accent action",
      "Support keyboard and visible focus",
      "Work in light and dark themes"
    ],
    "responsive": [
      "Adapt density before inventing a new pattern",
      "Preserve touch targets at 44px"
    ],
    "a11y": [
      "Use semantic elements",
      "Name interactive controls",
      "Do not rely on color alone",
      "Support reduced motion"
    ],
    "motion": [
      "Use short opacity/transform transitions",
      "Avoid decorative motion"
    ],
    "aiPrompt": "Create a Theme Switcher interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript."
  }
};
  global.LIM = global.LIM || {};
  global.LIM.patternContent = CONTENT;
  global.LIMPatternContent = CONTENT;
})(typeof window !== "undefined" ? window : globalThis);

