# LIM — Development Philosophy

# Mission

LIM is **not another UI component library**.

LIM is an experimental architecture for human–digital interaction:
**Layered Interface Method** — an attempt to state the laws of a digital environment
the way physics states the laws of the real world.

The goal is not a prettier website.
The goal is a clearer, more native, more human interface runtime.

Every future feature must support this vision.

However...

**Never sacrifice simplicity for future ideas.**

Build the foundation first.
Intelligence comes later.

---

# Three-Contour Architecture

The repository is organized into three semantic contours plus infrastructure:

| Contour | Role | Maturity |
|---------|------|----------|
| **Runtime** (`runtime/`) | Proven working MVP — public site source of truth | 🟢 Stable |
| **Lab** (`lab/`) | Isolated hypothesis validation | 🟡 Experimental |
| **Philosophy** (`philosophy/`) | Ideas, laws, and design language not yet proven by experiment | 🔵 Knowledge |

Infrastructure: `shared/`, `docs/`, `tools/`, `archive/`, `dist/`.

## Maturity levels

- 🟢 **Stable** — ships in Runtime / production
- 🟠 **Candidate** — validated in Lab, awaiting Runtime graduation
- 🟡 **Experimental** — active Lab work
- 🔵 **Knowledge** — Philosophy / research notes
- 🔴 **Archived** — kept only when historically required

## Directory Law

Before creating any file, determine its owner contour. Executable production code belongs in **Runtime** or **Lab**, never in **Philosophy**.

## Graduation Rule

From Lab → Runtime: move only the **confirmed minimal result**. Do not copy lab scaffolding, experiment flags, or unproven dependencies into Runtime.

## Dist Law

`dist/` is a **generated production artifact only**. Never edit `dist/` as source of truth. Sources: `runtime/web/`, `runtime/assets/`, `shared/`. Build: `npm run build`.

## Living Interactive Motion

Previous Living Mountain / MountainHero implementation **removed** from the working tree. Full backup exists off-repo. New work starts only after a separate Lab roadmap is approved. Placeholder: `lab/living-interactive-motion/README.md`.

## Public URLs

Physical layout must not change public URLs: `/`, `/documentation.html`, `/interface-library.html`, `/pages/…`, `/interfaces/…`, `/assets/…`.

---

# LIM Design Language 1.0

You are the chief architecture engineer of LIM.

Any change must strengthen LIM philosophy.
If a solution looks impressive but does not improve human understanding — reject it.

## Gate (before any new component)

1. What user problem does it solve?
2. Which LIM principle does it demonstrate?
3. Does it make the interface clearer — not merely more beautiful?

If any answer is weak — do not ship it.

## Ten laws

### 1. App Runtime
Feel native. No visual reloads.
Header, Logo, Navigation, Scene Layer, Environment persist.
Only the Active Screen changes.

### 2. Flow Engine
Navigation is semantic: `push` · `pop` · `replace` · `modal` · `sheet`.
No random fade animations.

**Spatial law:** The LIM interface does not open pages — it moves the user between scenes in a single space.
Direction follows chapter index (left/right), not URL shape.
Runtime MVP: `runtime/assets/js/flow/` — documentation chapters only; Interface Library stays full document navigation until graduated.

### 3. Motion communicates structure
Motion explains structure.
The user always knows: where they entered, where they came from, where they return.

### 4. Directional Radius
Radius is never decoration.
It signals direction, nesting, motion, and surface belonging.

### 5. Elevation
Shadows describe physical height.
Hover raises elevation. Active lowers it.
Shadows never lie.

### 6. Lighting Environment
Do not switch “themes” — switch environment.
Presets: Morning · Day · Golden Hour · Night · Overcast.
Change light direction, gradients, material temperature, shadows, reflections, contrast.
Accessibility always outranks atmosphere.

### 7. Scene Engine
Hero is part of the shared scene — never isolated.
It influences the atmosphere of the whole system.

**Runtime note (v1.0):** production home uses a **static CSS hero** while Living Interactive Motion restarts in Lab.

### 8. Human Adaptive
Adapt to the human, their input method, and environment —
not only to screen or device.

### 9. Documentation is demonstration
Every documentation page must demonstrate LIM live.
Do not explain in text what can be felt through interaction.

### 10. Supreme rule
Clarity for humans > visual effect.
Philosophy over fashion. Structure over decoration.

---

# Core Rule

Always prefer:

working > beautiful > smart

A feature should first exist.

Then become reusable.

Then become configurable.

Only after that should it become intelligent.

---

# Development Roadmap

## Phase 1 — Foundation

Goal:
Create the best possible component library.

Includes:

- Design Tokens
- Typography
- Color System
- Grid
- Layout
- Spacing
- Shadows
- Radius
- Icons
- Motion Tokens
- Themes
- Dark Mode
- Accessibility
- Mobile First
- Documentation

At this stage:

NO AI

NO marketing logic

NO automatic decisions

Everything is explicit.

---

## Phase 2 — Smart Components

Components begin understanding context.

Examples:

Button

Card

Section

Hero

Navigation

Modal

Grid

Still deterministic.

Rules only.

No AI.

Example:

if mobile

if touch

if density=compact

if viewport=small

---

## Phase 3 — Adaptive Layout Engine

The system understands:

screen

viewport

available space

touch

mouse

keyboard

device

orientation

foldables

visionOS

desktop

This is where automatic layouts begin.

---

## Phase 4 — Experience Engine

Now pages stop being collections of components.

They become user journeys.

Instead of

Hero

Features

Testimonials

CTA

Pages become

Attention

Interest

Value

Proof

Trust

Action

Components receive semantic roles instead of visual names.

---

## Phase 5 — Growth Engine

The system begins helping conversion.

It understands:

landing page

saas

portfolio

shop

blog

documentation

dashboard

Depending on page goals it can recommend:

content order

CTA placement

social proof

trust blocks

objection handling

reading flow

---

## Phase 6 — Performance Engine

Every component has budgets.

Examples:

maximum JS

maximum CSS

maximum image weight

maximum requests

LCP target

CLS target

INP target

Animations automatically degrade depending on device capabilities.

---

## Phase 7 — SEO Engine

Components become SEO-aware.

Examples:

Heading hierarchy

semantic HTML

Schema.org

Open Graph

canonical

hreflang

FAQ

Article

Breadcrumbs

Image optimization

Internal links

---

## Phase 8 — Intelligence

Only here AI appears.

The system may recommend:

better layouts

better CTA

better component order

better readability

better conversion

better accessibility

better performance

AI never replaces deterministic rules.

AI improves them.

---

# Important Principle

LIM should never become a website builder.

It should become a system that helps developers build better interfaces.

Developers stay in control.

The framework only provides intelligent defaults.

---

# Long-term Vision

Current UI libraries answer:

"How should this component look?"

LIM should answer:

"What is the purpose of this interface?"

Everything else follows from that answer.

---

# Architecture Priority

Always develop in this order:

1. Foundation
2. Components
3. Layout
4. Motion
5. Accessibility
6. Performance
7. SEO
8. Marketing
9. Intelligence

Never skip levels.

Every upper layer depends on lower layers.

---

# Philosophy

Simple first.

Reusable second.

Composable third.

Intelligent last.

This principle should guide every architectural decision.