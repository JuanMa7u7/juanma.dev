# Product Requirements Document — juanma.dev MVP

## 1. Purpose

Rebuild juanma.dev as a modern, static, bilingual portfolio for a Full Stack Engineer transitioning toward AI Engineering. The site must communicate verified professional experience accurately, protect privacy and confidentiality, and meet modern performance, accessibility, and SEO standards.

## 2. Users and goals

| User | Primary need |
|---|---|
| Recruiters and hiring managers | Verify experience quickly, understand specialization, reach out, download CV |
| Technical peers | Inspect projects and engineering approach |
| Search engines/social platforms | Present accurate localized metadata |

## 3. MVP scope

### In scope

- Home, About, Experience, Projects, Project Case Studies, Skills, AI Engineering, Education, Resume, Contact.
- Custom 404.
- English and Spanish routes: `/en/…` and `/es/…`.
- Localized metadata, canonical, hreflang, sitemap, robots, structured data.
- Responsive retro-modern design with accessible navigation.
- Static generation only; no backend, database, auth, or forms.
- Typed content for profile, experience, skills, education, AI positioning, and projects.

### Explicitly deferred

- Engineering Notes and RSS.
- Advanced search and command palette.
- Theme switcher, CRT toggle, and optional CRT animations.
- React hydration (React integration remains configured for a future island, but MVP ships zero hydrated components).

Deferred items are documented in `docs/ROADMAP.md` and must not be added without approval.

## 4. Functional requirements

### FR-01 — Locale routing

- Every MVP page exists at `/en/<path>/` and `/es/<path>/`.
- Root `/` redirects without JavaScript to `/en/`; with JavaScript it honors stored preference and browser language.
- Language switcher links to the equivalent page in the other locale and persists the preference.

### FR-02 — Home

- Shows professional positioning, verified summary, primary CTAs, featured projects, technology highlights, and contact path.
- Does not show fabricated metrics, employers, or projects.

### FR-03 — Experience

- Shows three verified roles with dates, responsibilities, technical contributions, and technology tags.
- Content is translated from `cv/CV.md`; no added achievements.

### FR-04 — Projects and case studies

- Project listing groups by professional/personal work.
- Case study shows title, description, role, period, technologies, and optional problem/solution/architecture/challenges/outcomes.
- Missing optional fields are omitted; missing information is tracked in `docs/CONTENT_TODOS.md`.
- GasoHub and GasoHub Super Admin are consolidated.
- Commercial cases are high-level with a confidentiality note and no internal architecture, customer data, proprietary diagrams, or unauthorized screenshots.

### FR-05 — Skills

- Groups skills into Frontend, Backend, Databases, Cloud and Infrastructure, DevOps, AI Engineering, and Development Tools.
- Clearly distinguishes established experience from topics currently being developed.
- No proficiency percentages or invented ratings.

### FR-06 — AI Engineering

- Three evidence tiers: established Full Stack experience, AI-assisted development workflows, and topics currently exploring.
- No production claims about RAG, embeddings, MCP, agents, or OpenAI integrations without evidence.

### FR-07 — Education

- Degree, institution, dates, and public certificate links.
- No professional ID.

### FR-08 — Resume

- Resume page summarizes the CV and links to a locally hosted PDF generated from `cv/CV.md`.
- The Spanish resume page links to a Spanish PDF generated from `cv/CV.es.md`.
- Each resume page also offers the other language version.

### FR-09 — Contact

- Public professional channels: email, LinkedIn, GitHub, general location, remote availability.
- No phone, WhatsApp, street address, or form.

### FR-10 — SEO

- Per-page title and description.
- Canonical absolute URL, hreflang `en`/`es`/`x-default`, Open Graph, Twitter cards.
- Sitemap with localized alternates and generated robots.txt.
- Structured data for Person/WebSite, BreadcrumbList, CreativeWork, ProfilePage, and ContactPage.

### FR-11 — Accessibility

- Semantic landmarks, one `h1` per page, skip link, labeled controls, visible focus, keyboard navigation, WCAG AA contrast, reduced-motion support.

### FR-12 — Responsive design

- Usable from 320px to 1440px with no horizontal overflow; mobile navigation uses `<details>` and works without JavaScript.

### FR-13 — Static hosting

- Build output is static and compatible with Cloudflare Workers assets.
- Security headers configured via `public/_headers`.

## 5. Non-functional requirements

- Node.js 26 LTS required; Bun 1.4.4 is the package manager.
- TypeScript strict mode.
- Static HTML; zero hydrated framework components in MVP.
- Measured Lighthouse targets: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+.
- No personal identifiers beyond professional, publicly appropriate channels.
- No fabricated content, metrics, outcomes, or implementation results.

## 6. Acceptance criteria

1. `bun install --frozen-lockfile` succeeds with Bun 1.4.4.
2. Node 26.13.1 is declared in `.nvmrc`, `.node-version`, and `engines`.
3. `bun run build:node` succeeds under Node 26; `bun run build:bun` succeeds as a Bun smoke test.
4. Format, lint, type check, unit tests, and Playwright tests pass.
5. Every MVP `/en/` page has a working `/es/` counterpart with correct `lang`, canonical, and hreflang.
6. Root redirect works without JS and respects stored/browser language with JS.
7. Internal links resolve; external links are verified; no placeholder content remains.
8. Projects render from validated collections; optional fields are omitted when unverified.
9. No professional ID, phone, WhatsApp, street address, or unnecessary personal identifier appears in public pages.
10. Commercial case studies contain no internal architecture, customer data, proprietary diagrams, or unauthorized screenshots.
11. AI page separates the three evidence tiers and makes no unsupported production claims.
12. No Notes/RSS/command-palette/CRT-toggle implementation ships in MVP.
13. No hydrated framework component ships; React runtime is absent from the client bundle.
14. Resume link works; both English and Spanish CV PDFs are served locally and linked per locale.
15. No horizontal overflow; mobile nav and language switcher work by keyboard.
16. Axe reports no critical/serious violations on key pages.
17. Reduced-motion users get no decorative motion.
18. Lighthouse results are measured and reported, not fabricated.
19. Wrangler deployment is validated with a real preview deployment plus production smoke-test checklist, not dry-run alone.
20. Domain ownership/DNS remains unresolved and is documented; canonical host is the verified temporary URL.
21. Legacy app is removed only after build/content/privacy gates pass.
22. Unrelated utilities are preserved and untracked directories are inspected before cleanup.
23. Documentation matches implementation; dependency inventory and actual test results are provided.

## 7. Traceability

See `docs/IMPLEMENTATION_PLAN.md` for requirement-to-task-to-validation traceability.
