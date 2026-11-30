import { describe, expect, it } from 'vitest';
import { ui, useTranslations } from '../../src/i18n/ui.ts';
import { localeFromPath, locales } from '../../src/i18n/config.ts';
import {
  isCurrentPath,
  localizePath,
  stripLocale,
  switchLocalePath,
} from '../../src/i18n/utils.ts';

describe('translation dictionary', () => {
  it('has identical keys in English and Spanish', () => {
    const englishKeys = Object.keys(ui.en).sort();
    const spanishKeys = Object.keys(ui.es).sort();
    expect(spanishKeys).toEqual(englishKeys);
  });

  it('has non-empty translated values', () => {
    for (const locale of locales) {
      for (const [key, value] of Object.entries(ui[locale])) {
        expect(value, `${locale}:${key}`).toBeTypeOf('string');
        expect(value.trim().length, `${locale}:${key}`).toBeGreaterThan(0);
      }
    }
  });

  it('returns localized strings through useTranslations', () => {
    expect(useTranslations('en')('nav.home')).toBe('Home');
    expect(useTranslations('es')('nav.home')).toBe('Inicio');
  });
});

describe('locale path helpers', () => {
  it('builds localized paths with trailing slashes', () => {
    expect(localizePath('en', '/about/')).toBe('/en/about/');
    expect(localizePath('es', 'projects')).toBe('/es/projects/');
    expect(localizePath('en', '/')).toBe('/en/');
  });

  it('switches locale while preserving the page path', () => {
    expect(switchLocalePath('/en/projects/gasohub/', 'es')).toBe('/es/projects/gasohub/');
    expect(switchLocalePath('/es/contact/', 'en')).toBe('/en/contact/');
  });

  it('strips locale prefixes', () => {
    expect(stripLocale('/en/skills/')).toBe('/skills/');
    expect(stripLocale('/es/')).toBe('/');
    expect(stripLocale('/about/')).toBe('/about/');
  });

  it('detects locale from a path', () => {
    expect(localeFromPath('/es/projects/')).toBe('es');
    expect(localeFromPath('/en/')).toBe('en');
    expect(localeFromPath('/about/')).toBe('en');
  });

  it('identifies current paths independent of locale prefix', () => {
    expect(isCurrentPath('/en/projects/', '/projects/')).toBe(true);
    expect(isCurrentPath('/es/contact/', '/contact/')).toBe(true);
    expect(isCurrentPath('/en/about/', '/projects/')).toBe(false);
  });
});
