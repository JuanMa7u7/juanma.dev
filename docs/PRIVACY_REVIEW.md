# Privacy and Confidentiality Review — juanma.dev MVP

Date: 2026-11-30  
Scope: public site content, tracked source files, project assets, external links.

## 1. Personal data decisions

| Item | Decision | Rationale |
|---|---|---|
| Full name | Publish: Juan Manuel Lafuente Araiza / Juan Ma | Professional identity |
| Email | Publish: `jmlafuente97@gmail.com` | Existing professional contact |
| LinkedIn | Publish | Existing professional profile |
| GitHub | Publish | Existing professional profile |
| WhatsApp / phone | Remove from public site | Unnecessary personal identifier |
| Professional ID | Remove | Unnecessary personal identifier |
| Street address | Do not publish | Unnecessary personal detail |
| City/location | Publish general: León, Guanajuato, Mexico | Professional context |
| Availability | Publish: open to remote/international opportunities | Existing CV statement |

`cv/CV.md` phone number is redacted. `.env` remains gitignored; no secrets are required for the static site.

## 2. Commercial project review

### GasoHub / GasoHub Super Admin

- Existing public description mentions a telecommunications ERP modernized into a multi-tenant SaaS with authentication, roles, audit, dashboards, and shared API.
- Default publication level: high-level capabilities only.
- Do not publish tenant data, customer data, internal diagrams, schema details, API contracts, or implementation internals.
- Confidentiality note required on the case study.
- Commercial logo publication requires approval; default cover is abstract.
- Consolidate overlapping entries to avoid duplicated commercial details.

### BajíoNet Web 2.0

- Existing public description is limited to online banking.
- Default publication level: customer-facing capabilities only (business banking, transfers, payments, permissions, web/mobile experience).
- Do not publish internal architecture, middleware, C++ service details, customer data, bank internals, or unauthorized screenshots.
- Bank name/link publication requires approval; default cover is abstract.

### Fatrian ERP

- Existing public description covers business modules and a public demo.
- Do not publish client identities beyond what is already public.
- Do not publish database schemas, customer data, or internal business rules.
- Demo link publication requires verification and approval.

### Shifra Spa

- Existing public description covers appointment management and website.
- Do not publish customer appointment data, database details, or private business information.
- Client name/link/image publication requires approval.

### NixOS Infrastructure

- Personal/open-source project; repository is public.
- No personal identifiers beyond the public GitHub account.
- Confirm continued publication intent.

## 3. Asset review

| Asset | Review outcome |
|---|---|
| `profile.png` | Personal pixel-art brand asset; reusable |
| `gasohub.jpg` | Commercial logo; do not publish without approval; abstract cover default |
| `gasohub-super-admin.jpg` | Duplicate; removed after consolidation |
| `erp.jpg` | Generic low-resolution illustration; abstract cover preferred |
| `banbajio.jpg` | Bank logo; do not publish without approval; abstract cover default |
| `shifra-spa.jpg` | Client brand image; publication requires approval |
| `nixos.png` | Open-source logo; verify usage norms |
| Flag/SQL SVGs | Not needed; not published |
| Legacy favicon | Replaced |

No internal product screenshots or dashboards were found. Any future screenshot must be explicitly authorized and scrubbed for sensitive data.

## 4. Content accuracy review

- Experience dates and bullets come from `cv/CV.md`.
- Project descriptions come from the existing portfolio and CV.
- Case-study optional fields are only populated when verified; otherwise omitted and tracked in `docs/CONTENT_TODOS.md`.
- No metrics, outcomes, employers, certifications, or AI implementations are invented.
- AI page uses three evidence tiers and makes no unsupported production claims.

## 5. Rendered-page review checklist

Completed2026-11-30 against the built site and the real Cloudflare preview:

- [x] No phone/WhatsApp/professional ID/street address in any rendered page (verified by unit tests and E2E).
- [x] No internal architecture or customer data in commercial case studies (BajíoNet intentionally omits architecture; GasoHub is high-level with a confidentiality note).
- [x] No unauthorized logos or screenshots published; commercial images archived under `src/assets/images/legacy/` and not referenced.
- [x] External links open safely and were verified (200 on 2026-11-30).
- [x] Structured data contains only verified public information (unit-tested: no phone/ID).
- [x] Resume links are honest (locally hosted English and Spanish CV PDFs; no external Drive dependency).
- [x] CV PDFs contain only already-public contact data (email, LinkedIn, GitHub, portfolio) and no phone/ID.
- [x] AI claims match evidence tiers (three-tier page; no production AI claims).

## 6. Residual risks

- Commercial publication approvals are unresolved; default presentation remains conservative.
- External links can change after verification.
- Domain ownership/DNS is unresolved; canonical host remains the verified temporary URL.
- Future content additions must repeat this review.
- Phone number was redacted from tracked `cv/CV.md`; if the repository is public, confirm that is the desired state.

## 7. Refinement review (2026-11-30)

Performed for the localization/content refinement pass.

- Image assets inspected visually: `gasohub.jpg` and `gasohub-super-admin.jpg` are identical product logos; `banbajio.jpg` is a bank logo; `shifra-spa.jpg` is a brand image; `erp.jpg` is a generic ERP illustration; `nixos.png` is the NixOS logo; `profile.png` is the pixel-art portrait. No screenshots, dashboards, schemas, credentials, or customer data were found. Commercial assets remain archived and unreferenced; they are not copied into `dist/`.
- GasoHub case study re-reviewed: high-level monorepo, Next.js/Prisma/SQL Server stack, Super Admin capabilities, and deployment-workflow claims retained. The shared-services architecture bullet was generalized; no schemas, endpoints, tenant/customer data, internal URLs, or security-sensitive implementation details remain.
- BajíoNet and related banking content re-reviewed: internal C++/middleware, internal API references, and Nginx-rules/configuration-flags maintenance details were removed from `cv/CV.md`, `cv/CV.es.md`, and the Spanish experience content. Customer-facing capabilities and confidentiality notes remain.
- Spanish CV source corrections were preserved; both CV PDFs regenerated from reviewed sources. PDFs were verified with `pdftotext` for locale and page count.
