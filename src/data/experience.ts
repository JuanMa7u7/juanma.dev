import type { Experience } from '../lib/schemas.ts';

export const experiences: Experience[] = [
  {
    id: 'gaso-comunicaciones',
    role: {
      en: 'Full Stack Developer',
      es: 'Desarrollador Full Stack',
    },
    company: 'Gaso Comunicaciones',
    period: {
      en: 'Apr 2025 – Present',
      es: 'Abr 2025 – Presente',
    },
    location: {
      en: 'Remote',
      es: 'Remoto',
    },
    bullets: {
      en: [
        'Driving the migration of a telecommunications ERP from a legacy jQuery, Bootstrap, and Express.js stack to a modern TypeScript architecture with React, Next.js, Material UI, and SQL Server.',
        'Co-designing a multi-tenant SaaS direction for the product, including authentication, role-based permissions, and audit logging.',
        'Proposed and implemented a monorepo architecture unifying the main ERP and the Super Admin application.',
        'Built the Super Admin application for tenant, user, subscription plan, and audit management with two-factor authentication.',
        'Developed APIs and functionality for authentication, tenant management, and dashboards, including services consumed by the platform mobile application.',
        'Built data-driven dashboards and CRUD interfaces with filtering, tables, charts, and visual metrics.',
        'Managed SQL Server migrations and stored procedures, and tuned queries over large datasets.',
        'Contributed to Shifra Spa, an appointment management system and website built with TypeScript, Next.js, Supabase, Tailwind CSS, and AWS Amplify.',
        'Worked with Azure SQL Database and AWS services, containerized applications with Docker, and prepared GitHub Actions deployment workflows.',
      ],
      es: [
        'Impulso la migración de un ERP de telecomunicaciones desde una base legada de jQuery, Bootstrap y Express.js hacia una arquitectura moderna con React, Next.js, Material UI y SQL Server.',
        'Co-diseño una dirección SaaS multi-tenant para el producto, incluyendo autenticación, permisos por roles y auditoría.',
        'Propuse e implementé una arquitectura monorepo que unifica el ERP principal y la aplicación Super Admin.',
        'Construí la aplicación Super Admin para la gestión de tenants, usuarios, planes de suscripción y auditoría, con autenticación de dos factores.',
        'Desarrollé APIs y funcionalidades de autenticación, gestión de tenants y paneles de control, incluyendo servicios consumidos por la aplicación móvil de la plataforma.',
        'Construí paneles de control e interfaces CRUD basadas en datos con filtros, tablas, gráficas y métricas visuales.',
        'Gestioné migraciones de SQL Server y procedimientos almacenados, y optimicé consultas sobre conjuntos de datos grandes.',
        'Participé en Shifra Spa, un sistema de gestión de citas y sitio web construido con TypeScript, Next.js, Supabase, Tailwind CSS y AWS Amplify.',
        'Trabajé con Azure SQL Database y servicios de AWS, realicé la contenedorización de aplicaciones con Docker y preparé flujos de despliegue con GitHub Actions.',
      ],
    },
    technologies: [
      'TypeScript',
      'Next.js',
      'React',
      'Material UI',
      'SQL Server',
      'Prisma',
      'Docker',
      'Azure',
      'GitHub Actions',
    ],
  },
  {
    id: 'banco-del-bajio',
    role: {
      en: 'Web Developer (Full Stack)',
      es: 'Desarrollador Web (Full Stack)',
    },
    company: 'Banco del Bajío',
    period: {
      en: 'May 2022 – Dec 2024',
      es: 'May 2022 – Dic 2024',
    },
    location: {
      en: 'On-site',
      es: 'Presencial',
    },
    bullets: {
      en: [
        'Developed and maintained the bank customer-facing web banking platform, focusing on business banking functionality including transfers, payments, permissions, and enterprise banking workflows.',
        'Built features across a jQuery and React frontend with a SQL Server data layer and Docker-packaged applications.',
        'Developed service integrations supporting customer-facing banking functionality.',
        'Designed and implemented a controlled maintenance-mode capability for the production banking platform.',
        'Built a web-based demo of the bank mobile banking experience.',
        'Delivered features, unit tests, and deployments within an eight-person team using Git-based development workflows.',
      ],
      es: [
        'Desarrollé y mantuve la plataforma de banca electrónica dirigida a clientes del banco, con foco en funcionalidades de banca empresarial como transferencias, pagos, permisos y flujos bancarios corporativos.',
        'Construí funcionalidades en un frontend con jQuery y React, una capa de datos con SQL Server y aplicaciones empaquetadas con Docker.',
        'Desarrollé integraciones de servicios que soportan funcionalidades bancarias dirigidas a clientes.',
        'Diseñé e implementé un mecanismo de modo de mantenimiento controlado para la plataforma bancaria en producción.',
        'Construí una demo web de la experiencia de banca móvil del banco.',
        'Entregué funcionalidades, pruebas unitarias y despliegues dentro de un equipo de ocho personas usando flujos de desarrollo basados en Git.',
      ],
    },
    technologies: ['React', 'jQuery', 'SQL Server', 'Docker', 'Nginx', 'Git'],
  },
  {
    id: 'flecha-digital',
    role: {
      en: 'Full Stack Developer',
      es: 'Desarrollador Full Stack',
    },
    company: 'Flecha Digital',
    period: {
      en: 'Jun 2019 – Feb 2022',
      es: 'Jun 2019 – Feb 2022',
    },
    location: {
      en: 'On-site',
      es: 'Presencial',
    },
    bullets: {
      en: [
        'Developed and maintained Fatrian, an ERP, CRM, and CMS platform used by approximately 15 business clients, working across the full stack with jQuery, PHP, and MySQL.',
        'Built functionality across sales, purchasing, customers, invoicing, inventory, suppliers, billing/tax integration, and transportation management.',
        'Specialized in the transportation management module, implementing fleet, driver, trip, and vehicle location features using Google Maps.',
        'Designed new features and database structures while maintaining and extending existing functionality.',
        'Worked directly with clients to translate business requirements into application features.',
        'Delivered CMS-based websites for SMEs and government organizations.',
      ],
      es: [
        'Desarrollé y mantuve Fatrian, una plataforma ERP, CRM y CMS usada por aproximadamente 15 clientes empresariales, trabajando en todo el stack con jQuery, PHP y MySQL.',
        'Construí funcionalidades en ventas, compras, clientes, facturación, inventario, proveedores, integración de facturación/impuestos y gestión de transporte.',
        'Me especialicé en el módulo de gestión de transporte, implementando funciones de flota, conductores, viajes y ubicación de vehículos con Google Maps.',
        'Diseñé nuevas funcionalidades y estructuras de base de datos mientras mantenía y extendía la funcionalidad existente.',
        'Trabajé directamente con clientes para traducir requisitos de negocio en funcionalidades de aplicación.',
        'Entregué sitios web basados en CMS para pymes y organizaciones gubernamentales.',
      ],
    },
    technologies: ['PHP', 'MySQL', 'jQuery', 'JavaScript', 'Google Maps'],
  },
];
