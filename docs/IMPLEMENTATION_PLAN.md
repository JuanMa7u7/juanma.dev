# Implementation Plan — juanma.dev MVP

This document is the task-level companion to `docs/PRD.md`, `docs/SDD.md`, and `docs/TECH_DECISIONS.md`.

**Status: complete (2026-11-30).** All phases below were executed. Actual validation results are recorded in `docs/DEPLOYMENT.md` and the final report.

## Phase 0 — Repository audit

- [x] Inspect repository structure, git state, dependencies, assets, content, and deployment configuration.
- [x] Extract professional content and translations.
- [x] Verify licenses and external links.
- [x] Identify privacy and domain risks.
- Deliverable: `docs/REPOSITORY_AUDIT.md`.

## Phase 1 — Architecture and planning

- [x] PRD with MVP scope, requirements, and acceptance criteria.
- [x] SDD with architecture, content model, i18n, design, SEO, testing, and deployment.
- [x] Implementation plan with phases and traceability.
- [x] Technical decisions with alternatives and trade-offs.
- [x] Dependency inventory.
- [x] Content TODOs.
- [x] Privacy review.
- [x] Post-launch roadmap.
- [x] Deployment guide with preview results and production checklist.
- Gate: documentation matches the approved plan.

## Phase 2 — Foundation

- [x] Root `package.json` with Bun 1.4.4 and Node 26 engines.
- [x] `.nvmrc`, `.node-version`, `.gitignore`, `.editorconfig`, `.env.example`.
- [x] Astro 7, Tailwind 4, MDX, React integration (unhydrated), Fontsource, `@lucide/astro`, Zod, Sharp.
- [x] TypeScript 6.0.3, ESLint 10, Prettier, Vitest, Playwright, axe, Wrangler, Lighthouse CI.
- [x] `astro.config.mjs`, `tsconfig.json`, content collections, styles.
- [x] Scripts with explicit Node/Bun runtime matrix.
- [x] ESLint flat config, Prettier, Vitest, Playwright configs.
- [x] GitHub Actions CI workflow.
- Gate passed: frozen install, format, lint, check, unit tests, Node build.

## Phase 3 — Design system

- [x] Design tokens and typography.
- [x] DOS WOFF2 subset self-hosted; Plex fonts via Fontsource.
- [x] Layout primitives and page composition.
- [x] Navigation, language switcher, buttons, cards, badges, status bar, timeline, fact grid, prose.
- [x] Selective terminal chrome and 404.
- [x] Focus, reduced-motion, responsive states.
- Gate passed: visual/responsive review at 320–1440px; axe passes.

## Phase 4 — Core pages

- [x] Home, About, Experience, Projects, Project detail, Skills, AI, Education, Resume, Contact, 404.
- [x] Thin EN/ES route wrappers.
- [x] Locale redirect with meta-refresh fallback and stored/browser preference.
- Gate passed: every page renders in both locales with correct metadata.

## Phase 5 — Content and i18n

- [x] Site/profile/experience/skills/education/AI typed data.
- [x] Consolidated EN/ES project MDX case studies (GasoHub merged with Super Admin).
- [x] UI translation dictionary with parity tests.
- [x] Privacy redactions (phone, professional ID) and commercial review.
- [x] SEO metadata, structured data, custom sitemap endpoint, robots, OG image.
- [x] Resume links (locally hosted EN/ES CV PDFs generated from `cv/`).
- Gate passed: content parity, schema validation, privacy tests pass.

## Phase 6 — Quality and optimization

- [x] Format, lint, type check.
- [x] Unit tests (30).
- [x] Playwright E2E including axe (34).
- [x] Node 26 build and Bun smoke build.
- [x] Local Lighthouse measurement (100/100/100/100 on measured pages).
- [x] Responsive and keyboard manual review.
- [x] Rendered-page privacy review.
- Gate passed: all automated checks pass; actual results recorded.

## Phase 7 — Deployment configuration

- [x] `wrangler.jsonc`, `public/_headers`, deploy/preview scripts.
- [x] GitHub Actions deploy workflow (gated).
- [x] README deployment and domain-cutover documentation.
- [x] Real Cloudflare preview deployment + smoke script (`scripts/preview-smoke.mjs`).
- [x] Production smoke-test checklist (`docs/DEPLOYMENT.md`).
- Gate passed: preview URL validated 9/9; dry-run validates asset set.

## Phase 8 — Cleanup and final report

- [x] Migrated content/assets verified (profile, font, legacy assets archived under `src/assets/images/legacy/`).
- [x] Removed legacy `apps/web`, `apps/`, `packages/`, `turbo.json`, tracked `package-lock.json`.
- [x] Preserved `cv/CV.md` (phone redacted) and the working `scripts/` utilities.
- [x] Final unused-file cleanup: generated artifacts (`dist`, `.astro`, `.wrangler`, `.lighthouseci`, `lighthouse-report`, `test-results`), unused `public/images/`, unused `src/lib/format.ts`, dead exports, stale `VITE_*` env entries, and unrelated leftovers (`docker/`, `scripts/create-migration-board.zsh`).
- [x] Removed verified-empty untracked build leftovers (`.next`, `.turbo`, `stories`).
- [x] Reran build and tests after cleanup.
- [x] Documentation updated with actual results.

## Traceability

| Requirement | Tasks | Validation |
|---|---|---|
| Node 26 + Bun | P2 runtime files/scripts; P6 dual build | Node build, Bun smoke, CI |
| Static Astro | P2 config; P4 pages | build output, wrangler dry-run, preview |
| Content validation | P2 schemas; P5 content | unit tests, build |
| Bilingual routing | P2 i18n; P4 routes | E2E, hreflang checks, preview smoke |
| Accessibility | P3 components; P6 tests | axe, keyboard |
| Privacy | P5 redactions; P6 review | privacy gate, unit tests |
| SEO | P2 SEO helpers; P5 metadata/sitemap | E2E, build output, preview smoke |
| Testing | P2 tooling; P6 runs | CI + local results |
| Cloudflare | P7 config | dry-run + real preview + smoke checklist |
| Legacy removal | P8 gates | build/tests after cleanup |

## Risk controls honored

- Legacy files deleted only after build/content/privacy gates passed.
- No deferred features added (Notes, RSS, command palette, theme/CRT toggles remain in `docs/ROADMAP.md`).
- No fabricated content, metrics, outcomes, or results.
- Stopped for review only on material issues; domain/privacy/scope decisions followed the approved plan.
