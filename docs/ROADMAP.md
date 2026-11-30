# Post-Launch Roadmap — juanma.dev

These items are intentionally excluded from MVP and must not be implemented without explicit approval.

## 1. Engineering Notes

- Add `src/content/notes/{en,es}/*.mdx` collection with draft support.
- Add localized note listing and detail routes.
- Add RSS feeds (`/en/notes/rss.xml`, `/es/notes/rss.xml`).
- Add note structured data and reading-time helpers.
- Publish only after the described implementation is complete and verified.
- Candidate topics after launch:
  - Rebuilding the portfolio with Astro and static rendering.
  - A retro design system without accessibility debt.
  - Static bilingual SEO with Astro i18n.

## 2. Advanced search / command palette

- Add a React island using the already configured `@astrojs/react` integration.
- Search index over navigation, projects, skills, and future notes.
- Keyboard shortcut, focus trap, `aria-modal`, arrow-key navigation.
- Requires bundle measurement and Lighthouse validation.

## 3. Theme switcher and CRT controls

- Green/amber phosphor theme switching via `data-accent`.
- CRT scanline/flicker toggle persisted in localStorage.
- Respect `prefers-reduced-motion`; never animate behind text.
- Validate contrast and performance after implementation.

## 4. Spanish resume

- [x] Generate a real Spanish CV file (`cv/CV.es.md`).
- [x] Host under `/resume/` as a locally served PDF linked per locale.
- [x] Update `docs/CONTENT_TODOS.md` and resume page labels.

## 5. AI Engineering projects

- Add only when real, verifiable AI work exists.
- Required evidence: repository, demo, write-up, or verifiable implementation.
- Keep the three evidence tiers; do not promote exploration to production experience.

## 6. Editorial pipeline

- Optional MDX components for callouts, figures, tables of contents.
- Draft/preview workflow.
- RSS and sitemap integration for notes.

## 7. Domain cutover

- Verify ownership and DNS access for the desired domain.
- Add Cloudflare custom domain route.
- Set `PUBLIC_SITE_URL` to the confirmed production URL.
- Rebuild, verify canonical/hreflang/sitemap/robots, add redirects from the old host, and test TLS/DNS propagation.
- Do not configure `juanma.dev` until ownership is confirmed.

## 8. TypeScript 7

- Upgrade when `typescript-eslint` and `@astrojs/check` support TypeScript 7.
- Re-run full lint/type/test/build matrix after upgrade.
