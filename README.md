# juanma.dev — Portfolio

A production-ready, static, bilingual portfolio for **Juan Ma (Juan Manuel Lafuente Araiza)** — Full Stack Engineer building intelligent software systems.

- **Framework:** Astro 7 (static SSG)
- **Language:** TypeScript 6 strict
- **Styling:** Tailwind CSS 4 + native CSS design tokens
- **Runtime:** Node.js 26 LTS
- **Package manager:** Bun 1.4.4 (exclusive)
- **Deployment target:** Cloudflare Workers static assets

The site is fully static: no backend, database, authentication, or forms. It ships **zero hydrated framework components** in the MVP.

## Requirements

| Tool     | Version                      | Notes                                                |
| -------- | ---------------------------- | ---------------------------------------------------- |
| Node.js  | 26.x (pinned 26.13.1)        | Required runtime for builds, checks, tests, Wrangler |
| Bun      | 1.4.4                        | Exclusive package manager (`bun.lock`)               |
| Chromium | system or Playwright-managed | Needed only for E2E/Lighthouse                       |

```bash
# NixOS example
nix shell nixpkgs#nodejs_26 nixpkgs#bun

# Or with nvm/fnm
nvm install 26.13.1
```

`.nvmrc` and `.node-version` both pin `26.13.1`. `package.json` declares `engines.node >=26 <27` and `packageManager: bun@1.4.4`.

## Commands

All scripts are invoked through Bun, but **Node 26 executes the actual CLIs** explicitly.

| Command                           | Runtime           | Purpose                                                             |
| --------------------------------- | ----------------- | ------------------------------------------------------------------- |
| `bun install --frozen-lockfile`   | Bun               | Dependency installation                                             |
| `bun run dev`                     | Node 26           | Dev server                                                          |
| `bun run build` / `build:node`    | Node 26           | Primary production build                                            |
| `bun run build:bun`               | Bun (`bun --bun`) | Intentional Bun-runtime smoke test                                  |
| `bun run preview`                 | Node 26           | Serve `dist/` locally                                               |
| `bun run cv:build`                | Node 26           | Regenerate the English and Spanish CV PDFs                          |
| `bun run sync`                    | Node 26           | Generate `.astro` types (run before lint/check on a fresh checkout) |
| `bun run check`                   | Node 26           | Astro + TypeScript diagnostics                                      |
| `bun run lint` / `lint:fix`       | Node 26           | ESLint                                                              |
| `bun run format` / `format:check` | Node 26           | Prettier                                                            |
| `bun run test`                    | Node 26           | Vitest unit tests                                                   |
| `bun run test:e2e`                | Node 26           | Build + Playwright E2E                                              |
| `bun run lighthouse`              | Node 26           | Local Lighthouse measurement                                        |
| `bun run verify`                  | Bun/Node          | Format + lint + check + test + build                                |
| `bun run deploy:dry-run`          | Node 26           | Wrangler static-asset validation                                    |
| `bun run deploy:preview`          | Node 26           | Upload a Worker version for preview                                 |
| `bun run deploy`                  | Node 26           | Production deploy (requires Cloudflare auth)                        |

### E2E on NixOS

Playwright's downloaded Chromium may lack system libraries. Use the system Chromium:

```bash
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=$(command -v chromium) bun run test:e2e
```

On CI, `playwright install --with-deps chromium` provides a compatible browser. The same override applies to `bun run cv:build`, which also needs Chromium.

## CV PDFs

The CV is authored as Markdown and rendered to two A4 PDFs with a clean, ATS-friendly layout.

- **Sources:** `cv/CV.md` (English) and `cv/CV.es.md` (Spanish) are the content source of truth. Keep both in sync when the CV changes.
- **Generator:** `scripts/generate-cv.mjs` renders each Markdown file to HTML with `marked`, embeds IBM Plex Sans, and prints to PDF through Playwright's Chromium.
- **Outputs:** `public/cv/juan-manuel-lafuente-araiza-cv-en.pdf` and `public/cv/juan-manuel-lafuente-araiza-cv-es.pdf`, served as static assets and linked from the localized resume/contact pages.

```bash
bun run cv:build
# NixOS / missing Playwright browsers:
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=$(command -v chromium) bun run cv:build
```

Regenerate and commit the PDFs whenever the CV Markdown changes; the site build does not run this step. PDF bytes vary between Chromium runs, so commit the regenerated files rather than diffing them in CI.

## Project structure

```
src/
├── components/astro/    Static UI components
├── components/react/    Reserved for post-launch islands (empty in MVP)
├── layouts/             BaseLayout, PageLayout
├── views/               Locale-agnostic page composition
├── pages/               Thin EN/ES route wrappers + root redirect, 404, robots, sitemap
├── content/projects/    Localized MDX case studies (en/es)
├── content.config.ts    Zod schemas for content collections
├── i18n/                Locale config, typed UI dictionary, path helpers
├── data/                Site/profile/experience/skills/education/AI data
├── lib/                 Schemas, SEO, structured data, content, sitemap helpers
├── styles/              Design tokens, fonts, global CSS
└── assets/              Optimized images, original font, OG source
cv/                      CV source Markdown (en/es) — see “CV PDFs”
scripts/                 CV PDF generator, asset generator, preview smoke test
public/
├── cv/                  Generated CV PDFs (EN/ES)
├── fonts/               Self-hosted DOS WOFF2 subset + license
├── og/                  Localized Open Graph images (EN/ES)
├── favicon.svg, apple-touch-icon.png
└── _headers             Cloudflare security/cache headers
tests/
├── unit/                Vitest
└── e2e/                 Playwright + axe
docs/                    Audit, PRD, SDD, decisions, privacy, roadmap
```

## Content authoring

- **Projects:** add `src/content/projects/en/<slug>.mdx` and `src/content/projects/es/<slug>.mdx` with matching `slug` and `translationKey`.
- **CV:** edit `cv/CV.md` and `cv/CV.es.md`, then run `bun run cv:build` and commit the regenerated PDFs.
- **Professional data:** edit typed files in `src/data/`. Localized fields use `{ en, es }`.
- **UI strings:** edit `src/i18n/ui.ts`; unit tests enforce EN/ES key parity.
- Case-study fields (`problem`, `solution`, `architecture`, `challenges`, `outcomes`) are **optional** — only include verified information. Missing details are tracked in `docs/CONTENT_TODOS.md`.

## Internationalization

- Routes are prefixed: `/en/…` and `/es/…`.
- `/` redirects to `/en/` with a meta-refresh fallback; with JavaScript it honors a stored preference or `navigator.language`.
- Language switcher links preserve the current page and persist the choice.
- Every page emits `hreflang` for `en`, `es`, and `x-default`, plus localized Open Graph metadata.

## Design system

Retro-modern terminal aesthetic built from reusable tokens:

- Phosphor Black `#10110F`, Phosphor Green `#B6FF78`, Amber CRT `#FFB454`, Terminal Gray `#C5C7BD`
- IBM DOS VGA 9×16 (display/labels only), IBM Plex Mono (metadata/code), IBM Plex Sans (prose)
- Terminal chrome is used selectively; most sections use flexible `Panel`, `Section`, `Timeline`, `FactGrid` primitives
- WCAG AA contrast, visible focus, keyboard navigation, reduced-motion support

## Testing

```bash
bun run test          # unit
bun run test:e2e      # E2E + axe accessibility scans
bun run lighthouse    # measured Lighthouse report
```

E2E covers home, navigation, language switching, root redirect (JS and no-JS), projects, resume, contact, 404, responsive overflow, keyboard skip link, and axe scans for critical/serious violations.

## Deployment (Cloudflare Workers)

The build output (`dist/`) is deployed as static assets — no adapter, Worker script, or SSR.

```bash
bun run build:node
bun run deploy:dry-run      # validate configuration
bun run deploy:preview      # upload a Worker version (preview URL)
bun run deploy              # production deploy
```

`wrangler.jsonc` serves `./dist` with `not_found_handling: "404-page"`, `workers_dev: true`, and `preview_urls: true`. `public/_headers` adds CSP, nosniff, referrer policy, permissions policy, frame protection, and asset caching.

After a preview deploy, validate locale detection, headers, caching, 404, and sitemap against the live URL:

```bash
PREVIEW_URL=<preview-url> PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=$(command -v chromium) node scripts/preview-smoke.mjs
```

See `docs/DEPLOYMENT.md` for the executed preview validation and the production smoke-test checklist.

CI (`.github/workflows/ci.yml`) runs formatting, lint, type check, unit tests, Node 26 build, Bun smoke build, and Playwright E2E. The deploy workflow (`.github/workflows/deploy.yml`) is gated behind the `DEPLOY_ENABLED` repository variable and requires `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`.

### Domain cutover

`PUBLIC_SITE_URL` currently defaults to the verified production URL `https://juanmadev.vercel.app`. The domain `juanma.dev` is **not configured** because ownership/DNS access is unresolved. To cut over:

1. Verify domain ownership and DNS access.
2. Add the domain as a Cloudflare custom domain route in `wrangler.jsonc`.
3. Set `PUBLIC_SITE_URL` to the confirmed production URL.
4. Rebuild and verify canonical, hreflang, sitemap, and robots output.
5. Add redirects from the old host and test TLS/DNS propagation.

## Documentation

- `docs/REPOSITORY_AUDIT.md` — legacy repository audit
- `docs/PRD.md` — requirements and acceptance criteria
- `docs/SDD.md` — architecture and design
- `docs/IMPLEMENTATION_PLAN.md` — phased plan and traceability
- `docs/TECH_DECISIONS.md` — ADR-style decisions
- `docs/DEPENDENCY_INVENTORY.md` — dependency purpose and versions
- `docs/CONTENT_TODOS.md` — missing/unresolved content
- `docs/PRIVACY_REVIEW.md` — privacy and confidentiality review
- `docs/ROADMAP.md` — deferred post-launch features
- `docs/DEPLOYMENT.md` — preview validation and production smoke checklist

## Privacy

Public contact is limited to email, LinkedIn, GitHub, and general location. Phone/WhatsApp and professional ID are intentionally excluded. Commercial project case studies stay high-level pending publication approval — see `docs/PRIVACY_REVIEW.md`.
