export type Locale = 'en' | 'es';

export type Localized<T> = Record<Locale, T>;

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface SeoInput {
  site: string | URL;
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
}

export interface StructuredData {
  [key: string]: unknown;
}
