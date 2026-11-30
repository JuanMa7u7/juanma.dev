import type { Localized } from '../types/index.ts';

export const siteConfig = {
  name: 'Juan Ma',
  fullName: 'Juan Manuel Lafuente Araiza',
  role: 'Full Stack Engineer',
  location: 'León, Guanajuato, Mexico',
  email: 'jmlafuente97@gmail.com',
  linkedin: 'https://www.linkedin.com/in/juan-manuel-lafuente-araiza',
  github: 'https://github.com/JuanMa7u7',
  resumeUrl: 'https://drive.google.com/file/d/1e7zAk1hJ6ARfFZHr9AYyPiCN1Z2lfEOs/view?usp=sharing',
  defaultSiteUrl: 'https://juanmadev.vercel.app',
  availability: {
    en: 'Open to fully remote, international opportunities',
    es: 'Disponible para oportunidades remotas e internacionales',
  } satisfies Localized<string>,
} as const;
