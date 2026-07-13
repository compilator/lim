# LIM Performance / Build Size Report

Generated: 2026-07-13T08:11:06.030Z

## Bundle sizes (from `dist/`)

| Asset group | Size |
|-------------|------|
| Total dist | 2434.2 KB |
| CSS | 127.7 KB |
| JS (docs modules) | 438.5 KB |
| i18n JSON | 118.6 KB |
| Media | 1.3 KB |
| Vendor (Font Awesome) | 312.4 KB |

## Lighthouse

Automated Lighthouse requires Chrome on the runner. Run locally after `npm run build` + static server:

```bash
npx serve dist -p 4173
npx lighthouse http://localhost:4173/ --view --preset=desktop
npx lighthouse http://localhost:4173/ --view --form-factor=mobile
```

Or: `npm run lighthouse` (skips gracefully if Chrome/Lighthouse unavailable).

### Targets (acceptance)

| | Performance | Accessibility | Best Practices | SEO |
|--|-------------|---------------|----------------|-----|
| Desktop | ≥ 99 | 100 | 100 | 100 |
| Mobile | ≥ 95 | 100 | 100 | 100 |

**Honesty note:** scores must be measured on the deployed HTTPS origin or a local production build. This report records sizes; live Lighthouse numbers should be pasted after measurement.

## Optimizations shipped in MVP

- Static Runtime hero (CSS scene — no Living Mountain bundle)
- Locale JSON loaded on demand (current language + EN for prompts)
- Catalog localization fetched for library/detail only
- Pattern demos loaded per page, not all 177 on home
- Lab and Philosophy excluded from production dist/
- Legacy spatial HTML / PSD / originals excluded from dist
- .htaccess cache hints for Beget

## Known weight drivers

- Font Awesome vendor package (largest CSS/font weight)
- 177 interface HTML shells + premium content JS
- Dual-language chapter HTML bodies
