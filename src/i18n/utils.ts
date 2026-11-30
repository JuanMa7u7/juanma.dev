import type { Locale } from '../types/index.ts';

function normalizePath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === '/') return '/';
  const withoutTrailing = trimmed.replace(/\/+$/, '');
  const withLeading = withoutTrailing.startsWith('/') ? withoutTrailing : `/${withoutTrailing}`;
  return `${withLeading}/`;
}

function stripLocalePrefix(path: string): string {
  const match = path.match(/^\/(en|es)(\/.*)?$/);
  if (!match) return normalizePath(path);
  const rest = match[2] ?? '/';
  return normalizePath(rest);
}

export function localizePath(locale: Locale, path: string): string {
  const clean = stripLocalePrefix(path);
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

export function switchLocalePath(currentPath: string, target: Locale): string {
  return localizePath(target, stripLocalePrefix(currentPath));
}

export function stripLocale(path: string): string {
  return stripLocalePrefix(path);
}

export function isCurrentPath(currentPath: string, targetPath: string): boolean {
  return stripLocalePrefix(currentPath) === stripLocalePrefix(targetPath);
}
