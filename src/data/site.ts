import type { Localized } from '../types/index.ts';

export const siteConfig = {
  name: 'Juan Ma',
  fullName: 'Juan Manuel Lafuente Araiza',
  role: {
    en: 'Full Stack Engineer',
    es: 'Ingeniero Full Stack',
  } satisfies Localized<string>,
  location: {
    en: 'León, Guanajuato, Mexico',
    es: 'León, Guanajuato, México',
  } satisfies Localized<string>,
  email: 'jmlafuente97@gmail.com',
  linkedin: 'https://www.linkedin.com/in/juan-manuel-lafuente-araiza',
  github: 'https://github.com/JuanMa7u7',
  resumeUrls: {
    en: '/cv/juan-manuel-lafuente-araiza-cv-en.pdf',
    es: '/cv/juan-manuel-lafuente-araiza-cv-es.pdf',
  } satisfies Localized<string>,
  ogImages: {
    en: '/og/juanma-og.png',
    es: '/og/juanma-og-es.png',
  } satisfies Localized<string>,
  defaultSiteUrl: 'https://juanmadev.vercel.app',
  availability: {
    en: 'Open to fully remote, international opportunities',
    es: 'Disponible para oportunidades remotas e internacionales',
  } satisfies Localized<string>,
} as const;
