import type { Locale, SeoInput } from '../types/index.ts';
import { localeHrefLang, localeOg, locales } from '../i18n/config.ts';
import { localizePath, stripLocale } from '../i18n/utils.ts';

export function absoluteUrl(site: string | URL, path: string): string {
  const base = site.toString().replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

export function getAlternates(
  site: string | URL,
  path: string,
): Record<Locale | 'x-default', string> {
  const clean = stripLocale(path);
  const entries = locales.map((locale) => [locale, absoluteUrl(site, localizePath(locale, clean))]);
  return {
    ...(Object.fromEntries(entries) as Record<Locale, string>),
    'x-default': absoluteUrl(site, localizePath('en', clean)),
  };
}

export interface BuiltSeo {
  title: string;
  description: string;
  canonical: string;
  alternates: Partial<Record<Locale | 'x-default', string>>;
  image?: string;
  imageAlt?: string;
  type: 'website' | 'article' | 'profile';
  noindex: boolean;
  ogLocale: string;
}

export function buildSeo(input: SeoInput): BuiltSeo {
  const cleanPath = localizePath(input.locale, input.path);
  const seo: BuiltSeo = {
    title: input.title,
    description: input.description,
    canonical: absoluteUrl(input.site, cleanPath),
    alternates: getAlternates(input.site, cleanPath),
    type: input.type ?? 'website',
    noindex: input.noindex ?? false,
    ogLocale: localeOg[input.locale],
  };

  if (input.image) {
    seo.image = absoluteUrl(input.site, input.image);
  }
  if (input.imageAlt) {
    seo.imageAlt = input.imageAlt;
  }

  return seo;
}

export function hreflangLink(
  site: string | URL,
  path: string,
): Array<{ lang: string; href: string }> {
  const alternates = getAlternates(site, path);
  return [
    { lang: localeHrefLang.en, href: alternates.en },
    { lang: localeHrefLang.es, href: alternates.es },
    { lang: 'x-default', href: alternates['x-default'] },
  ];
}
