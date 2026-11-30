# Repository Audit — juanma.dev

Date: 2026-11-30
Branch: `refactor`
Commit: `621c5a9`
Status: audit complete; no application source files modified before the rebuild.

> **Superseded (2026-11-30):** entries in this audit describing a Google Drive-only CV and a missing Spanish CV no longer hold. Both CVs are now generated from `cv/CV.md` and `cv/CV.es.md`, hosted as PDFs under `/cv/`, and linked per locale from the resume and contact pages. Findings below are kept as the original point-in-time record.

## 1. Repository structure

Observed tracked files (47 total):

```
apps/web/                 Vite 6 + React 19 SPA (the only tracked application)
apps/studio/              untracked leftovers: .next only, no source
apps/storybook/           untracked leftovers: node_modules only, no source
packages/config/          untracked leftovers: node_modules only, no source
packages/content/         untracked leftovers: node_modules only, no source
packages/ui/              untracked leftovers: node_modules only, no source
packages/utils/           untracked leftovers: dist/node_modules only, no source
cv/CV.md                  authoritative professional history
docker/mongodb/           unrelated utility; removed in final cleanup (in Git history)
scripts/                  unrelated utility; preserve
package.json              Turbo workspace root
turbo.json                Turbo task configuration
bun.lock                  Bun text lockfile
package-lock.json         tracked npm lockfile; removed by the rebuild
.env                      gitignored; contact links and resume URL
```

No CI workflows, no Cloudflare/Vercel config, and no Astro configuration existed before the rebuild.

## 2. Legacy application

- Vite 6, React 19, Material UI 7, Emotion, `@mui/styles`, `react-intl`, `react-scroll`, `react-devicons`.
- ESLint 9 config only; no type checking, tests, or content validation.
- Single-page layout: Welcome, About Me, Portfolio, Education, Skills, Contact.
- Fixed sidebar with scroll-spy; language selector changed in-memory messages only.
- No localized URLs, canonical URLs, hreflang, sitemap, structured data, or Open Graph image.
- Resume opened a Google Drive URL.
- No Spanish CV existed.
- Contact included email, WhatsApp, LinkedIn, GitHub.
- Education displayed a professional ID.

## 3. Content extraction

### Profile and positioning

Existing English headline:

> SENIOR FULL STACK SOFTWARE ENGINEER · SAAS & MULTI-TENANT ARCHITECTURE · AI-ASSISTED DEVELOPMENT

Existing summary: Full Stack Software Engineer with 7+ years of experience building enterprise web applications, ERP platforms, and SaaS products across telecommunications, banking, and business management. Currently driving migration of a telecommunications ERP into a multi-tenant SaaS platform, with ownership of monorepo consolidation, tenant data isolation, authentication with 2FA, role-based permissions, and audit logging. Strong across React, Next.js, TypeScript, Node.js, SQL Server, plus Azure, AWS, Docker, and CI/CD.

Verified from `cv/CV.md`:

- Gaso Comunicaciones — Full Stack Developer, Apr 2025–Present, Remote.
- Banco del Bajío — Web Developer (Full Stack), May 2022–Dec 2024, On-site.
- Flecha Digital — Full Stack Developer, Jun 2019–Feb 2022, On-site.
- Instituto Tecnológico de León — Computer Systems Engineering, 2016–2020.
- Languages: Spanish native, English B2.
- AI-assisted development with OpenCode is the only evidenced AI-related practice.

### Projects (existing)

| Project | Existing description | Tech | Links |
|---|---|---|---|
| GasoHub | Telecommunications ERP modernized into multi-tenant SaaS | TS, Next.js, MUI, SQL Server, Prisma, Docker, Azure | none |
| GasoHub Super Admin | Tenant/user/plan/audit management with 2FA | TS, Next.js, MUI, SQL Server, Prisma | none |
| Fatrian ERP | ERP/CRM/CMS used by ~15 businesses | HTML, CSS, JS, jQuery, PHP, MySQL | demo |
| BajíoNet Web 2.0 | BanBajío online banking | HTML, Bootstrap, JS, React, C++, SQL Server | public site |
| Shifra Spa | Appointment management and website | HTML, TS, Tailwind, Next.js, Supabase, AWS | public site |
| NixOS Infrastructure | Multi-host NixOS flake, Home Manager, Hyprland, libvirt/VFIO | Linux, NixOS, Docker | GitHub |

GasoHub and GasoHub Super Admin overlap and were consolidated into one case study. Case-study fields did not exist and are derived only from verified CV/portfolio evidence; missing fields remain optional.

### Skills (existing groups)

Programming languages, frontend, backend, frameworks/libraries, tools/platforms, API integration, DevOps, security/authentication. No proficiency levels; that honesty is preserved.

### Education

- Degree and institution, 2016–2020.
- Professional ID `13583320` was present in the legacy component and is **removed from public content**.
- 12 Platzi course certificates with public links. Preserved only where links remain appropriate.

### Contact

- Email: `jmlafuente97@gmail.com`.
- LinkedIn, GitHub, WhatsApp, resume Google Drive URL present in `.env`.
- Phone number also appeared in tracked `cv/CV.md`; removed from public site and redacted from tracked source.

## 4. Assets and licenses

| Asset | Details | Assessment |
|---|---|---|
| `profile.png` | 480×720 pixel art, RGBA | Reusable; personal brand asset |
| `gasohub.jpg` | 551×362 logo | Commercial logo; publication review required |
| `gasohub-super-admin.jpg` | byte-identical duplicate of `gasohub.jpg` | Removed after consolidation |
| `erp.jpg` | 600×300 generic ERP illustration | Low-resolution; stylized cover used instead |
| `banbajio.jpg` | 520×320 bank logo | Commercial logo; publication review required |
| `shifra-spa.jpg` | 800×522 brand image | Commercial brand asset; review required |
| `nixos.png` | 447×447 logo | Open-source logo; usage norms verified at publication |
| `en-US.svg`, `es-MX.svg` | flag SVGs | Not needed for text language switcher |
| `sql.svg` | 919-byte SQL icon | Not needed with text badges |
| `favicon.ico` | 230×256 legacy icon | Replaced with modern favicon |
| `ibm-dos-vga-9x16.ttf` | TrueType, CC0 metadata | Self-hosted and subset to WOFF2 |

No product screenshots or internal dashboards were found. Commercial logos still require individual publication decisions; commercial case studies use abstract/stylized covers by default.

## 5. External link status (checked 2026-11-30)

| URL | Status |
|---|---|
| Fatrian demo (`subelo.mx`) | 200 |
| BanBajío public site | 200 |
| Shifra Spa | 200 |
| NixOS GitHub repo | 200 |
| Google Drive resume | 200 |
| Current Vercel site | 200 |
| `juanma.dev` | 200, but serves a different portfolio |

External links can change; they are revalidated before deployment.

## 6. Domain and hosting

- Current canonical production URL observed: `https://juanmadev.vercel.app`.
- `https://juanma.dev` currently serves a different developer's portfolio. Ownership, DNS access, and hosting control are **unresolved**.
- The verified Vercel URL is used as temporary canonical. `juanma.dev` is not configured or claimed.
- Before the rebuild there was no deployment configuration in the repository.

## 7. Privacy findings

- Professional ID removed from public content.
- Phone/WhatsApp removed from public site content.
- Phone number redacted from tracked `cv/CV.md`.
- No street address published; general location only.
- Commercial project descriptions reviewed for internal architecture, tenant/customer data, bank internals, proprietary diagrams, and unauthorized screenshots.
- Commercial logos/screenshots require individual publication approval; the rebuild uses abstract covers for commercial work by default.
- `.env` is gitignored; tracked files were checked for personal identifiers.

## 8. Compatibility and runtime observations

- Node 26.13.1 LTS is available through `nix shell nixpkgs#nodejs_26`.
- Bun 1.4.4 is installed. Root `packageManager` was stale (`bun@1.3.10`) and is updated to `bun@1.4.4`.
- Astro latest stable 7.4.13 supports Node >=22.23.4.
- TypeScript 7.0.2 is latest, but `typescript-eslint` requires `<6.1.0`; TypeScript 6.0.3 is the compatible choice.
- ESLint 10.16.0, `eslint-plugin-astro` 3.2.3, and `typescript-eslint` 8.74.0 are compatible.
- `@astrojs/react` 7.1.9 has an optional `oxc-transform-react` peer; no hydrated React component ships in MVP.

## 9. Migration mapping

| Legacy | Replacement |
|---|---|
| `apps/web` SPA | Astro static site at repository root |
| React components | Astro components + typed views |
| MUI/Emotion | Tailwind 4 + CSS design tokens |
| `react-intl` JSON | Astro native i18n + typed translation dictionary |
| `react-scroll` sidebar | Header navigation + static routes |
| `react-devicons` | Text technology badges + Lucide UI icons |
| In-memory language switch | `/en/` and `/es/` URL routes |
| Google Drive-only CV | Resume page + existing Google Drive link; Spanish CV TODO |
| No SEO | Metadata, canonical, hreflang, sitemap, robots, JSON-LD |
| No tests | Vitest + Playwright + axe |

## 10. Risks and unknowns

- Domain ownership/DNS unresolved.
- Commercial publication approvals unknown.
- Spanish CV missing.
- AI project evidence missing.
- NixOS project start date missing.
- Low-resolution/duplicate project images.
- External links may change.
- Untracked scaffold directories may contain user work; inspected before cleanup.
- Node 26 is not the local default; explicit Node commands are used.
- Cloudflare `_headers` behavior validated during deployment configuration.

## 11. Cleanup policy

- Legacy files are not deleted until the replacement build, content parity, and privacy gates pass.
- `cv/CV.md` is preserved; `docker/mongodb` and `scripts/create-migration-board.zsh` were removed as unused in the final cleanup (Git history retains them).
- Untracked directories are inspected; only verified-empty build leftovers are removed.
- Git history is the recovery path for the legacy app.
