# Deployment Guide — juanma.dev

## Architecture

Static Astro build output (`dist/`) served by Cloudflare Workers static assets.

- `wrangler.jsonc`: `assets.directory: ./dist`, `not_found_handling: "404-page"`, `workers_dev: true`, `preview_urls: true`.
- No Astro adapter, Worker entrypoint, or SSR.
- `public/_headers`: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame protection, immutable asset caching.

## Commands

| Command | Purpose |
|---|---|
| `bun run build:node` | Production build (Node 26) |
| `bun run deploy:dry-run` | Validate Wrangler config and asset set |
| `bun run deploy:preview` | Upload a Worker version for preview URL |
| `bun run deploy` | Production deploy (requires Cloudflare auth) |
| `bun run cf:dev` | Local Cloudflare runtime preview |

Authentication: `wrangler login` or `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`.

## Preview validation (executed 2026-11-30)

A real preview deployment was performed with Wrangler's temporary unauthenticated preview account because no Cloudflare credentials are configured in this environment:

- Worker: `juanma-dev-portfolio`
- Preview URL: `https://juanma-dev-portfolio.married-keyboard.workers.dev`
- Version ID: `fd958cfe-690c-4d27-a05d-1d0914975309`
- Assets uploaded: 97

Smoke script: `PREVIEW_URL=<url> PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=$(command -v chromium) node scripts/preview-smoke.mjs`

Result: **9/9 checks passed**

1. Root redirects to `/en/` with JavaScript (default locale).
2. Root redirects to `/es/` for an `es-MX` browser locale.
3. Stored `localStorage` locale preference is honored over browser language.
4. Meta-refresh fallback works with JavaScript disabled.
5. Security headers applied (`Content-Security-Policy`, `X-Content-Type-Options`).
6. Hashed `/_astro/*` assets served with `Cache-Control: immutable`.
7. Custom 404 page served with HTTP 404.
8. `sitemap.xml` (localized hreflang alternates) and `robots.txt` served.
9. Spanish pages serve localized content and correct `lang`.

The temporary preview URL is ephemeral; it validates behavior, not permanence.

## Production smoke-test checklist

Run before and after any production deployment:

### Pre-deploy

- [ ] `bun install --frozen-lockfile` succeeds.
- [ ] `bun run format:check`, `lint`, `check`, `test` pass.
- [ ] `bun run build:node` and `bun run build:bun` succeed.
- [ ] `bun run test:e2e` passes (34 tests, including axe scans).
- [ ] `bun run deploy:dry-run` reports the expected asset set.
- [ ] `PUBLIC_SITE_URL` matches the intended canonical host.
- [ ] External links (LinkedIn, GitHub, project demos) return 200.
- [ ] CV PDF downloads (`/cv/*.pdf`) resolve from the production origin.
- [ ] Privacy review (`docs/PRIVACY_REVIEW.md`) has no open critical items.
- [ ] No deferred features were added without approval.

### Post-deploy

- [ ] `/` redirects to `/en/` and honors stored/browser language.
- [ ] `/en/` and `/es/` return 200 with correct `<html lang>` and canonical.
- [ ] `hreflang` alternates present on every localized page.
- [ ] `/sitemap.xml` and `/robots.txt` return 200 and reference the production host.
- [ ] Unknown URL returns HTTP 404 with the custom page.
- [ ] `Content-Security-Policy` and `X-Content-Type-Options` headers present.
- [ ] `/_astro/*` and `/fonts/*` return immutable cache headers.
- [ ] Open Graph image loads and has 1200×630 dimensions.
- [ ] CV PDF downloads, LinkedIn, GitHub, and project links work from the production origin.
- [ ] Mobile viewport (320px) has no horizontal overflow.
- [ ] Language switcher preserves the current page path.

## CI/CD

- `.github/workflows/ci.yml`: quality job (format, lint, check, unit, Node build, Bun smoke) + E2E job.
- `.github/workflows/deploy.yml`: gated by repository variable `DEPLOY_ENABLED=true`; requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets; runs only after CI on `main`.

## Domain cutover

`PUBLIC_SITE_URL` defaults to the verified production URL `https://juanmadev.vercel.app`. `juanma.dev` is not configured — ownership/DNS access is unresolved.

1. Verify domain ownership and DNS access.
2. Add a `custom_domain` route to `wrangler.jsonc`.
3. Set `PUBLIC_SITE_URL` to the confirmed production URL.
4. Rebuild; verify canonical, hreflang, sitemap, and robots.
5. Add redirects from the old host; test TLS/DNS propagation.
