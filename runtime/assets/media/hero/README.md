# Runtime Hero Media

Здесь находятся только **оптимизированные production** assets для hero главной страницы.

Master-файлы, PSD и исходники высокой детализации в Runtime **не хранить**.

## Environment layers — responsive production set

```text
runtime/assets/media/hero/
├── mountain_day-layer-mobile.webp
├── mountain_day-layer-tablet.webp
├── mountain_day-layer-desktop.webp
├── mountain_night-layer-mobile.webp
├── mountain_night-layer-tablet.webp
└── mountain_night-layer-desktop.webp
```

Прозрачный альфа-канал. Небо рисуется Canvas в `runtime/assets/js/hero/`.

### Legacy fallback (не production)

| File | Size | Status |
|------|------|--------|
| `mountain_day-layer.webp` | ~5.85 MB | Legacy master — fallback only |
| `mountain_night-layer.webp` | ~4.15 MB | Legacy master — fallback only |

Используются только если responsive/desktop production-файлы ещё не добавлены. Удалить из Runtime после появления оптимизированного набора.

### Asset budgets

| Tier | Target | validate:mvp warn above |
|------|--------|-------------------------|
| mobile | ≤ 350 KB | 500 KB |
| tablet | ≤ 650 KB | 900 KB |
| desktop | ≤ 1.2 MB | 1.5 MB |

### Recommended export dimensions

| Tier | Max width | Approx height (aspect 3276∶3725) |
|------|-----------|----------------------------------|
| mobile | 900 px | 1024 px |
| tablet | 1800 px | 2047 px |
| desktop | 2600 px | 2957 px |

### Breakpoints

| Viewport class | Range |
|----------------|-------|
| mobile | ≤ 767 px |
| tablet | 768–1279 px |
| desktop | ≥ 1280 px |

### Fallback chain (runtime)

Для каждой темы (`day` / `night`) `hero-landscape.js` → `getLandscapeSource(theme, viewportClass)`:

1. **mobile** → `*-mobile.webp` → `*-desktop.webp` → `*-layer.webp` (legacy)
2. **tablet** → `*-tablet.webp` → `*-desktop.webp` → `*-layer.webp`
3. **desktop** → `*-desktop.webp` → `*-layer.webp`

При ошибке загрузки — следующий tier. Broken image не показывается.

### Loading strategy

1. Inline `<head>` — `lim-theme` + один `preload` для активной темы и текущего viewport.
2. `getLandscapeSource()` — единый source map путей.
3. Активная тема: `fetchpriority="high"`, `decode()` перед показом.
4. Неактивная тема: idle + `fetchpriority="low"`, тот же viewport tier.
5. Смена breakpoint — `matchMedia` (не resize), decode нового варианта, swap без пустого кадра.

### Cache recommendation (production)

Файлы **не версионированы**:

```http
Cache-Control: public, max-age=604800
```

После content-hash в build:

```http
Cache-Control: public, max-age=31536000, immutable
```

См. `runtime/web/.htaccess`.

## Slide carousel (optional)

### Source directory

`runtime/assets/media/hero/slides/`

### Production directory

`dist/assets/media/hero/slides/`

### Public URL

`/assets/media/hero/slides/<filename>`

### Allowed formats

- WebP
- AVIF
- оптимизированный JPEG/PNG только при необходимости

### Not allowed

- PSD
- Blender
- ComfyUI workflows
- master originals
- layer experiments
- Living Mountain assets

### Expected files

See `runtime/assets/js/home-hero.config.js` for the canonical slide list and filenames.
