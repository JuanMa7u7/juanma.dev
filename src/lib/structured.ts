import type { BreadcrumbItem, Locale, StructuredData } from '../types/index.ts';
import { siteConfig } from '../data/site.ts';
import type { Project } from './schemas.ts';
import { absoluteUrl } from './seo.ts';
import { localizePath } from '../i18n/utils.ts';

const personId = (site: string | URL) => `${absoluteUrl(site, '/')}#person`;
const websiteId = (site: string | URL) => `${absoluteUrl(site, '/')}#website`;

const knowsAbout: Record<Locale, string[]> = {
  en: [
    'Full Stack Development',
    'Enterprise SaaS Architecture',
    'React',
    'TypeScript',
    'Node.js',
    'SQL Server',
    'Cloud platforms',
    'AI-assisted engineering',
  ],
  es: [
    'Desarrollo Full Stack',
    'Arquitectura SaaS empresarial',
    'React',
    'TypeScript',
    'Node.js',
    'SQL Server',
    'Plataformas en la nube',
    'Ingeniería asistida por IA',
  ],
};

export function personWebSiteJsonLd(site: string | URL, locale: Locale): StructuredData[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': personId(site),
      name: siteConfig.fullName,
      alternateName: [siteConfig.name],
      url: absoluteUrl(site, localizePath(locale, '/')),
      jobTitle: siteConfig.role[locale],
      email: `mailto:${siteConfig.email}`,
      sameAs: [siteConfig.linkedin, siteConfig.github],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'León',
        addressRegion: 'Guanajuato',
        addressCountry: 'MX',
      },
      knowsLanguage: ['es', 'en'],
      knowsAbout: knowsAbout[locale],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': websiteId(site),
      name: 'Juan Ma',
      url: absoluteUrl(site, '/'),
      inLanguage: locale,
      publisher: { '@id': personId(site) },
    },
  ];
}

export function profilePageJsonLd(site: string | URL, locale: Locale): StructuredData[] {
  return [
    ...personWebSiteJsonLd(site, locale),
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: absoluteUrl(site, localizePath(locale, '/resume/')),
      inLanguage: locale,
      mainEntity: { '@id': personId(site) },
    },
  ];
}

export function contactPageJsonLd(site: string | URL, locale: Locale): StructuredData[] {
  return [
    ...personWebSiteJsonLd(site, locale),
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      url: absoluteUrl(site, localizePath(locale, '/contact/')),
      inLanguage: locale,
      mainEntity: { '@id': personId(site) },
    },
  ];
}

export function breadcrumbJsonLd(
  site: string | URL,
  locale: Locale,
  items: BreadcrumbItem[],
): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href ? absoluteUrl(site, localizePath(locale, item.href)) : undefined,
    })),
  };
}

export function projectJsonLd(
  site: string | URL,
  locale: Locale,
  project: Project,
  path: string,
): StructuredData[] {
  const url = absoluteUrl(site, localizePath(locale, path));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.description,
      url,
      inLanguage: locale,
      keywords: project.technologies.join(', '),
      creator: { '@id': personId(site) },
      isPartOf: { '@id': websiteId(site) },
      ...(project.repositoryUrl ? { codeRepository: project.repositoryUrl } : {}),
      ...(project.demoUrl ? { sameAs: project.demoUrl } : {}),
    },
  ];
}
