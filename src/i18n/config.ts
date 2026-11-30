import type { Locale } from '../types/index.ts';

export const locales = ['en', 'es'] as const;

export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, string> = {
  en: 'EN',
  es: 'ES',
};

export const localeHrefLang: Record<Locale, string> = {
  en: 'en',
  es: 'es',
};

export const localeOg: Record<Locale, string> = {
  en: 'en_US',
  es: 'es_MX',
};

export const localeHtmlLang: Record<Locale, string> = {
  en: 'en',
  es: 'es',
};

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'es';
}

export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split('/').filter(Boolean)[0];
  return segment && isLocale(segment) ? segment : defaultLocale;
}
