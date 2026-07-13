# LIM — SEO MVP Notes

Production origin: `https://design.iprompter.ru`

## What ships in MVP

- Unique `<title>` and meta description (via `data-i18n` where wired)
- Canonical HTTPS URLs
- Open Graph + Twitter card basics on key pages
- `robots.txt` + `sitemap.xml`
- Favicon SVG
- `html[lang]` updated by the language switcher

## Locale URLs (limitation)

EN/RU share the **same URL**. Language is stored in `localStorage` and applied with JavaScript.

Therefore MVP does **not** emit separate hreflang alternate URLs (they would be false).

Planned post-MVP:

- `/en/...` and `/ru/...` routes (or `?lang=` with crawlable variants)
- true `hreflang` alternates
- server-negotiated `Content-Language` if Beget/nginx allows

Until then, search engines primarily see the default HTML language (`en` in source) and client-side updates after load.
