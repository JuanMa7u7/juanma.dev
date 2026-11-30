import type { Localized } from '../types/index.ts';

export const profile = {
  headline: {
    en: 'Full Stack Engineer — Building Intelligent Software Systems',
    es: 'Ingeniero Full Stack — Construyendo sistemas de software inteligentes',
  } satisfies Localized<string>,
  intro: {
    en: 'Full Stack Software Engineer with 7+ years of experience building enterprise web applications, ERP platforms, and SaaS products across telecommunications, banking, and business management.',
    es: 'Ingeniero Full Stack de Software con más de 7 años de experiencia construyendo aplicaciones web empresariales, plataformas ERP y productos SaaS en los sectores de telecomunicaciones, banca y gestión empresarial.',
  } satisfies Localized<string>,
  summary: {
    en: 'I work across the full stack with React, Next.js, TypeScript, Node.js, and SQL Server, and I have practical experience with Azure, AWS, Docker, and CI/CD. I translate business requirements into maintainable technical solutions and care about clear architecture, reliable delivery, and systems that stay understandable over time.',
    es: 'Trabajo en todo el stack con React, Next.js, TypeScript, Node.js y SQL Server, y cuento con experiencia práctica en Azure, AWS, Docker y CI/CD. Traduzco requisitos de negocio en soluciones técnicas mantenibles y valoro una arquitectura clara, una entrega confiable y sistemas que se mantengan comprensibles con el tiempo.',
  } satisfies Localized<string>,
  about: {
    en: [
      'My work has covered enterprise web applications, ERP systems, and SaaS products for telecommunications, banking, and business management.',
      'I have owned architectural decisions such as monorepo consolidation, multi-tenant SaaS design, authentication, role-based permissions, and audit logging.',
      'I enjoy working close to the problem: understanding the business constraint, shaping the technical solution, and delivering it in small, verifiable increments.',
      'I am currently building practical experience with AI-assisted engineering workflows and exploring how LLM-based capabilities can improve software delivery.',
    ],
    es: [
      'Mi trabajo ha cubierto aplicaciones web empresariales, sistemas ERP y productos SaaS para telecomunicaciones, banca y gestión empresarial.',
      'He participado en decisiones arquitectónicas como la consolidación en monorepo, el diseño SaaS multi-tenant, la autenticación, los permisos por roles y la auditoría.',
      'Disfruto trabajar cerca del problema: entender la restricción de negocio, definir la solución técnica y entregarla en incrementos pequeños y verificables.',
      'Actualmente estoy construyendo experiencia práctica con flujos de ingeniería asistidos por IA y explorando cómo las capacidades basadas en LLM pueden mejorar el desarrollo de software.',
    ],
  } satisfies Localized<string[]>,
  philosophy: {
    en: 'Translate business requirements into maintainable technical solutions, optimize data-intensive systems, and keep the architecture honest about its trade-offs.',
    es: 'Traducir requisitos de negocio en soluciones técnicas mantenibles, optimizar sistemas intensivos en datos y mantener una arquitectura honesta sobre sus compensaciones.',
  } satisfies Localized<string>,
  interests: {
    en: [
      'Enterprise SaaS architecture',
      'Performance and data-intensive systems',
      'AI-assisted engineering workflows',
      'Developer tooling and delivery',
      'Declarative infrastructure',
    ],
    es: [
      'Arquitectura SaaS empresarial',
      'Rendimiento y sistemas intensivos en datos',
      'Flujos de ingeniería asistidos por IA',
      'Herramientas de desarrollo y entrega',
      'Infraestructura declarativa',
    ],
  } satisfies Localized<string[]>,
  direction: {
    en: 'Growing toward AI Engineering while continuing to build reliable full stack systems.',
    es: 'Avanzando hacia Ingeniería de IA mientras continúo construyendo sistemas full stack confiables.',
  } satisfies Localized<string>,
  languages: {
    en: 'Spanish (native) · English (B2, upper intermediate)',
    es: 'Español (nativo) · Inglés (B2, intermedio superior)',
  } satisfies Localized<string>,
} as const;
