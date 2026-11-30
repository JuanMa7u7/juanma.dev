import { describe, expect, it } from 'vitest';
import { absoluteUrl, buildSeo, getAlternates, hreflangLink } from '../../src/lib/seo.ts';
import { personWebSiteJsonLd } from '../../src/lib/structured.ts';
import { buildSitemapXml } from '../../src/lib/sitemap.ts';

const site = 'https://juanmadev.vercel.app';

describe('seo helpers', () => {
  it('builds absolute URLs', () => {
    expect(absoluteUrl(site, '/en/about/')).toBe('https://juanmadev.vercel.app/en/about/');
    expect(absoluteUrl(`${site}/`, 'about/')).toBe('https://juanmadev.vercel.app/about/');
  });

  it('builds localized alternates', () => {
    const alternates = getAlternates(site, '/en/projects/');
    expect(alternates.en).toBe('https://juanmadev.vercel.app/en/projects/');
    expect(alternates.es).toBe('https://juanmadev.vercel.app/es/projects/');
    expect(alternates['x-default']).toBe('https://juanmadev.vercel.app/en/projects/');
  });

  it('builds canonical metadata for a locale', () => {
    const seo = buildSeo({
      site,
      locale: 'es',
      path: '/contact/',
      title: 'Contacto',
      description: 'Descripción',
    });
    expect(seo.canonical).toBe('https://juanmadev.vercel.app/es/contact/');
    expect(seo.alternates.en).toBe('https://juanmadev.vercel.app/en/contact/');
    expect(seo.ogLocale).toBe('es_MX');
    expect(seo.noindex).toBe(false);
  });

  it('emits hreflang links for both locales and x-default', () => {
    const links = hreflangLink(site, '/es/about/');
    expect(links).toEqual([
      { lang: 'en', href: 'https://juanmadev.vercel.app/en/about/' },
      { lang: 'es', href: 'https://juanmadev.vercel.app/es/about/' },
      { lang: 'x-default', href: 'https://juanmadev.vercel.app/en/about/' },
    ]);
  });
});

describe('structured data', () => {
  it('contains public professional data only', () => {
    const json = JSON.stringify(personWebSiteJsonLd(site, 'en'));
    expect(json).toContain('Juan Manuel Lafuente Araiza');
    expect(json).toContain('linkedin.com/in/juan-manuel-lafuente-araiza');
    expect(json).not.toContain('13583320');
    expect(json).not.toContain('477 121 0752');
    expect(json).not.toContain('wa.me');
  });
});

describe('sitemap', () => {
  const xml = buildSitemapXml(site, ['gasohub', 'nixos-infrastructure']);

  it('includes localized routes and project pages', () => {
    expect(xml).toContain('https://juanmadev.vercel.app/en/about/');
    expect(xml).toContain('https://juanmadev.vercel.app/es/about/');
    expect(xml).toContain('https://juanmadev.vercel.app/en/projects/gasohub/');
    expect(xml).toContain('https://juanmadev.vercel.app/es/projects/nixos-infrastructure/');
  });

  it('excludes the root redirect and 404 page', () => {
    expect(xml).not.toContain('<loc>https://juanmadev.vercel.app/</loc>');
    expect(xml).not.toContain('/404');
  });

  it('includes hreflang alternates', () => {
    expect(xml).toContain('hreflang="en"');
    expect(xml).toContain('hreflang="es"');
    expect(xml).toContain('hreflang="x-default"');
  });
});
