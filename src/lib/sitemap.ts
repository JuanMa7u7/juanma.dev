import { locales } from '../i18n/config.ts';
import { localizePath } from '../i18n/utils.ts';
import { getAlternates } from './seo.ts';

const staticPaths = [
  '/',
  '/about/',
  '/experience/',
  '/projects/',
  '/skills/',
  '/ai/',
  '/education/',
  '/resume/',
  '/contact/',
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapXml(site: string | URL, projectSlugs: string[]): string {
  const paths = [...staticPaths, ...projectSlugs.map((slug) => `/projects/${slug}/`)];

  const urls = paths.flatMap((path) => locales.map((locale) => localizePath(locale, path)));

  const entries = urls
    .map((url) => {
      const alternates = getAlternates(site, url);
      const alternateLinks = Object.entries(alternates)
        .map(
          ([lang, href]) =>
            `<xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(href)}" />`,
        )
        .join('');
      return `<url><loc>${escapeXml(url)}</loc>${alternateLinks}</url>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries}</urlset>`;
}
