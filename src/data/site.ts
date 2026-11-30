import type { Localized } from '../types/index.ts';

export const siteConfig = {
  name: 'Juan Ma',
  fullName: 'Juan Manuel Lafuente Araiza',
  role: 'Full Stack Engineer',
  location: 'León, Guanajuato, Mexico',
  email: 'jmlafuente97@gmail.com',
  linkedin: 'https://www.linkedin.com/in/juan-manuel-lafuente-araiza',
  github: 'https://github.com/JuanMa7u7',
  resumeUrls: {
    en: '/cv/juan-manuel-lafuente-araiza-cv-en.pdf',
    es: '/cv/juan-manuel-lafuente-araiza-cv-es.pdf',
  } satisfies Localized<string>,
  defaultSiteUrl: 'https://juanmadev.vercel.app',
  availability: {
    en: 'Open to fully remote, international opportunities',
    es: 'Disponible para oportunidades remotas e internacionales',
  } satisfies Localized<string>,
} as const;
