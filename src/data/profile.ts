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
      'I have worked on legacy-to-modern migrations, multi-tenant SaaS direction, and business-critical platforms where reliability and data integrity matter. That work has ranged from customer-facing banking systems to ERP modules and internal administrative tooling used by business teams.',
      'I approach engineering by understanding the business constraint first, then shaping the technical solution and delivering it in small, verifiable increments. I care about clear architecture, reliable delivery, and building scalable, maintainable systems that remain understandable as they grow.',
      'My foundation is full stack: React, Next.js, TypeScript, Node.js, and SQL Server, with practical experience in cloud infrastructure, containers, and CI/CD. I am building on that experience toward AI Engineering, starting with AI-assisted workflows and exploring how LLM-based capabilities can improve software delivery.',
    ],
    es: [
      'He trabajado en migraciones de sistemas legados, definición de productos SaaS multi-tenant y plataformas críticas de negocio donde importan la confiabilidad y la integridad de los datos. Esa experiencia abarca sistemas bancarios para clientes, módulos ERP y herramientas administrativas internas usadas por equipos de negocio.',
      'Abordo la ingeniería entendiendo primero la restricción de negocio, luego definiendo la solución técnica y entregándola en incrementos pequeños y verificables. Me interesa una arquitectura clara, una entrega confiable y construir sistemas escalables y mantenibles que sigan siendo comprensibles a medida que crecen.',
      'Mi base es full stack: React, Next.js, TypeScript, Node.js y SQL Server, con experiencia práctica en infraestructura en la nube, contenedores y CI/CD. Sobre esa base avanzo hacia la Ingeniería de IA, comenzando con flujos de trabajo asistidos por IA y explorando cómo las capacidades basadas en LLM pueden mejorar la entrega de software.',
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
