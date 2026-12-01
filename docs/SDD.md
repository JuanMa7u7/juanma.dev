# Software Design Document — juanma.dev MVP

## 1. Architecture overview

The site is a fully static Astro 7 application generated at the repository root. Astro components render all UI; no React component is hydrated in MVP. Content is separated into typed data, structured case-study collections, and UI translations.

```
src/
├── components/astro/    reusable static UI
├── layouts/             BaseLayout and PageLayout
├── views/               page composition (locale-agnostic)
├── pages/               thin EN/ES route wrappers
├── content/projects/    localized MDX case studies
├── content.config.ts    Zod schemas for content collections
├── i18n/                config, translations, locale utilities
├── data/                site/profile/experience/skills/education/AI data
├── lib/                 schemas, SEO, content helpers, formatting
├── styles/              tokens, fonts, global CSS
├── assets/              optimized images
└── types/               shared types
cv/                      CV source Markdown (en/es)
scripts/                 CV PDF generator, asset generator, preview smoke test
public/
├── cv/                  generated CV PDFs (EN/ES)
├── fonts/               self-hosted DOS WOFF2 + license
├── og/                  localized EN/ES OG images
├── favicon.svg, apple-touch-icon.png
└── _headers             Cloudflare security/cache headers
tests/
├── unit/                Vitest
└── e2e/                 Playwright + axe
```

## 2. Routing

| Route | Purpose |
|---|---|
| `/` | Locale redirect |
| `/en/`, `/es/` | Home |
| `/en/about/`, `/es/about/` | About |
| `/en/experience/`, `/es/experience/` | Experience |
| `/en/projects/`, `/es/projects/` | Project listing |
| `/en/projects/[slug]/`, `/es/projects/[slug]/` | Case study |
| `/en/skills/`, `/es/skills/` | Skills |
| `/en/ai/`, `/es/ai/` | AI Engineering |
| `/en/education/`, `/es/education/` | Education |
| `/en/resume/`, `/es/resume/` | Resume |
| `/en/contact/`, `/es/contact/` | Contact |
| `/404.html` | Custom not-found (English copy with localized language links) |
| `/robots.txt` | Generated from `Astro.site` |
| `/sitemap-index.xml` | Localized sitemap |

Astro i18n uses `prefixDefaultLocale: true` with locales `en` and `es`. Route files are thin wrappers around shared views; no page components are duplicated per language.

## 3. Content architecture

### Separation of concerns

- `src/data/site.ts`: global configuration, contact/social URLs, localized resume PDF URLs, localized OG image paths, localized role/location, availability.
- `cv/CV.md` and `cv/CV.es.md`: English and Spanish CV sources, rendered to `public/cv/*.pdf` by `scripts/generate-cv.mjs` (`bun run cv:build`).
- `src/data/profile.ts`: professional positioning, summary, and localized background/philosophy/interests/direction copy.
- `src/data/experience.ts`: verified employment history with localized roles, periods, locations, and bullets.
- `src/data/skills.ts`: skill categories with localized names, descriptions, and item labels; evidence tier (`established` or `developing`).
- `src/data/education.ts`: degree, certificates, languages.
- `src/data/ai.ts`: three AI evidence tiers with localized titles, descriptions, and item labels.
- `src/content/projects/{en,es}/*.mdx`: structured case studies plus optional narrative.
- `src/i18n/ui.ts`: UI strings only.
- `src/lib/schemas.ts`: Zod schemas shared by collections and unit tests.

Presentation components receive typed props and never read files or dictionaries directly.

### Project schema

Required:

```ts
title, description, slug, locale, translationKey,
role, period, category, technologies[], featured, order
```

Optional, only when verified:

```ts
problem?, solution?, architecture?[],
challenges?[{title, description}], outcomes?[],
confidential?, demoUrl?, repositoryUrl?, cover?, coverAlt?
```

`category` is `professional` or `personal`. `slug` is URL-safe and identical across locales. Zod validates required fields, URL formats, and slug pattern. Unit tests validate EN/ES parity and unique slugs/translation keys.

## 4. Internationalization

- `src/i18n/config.ts` defines `Locale = 'en' | 'es'`, URL prefixes, and language metadata.
- `src/i18n/ui.ts` contains a typed `Record<Locale, Dict>` dictionary.
- `useTranslations(locale)` returns a typed `t(key)` function.
- `localizePath(locale, path)` builds `/en/.../` or `/es/.../` paths.
- `switchLocalePath(locale, currentPath)` replaces the locale prefix.
- Unit tests enforce key parity between locales.
- `hreflang` is emitted for `en`, `es`, and `x-default`; `og:locale` uses `en_US` and `es_MX`.

### Root locale detection

`src/pages/index.astro` emits a static meta refresh to `/en/` plus a tiny inline script. The script:

1. Reads `localStorage.getItem('locale')`.
2. If absent, reads `navigator.language`.
3. Chooses `/es/` only when the language starts with `es`; otherwise `/en/`.
4. Navigates via `location.replace`.
5. Stores the selected locale.

This is tested locally, in Cloudflare preview, and in E2E.

## 5. Design system

### Principles

- Tokens first; components consume tokens, not raw hex values.
- Terminal chrome is used selectively (hero, selected feature panel, status bar).
- Flexible primitives: `Panel`, `Section`, `SectionHeader`, `Timeline`, `FactGrid`, `Prose`, `ProjectCard`.
- No identical container treatment across all pages.

### Tokens

- Background `#10110F`, surface `#151713`, raised surface `#1B1E18`.
- Border `#3A4035`, text `#E8EBE2`, muted `#C5C7BD`.
- Primary accent `#B6FF78`, secondary accent `#FFB454`.
- Focus ring uses primary accent with 2px offset.
- Spacing, type, borders, and motion are CSS variables in `tokens.css`.

### Typography

- IBM DOS VGA 9×16: display headings, section labels, nav, buttons, badges.
- IBM Plex Mono: metadata, badges, status bars, code.
- IBM Plex Sans: long-form prose.
- DOS font subset to Latin WOFF2; Plex self-hosted via Fontsource.
- `font-display: swap`; explicit fallback stacks; critical faces preloaded.

### Accessibility

- Semantic landmarks, one `h1`, logical heading order.
- Skip link, `aria-current`, labeled controls, 44px touch targets.
- WCAG AA contrast for all text/UI tokens.
- `prefers-reduced-motion` disables transitions and decorative motion.
- Mobile navigation is a native `<details>` element and works without JavaScript.
- Axe scans cover key pages in both locales.

## 6. SEO

- `src/components/astro/SEO.astro` emits title, description, canonical, alternates, Open Graph, and Twitter metadata.
- `src/lib/seo.ts` builds absolute URLs and alternate maps from `Astro.site`.
- `JsonLd.astro` serializes structured data.
- Structured data:
  - Home/About: `Person` + `WebSite` (+ `ProfilePage` on About).
  - Inner pages: `BreadcrumbList`.
  - Projects: `CreativeWork`.
  - Resume: `ProfilePage`/`Resume`.
  - Contact: `ContactPage`.
- Sitemap is generated by `src/pages/sitemap.xml.ts` using `src/lib/sitemap.ts`, which emits localized `xhtml:link` alternates and excludes the root redirect/404. The `@astrojs/sitemap` integration was rejected because it assumes unprefixed default-locale URLs, conflicting with `/en/` prefixing.
- `src/pages/robots.txt.ts` emits `Allow: /` and the sitemap URL.

## 7. Performance

- Static HTML; no hydrated framework components.
- Astro image optimization with explicit dimensions and responsive `srcset`.
- Hero image eager/priority; other images lazy.
- Fonts self-hosted and subset; only critical faces preloaded.
- No third-party scripts.
- Lighthouse measured locally against 90/95/95/95 targets; actual scores reported.

## 8. Security and privacy

- No backend, forms, cookies, analytics, or tracking.
- External links use `rel="noopener noreferrer"` when `target="_blank"`.
- `public/_headers` provides CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame protection, and asset cache headers.
- Public contact is limited to professional channels.
- Commercial content is reviewed per `docs/PRIVACY_REVIEW.md`.

## 9. Testing strategy

### Unit (Vitest, Node environment)

- i18n key parity, interpolation, locale path helpers.
- Content schema valid/invalid fixtures, URL validation, slug/translation uniqueness.
- SEO helpers and JSON-LD basics.
- Data integrity: localized fields non-empty, featured project count, no personal identifiers in public data.
- Formatting helpers.

### E2E (Playwright + axe)

Playwright runs against `wrangler dev` serving `dist/` (the same static-asset runtime as production), not `astro preview`, because `astro preview` daemonizes in this Astro version and exits its parent process.

- Home EN/ES, root redirect, navigation, language switch path preservation.
- Projects listing → detail; resume download link.
- Mobile `<details>` navigation and overflow checks at 320/375/768/1024/1440.
- Keyboard skip link, nav, language switcher, focus visibility.
- Contact/resume links, 404, reduced-motion behavior.
- Axe critical/serious violation scans.

### Manual gates

- Rendered-page privacy review.
- Commercial asset publication review.
- Lighthouse measurement.
- Cloudflare preview locale/root-redirect behavior.
- Production smoke-test checklist.

## 10. Deployment

- Static build output `dist/`.
- `wrangler.jsonc` serves `./dist` with `not_found_handling: "404-page"`, `workers_dev: true`, and `preview_urls: true`.
- No Astro adapter, Worker script, or SSR.
- Build scripts invoke Node 26 explicitly; `bun --bun` is only used for intentional Bun smoke tests.
- Deployment validation includes a real Cloudflare preview deployment and a production smoke-test checklist; dry-run alone is insufficient.
- Domain cutover requires verified ownership/DNS, `PUBLIC_SITE_URL` update, rebuild, canonical/hreflang/sitemap verification, redirects, and TLS/DNS testing.

## 11. Runtime matrix

| Command | Runtime |
|---|---|
| `bun install --frozen-lockfile` | Bun 1.4.4 |
| `bun run build:node` | Node 26.13.1 via explicit `node` |
| `bun run build:bun` | Bun via `bun --bun` |
| `bun run check` | Node via explicit `node` |
| `bun run lint` | Node via explicit `node` |
| `bun run test` | Node via explicit `node` |
| `bun run test:e2e` | Node via explicit `node` |
| `bun run deploy:dry-run` | Node via explicit `node` |

CLI entrypoints are resolved during implementation and documented; scripts do not rely on implicit shebang runtime selection.
