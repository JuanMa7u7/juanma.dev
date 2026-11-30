# Dependency Inventory — juanma.dev MVP

Package manager: Bun 1.4.4 (`bun.lock`)  
Runtime target: Node.js 26.13.1 LTS

## Runtime dependencies

| Package | Version | Purpose |
|---|---|---|
| `astro` | 7.4.13 | Static site framework |
| `@astrojs/mdx` | 8.1.6 | Project case-study MDX |
| `@astrojs/react` | 7.1.9 | Future React island; not hydrated in MVP |
| `@astrojs/markdown-remark` | 7.3.10 | Astro peer dependency |
| `@lucide/astro` | 1.84.0 | UI icons (official Lucide Astro package) |
| `tailwindcss` | 4.3.5 | Utility styling |
| `@tailwindcss/vite` | 4.3.5 | Official Vite/Tailwind integration |
| `react` | 19.3.1 | Future island runtime; no MVP hydration |
| `react-dom` | 19.3.1 | Future island runtime |
| `zod` | 4.6.7 | Content/data schema validation |
| `sharp` | 0.35.6 | Astro image optimization |
| `@fontsource/ibm-plex-mono` | 5.3.0 | Self-hosted mono font |
| `@fontsource/ibm-plex-sans` | 5.3.0 | Self-hosted sans font |

## Development dependencies

| Package | Version | Purpose |
|---|---|---|
| `typescript` | 6.0.3 | Strict type checking; latest compatible with typescript-eslint |
| `@astrojs/check` | 0.9.12 | Astro/TS diagnostics |
| `eslint` | 10.16.0 | Linting |
| `@eslint/js` | 10.0.1 | ESLint base rules |
| `eslint-plugin-astro` | 3.2.3 | Astro file linting |
| `typescript-eslint` | 8.74.0 | TypeScript linting |
| `globals` | 15.15.0 | Node/browser globals for lint config |
| `prettier` | 3.10.1 | Formatting |
| `prettier-plugin-astro` | 1.1.2 | Astro formatting |
| `prettier-plugin-tailwindcss` | 0.8.1 | Tailwind class ordering |
| `vitest` | 5.1.2 | Unit tests |
| `@vitest/coverage-v8` | 5.1.2 | Coverage reporting |
| `@playwright/test` | 1.65.1 | E2E tests |
| `@axe-core/playwright` | 4.14.1 | Automated accessibility scans |
| `@lhci/cli` | 0.16.1 | Local Lighthouse measurement |
| `wrangler` | 4.169.1 | Cloudflare Workers static assets |
| `@types/node` | 26.6.11 | Node 26 types |
| `@types/react` | 19.3.3 | Future island types |
| `@types/react-dom` | 19.3.0 | Future island types |

## Intentionally not installed

| Package | Reason |
|---|---|
| MUI, Emotion, `@mui/styles` | Legacy UI stack replaced by Tailwind/CSS |
| `react-intl` | Replaced by Astro i18n and typed dictionary |
| `react-scroll` | Replaced by static routes and anchor links |
| `react-devicons` | Replaced by text badges and Lucide UI icons |
| `@astrojs/tailwind` | Deprecated Tailwind 3 integration |
| `shadcn/ui` | No React island in MVP; patterns implemented natively |
| `@astrojs/rss` | Notes/RSS deferred |
| `@astrojs/sitemap` | Replaced by a custom `src/pages/sitemap.xml.ts` endpoint because the integration assumes unprefixed default-locale URLs, which conflicts with `/en/` prefixing |
| Turbo | Single app; workspace removed |
| npm/Yarn/pnpm lockfiles | Bun is the exclusive package manager |

## Runtime compatibility notes

- Astro 7.4.13 requires Node >=22.23.4; Node 26.13.1 satisfies it.
- TypeScript 6.0.3 is required by `typescript-eslint` peer range `<6.1.0`.
- `@astrojs/react` may request optional `oxc-transform-react` if an island is added; no island ships in MVP.
- `@lhci/cli` requires Node >=22.19.0; Node 26.13.1 satisfies it.
- Bun is used only for installation and intentional Bun-runtime smoke tests; Node 26 runs primary builds, checks, tests, and Wrangler validation.

Actual installed versions are verified with `bun pm ls` and recorded in the final report if they differ from this inventory.
