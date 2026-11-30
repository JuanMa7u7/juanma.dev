# Technical Decisions — juanma.dev MVP

| ID | Decision | Alternatives | Rationale | Consequence |
|---|---|---|---|---|
| TD-01 | Astro 7.4.13 static SSG | Astro 6, Next.js, Vite SPA | Latest stable compatible major; content-focused static output fits a portfolio | Astro 7 APIs used; no server runtime |
| TD-02 | Node.js 26.13.1 LTS | Node 22/24, Bun as runtime | Strict user requirement; verified available via Nix | CI and scripts pin Node 26; Bun used for installs/smoke tests |
| TD-03 | Bun 1.4.4 as package manager only | npm, Yarn, pnpm | Strict user requirement; text lockfile | `bun.lock` is the only lockfile; `package-lock.json` removed |
| TD-04 | TypeScript 6.0.3 | TypeScript 7.0.2, TS 5.x | `typescript-eslint` 8.74 requires `typescript <6.1.0`; `@astrojs/check` supports TS 6 | TS 7 upgrade deferred until typescript-eslint supports it |
| TD-05 | Tailwind CSS 4.3.5 with `@tailwindcss/vite` | Tailwind 3, `@astrojs/tailwind`, CSS-only | Official Vite integration; Tailwind 4 required by user | CSS-first config in `styles/global.css`; no tailwind.config.js |
| TD-06 | React 19.3.1 integration configured but unhydrated | Full React UI, Preact, vanilla only | Target stack includes React; no MVP feature requires client state | Zero React runtime in client bundle; future island can reuse integration |
| TD-07 | No shadcn/ui package | shadcn/ui, Radix, MUI | Static Astro components; shadcn would add unused React/Radix overhead | Design patterns implemented as native Astro components |
| TD-08 | `lucide-astro` for UI icons | `react-devicons`, `astro-icon`, SVG sprites | User requested Astro-compatible icons; text badges suffice for technology names | Only UI icons (mail, GitHub, LinkedIn, download, arrows) ship |
| TD-09 | Content Collections for projects only | Content for all data, JSON only, CMS | Projects are the only rich structured content in MVP | Typed data files used for profile/experience/skills/education/AI |
| TD-10 | Zod 4 direct dependency | `astro/zod` only | Shared schemas must be importable by unit tests and `content.config.ts` | `src/lib/schemas.ts` is the single schema source |
| TD-11 | Optional case-study fields | All fields required | Evidence-based content; missing details must not be invented | UI renders only available sections; TODOs documented |
| TD-12 | Native Astro i18n with explicit EN/ES routes | react-intl, single JSON, middleware | Required URL structure and static SEO | Thin locale wrappers around shared views |
| TD-13 | URL-based language switching with small inline script | React context, cookies, server negotiation | Static hosting; no backend | Tiny pre-paint script reads localStorage/navigator.language |
| TD-14 | One terminal aesthetic with selective chrome | Fake terminal requiring commands, all-terminal sections | User requested a modern portfolio with retro interface | Hero/feature panels use terminal chrome; other pages use flexible panels |
| TD-15 | Dark phosphor theme only in MVP | Theme switcher, light/dark/system | Scope reduction; no client JS for theming | Tokens reserve amber accent for post-launch theming |
| TD-16 | Consolidated GasoHub case study | Separate Super Admin page | Overlap was high; separate page added little information | One case study with Super Admin subsection |
| TD-17 | Commercial cases stay high-level | Detailed architecture case studies | Confidentiality and publication review not established | Confidentiality notes; missing fields omitted |
| TD-18 | No phone/WhatsApp/professional ID on site | Preserve all legacy contact fields | Privacy review feedback | Public contact is email, LinkedIn, GitHub, location |
| TD-19 | Generate CV PDFs and host them locally | Keep external Google Drive CV | User decision: bilingual PDFs replace the Drive link | Resume/contact pages link to `/cv/*.pdf` per locale; `cv:build` regenerates them |
| TD-20 | Temporary canonical `https://juanmadev.vercel.app` | Assume `juanma.dev`, placeholder domain | `juanma.dev` ownership unresolved; Vercel URL verified | `PUBLIC_SITE_URL` override and cutover checklist documented |
| TD-21 | Cloudflare Workers static assets | Pages, SSR adapter, Vercel | User requirement; no backend | `wrangler.jsonc` serves `dist/`; no adapter |
| TD-22 | Explicit Node invocation in scripts | `bun run` shebang inference | User requires runtime validation clarity | Scripts call `node ./node_modules/.bin/...`; `bun --bun` only for smoke test |
| TD-23 | Vitest + Playwright + axe | Jest, Cypress, manual only | User requirement; accessibility target | Automated unit/E2E/a11y coverage |
| TD-24 | Lighthouse measured locally | Claimed scores, CI gate only | User requires measured results | Actual scores reported; no fabricated claims |
| TD-25 | No RSS/Notes/command palette in MVP | Build full blog/search | Scope feedback; not necessary for launch | Deferred in `docs/ROADMAP.md` |
| TD-26 | Preserve `cv/`; remove unrelated `docker/`, `scripts/create-migration-board.zsh` | Delete everything legacy / keep all utilities | User later requested removal of unused files; CV remains the content source of truth | Git history retains removed utilities |
| TD-27 | Inspect untracked dirs before cleanup | Delete blindly | Untracked work may exist | Only verified-empty build leftovers removed |
| TD-28 | Validate Cloudflare preview for locale/root redirect | Dry-run only | User constraint | Real preview deployment required if credentials available |
| TD-29 | Production smoke-test checklist | Assume preview = production | User constraint | Checklist documented and executed before any production deploy |
| TD-30 | Custom sitemap endpoint (`src/pages/sitemap.xml.ts`) | `@astrojs/sitemap` i18n option | Integration assumes unprefixed default-locale URLs, conflicting with `/en/` prefixing and producing wrong alternates | Correct localized alternates; one small endpoint instead of an integration |
| TD-31 | `@lucide/astro` 1.84 | `lucide-astro` 0.556 (deprecated), brand icons | Official current package; brand icons removed upstream | Text labels + generic UI icons only |
| TD-32 | Playwright Chromium + `marked` for CV PDFs | Pandoc/LaTeX, wkhtmltopdf, `@react-pdf/renderer` | Playwright already used for E2E; no new system dependencies; full control over A4 layout | `scripts/generate-cv.mjs` renders embedded-font HTML to `public/cv/*.pdf` |

## Deferred technical decisions

- React hydration and command palette design.
- Theme switcher and CRT toggle implementation.
- Notes collection, MDX editorial components, RSS.
- AI project content model when real projects exist.
- TypeScript 7 upgrade.
