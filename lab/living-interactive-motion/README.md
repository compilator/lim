# Living Interactive Motion

## Status

**Iteration 1 — Environment Hero (Runtime candidate)**

Первая гипотеза проверяется в Runtime как заменяемый модуль поверх существующего `home-hero`.

## Hypothesis

> Можно ли получить ощущение «живого интерфейса», используя всего две картинки с прозрачным альфа-каналом и лёгкое процедурное небо на Canvas?

## Iteration 1 — Environment Layer

| Layer | Technology | Day | Night |
|-------|------------|-----|-------|
| Sky | Canvas 2D | Soft clouds, slow drift | Stars, moon, twinkle |
| Mountains | WebP alpha | `mountain_day-layer.webp` | `mountain_night-layer.webp` |

### Module paths (Runtime)

```
runtime/assets/js/hero/
  hero.js
  hero-sky-day.js
  hero-sky-night.js
  hero-theme.js
runtime/assets/css/hero.css
runtime/assets/media/hero/
  mountain_day-layer.webp
  mountain_night-layer.webp
```

### API

```javascript
Hero.init()
Hero.setTheme("day")
Hero.setTheme("night")
Hero.destroy()
```

### Constraints (this iteration)

- Vanilla JS, Canvas 2D only — no Three.js, WebGL, Pixi, React, GSAP
- `prefers-reduced-motion` → static sky, no animation
- Canvas unavailable → CSS scene fallback + mountains if images load
- Does not replace `home-hero` content layer — mounts inside `.home-hero__scene`

## Context

Предыдущая реализация Living Mountain удалена из рабочего репозитория после серии исследований, которые не были доведены до подтверждённого Runtime-решения.

Полная резервная копия предыдущих наработок хранится отдельно от репозитория.

## Graduation criteria (Lab → Runtime)

1. Плавная работа на Mac, Windows, iPhone, Android
2. Theme switch с crossfade обоих слоёв
3. Graceful degradation без Canvas
4. Минимальная нагрузка — ощущение живой среды, не заставки

## Decision

Archived previous implementation / Restart from clean architecture — **Iteration 1 ships as replaceable Runtime module.**
