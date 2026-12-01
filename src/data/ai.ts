import type { AiTier } from '../lib/schemas.ts';

export const aiTiers: AiTier[] = [
  {
    id: 'established',
    title: {
      en: 'Established Full Stack experience',
      es: 'Experiencia full stack consolidada',
    },
    description: {
      en: 'Verified engineering work across frontend, backend, data, cloud, and delivery.',
      es: 'Trabajo de ingeniería verificado en frontend, backend, datos, nube y entrega.',
    },
    items: {
      en: [
        'React and TypeScript applications',
        'Node.js services and REST APIs',
        'SQL Server and relational data modeling',
        'Azure, AWS, Docker, and CI/CD',
        'Multi-tenant SaaS product work',
      ],
      es: [
        'Aplicaciones con React y TypeScript',
        'Servicios Node.js y APIs REST',
        'SQL Server y modelado relacional de datos',
        'Azure, AWS, Docker y CI/CD',
        'Trabajo en productos SaaS multi-tenant',
      ],
    },
  },
  {
    id: 'workflows',
    title: {
      en: 'AI-assisted development workflows',
      es: 'Flujos de desarrollo asistidos por IA',
    },
    description: {
      en: 'Practical use of agentic coding tools such as OpenCode for planning, implementation, and testing. This is workflow experience, not a claim of AI product engineering.',
      es: 'Uso práctico de herramientas de codificación agéntica como OpenCode para planificación, implementación y pruebas. Es experiencia de flujo de trabajo, no una afirmación de ingeniería de productos con IA.',
    },
    items: {
      en: [
        'OpenCode',
        'Planning and implementation assistance',
        'Test-assisted development workflows',
      ],
      es: [
        'OpenCode',
        'Apoyo en planificación e implementación',
        'Flujos de desarrollo asistidos por pruebas',
      ],
    },
  },
  {
    id: 'exploring',
    title: {
      en: 'Currently exploring',
      es: 'Explorando actualmente',
    },
    description: {
      en: 'Learning and research focus. No production RAG, embedding, MCP, agent, or OpenAI integration experience is claimed here.',
      es: 'Enfoque de aprendizaje e investigación. No se afirma experiencia de producción con RAG, embeddings, MCP, agentes o integraciones de OpenAI.',
    },
    items: {
      en: [
        'OpenAI API',
        'LLM integrations',
        'Embeddings',
        'Retrieval-augmented generation',
        'Tool calling',
        'Model Context Protocol',
        'Agentic workflows',
      ],
      es: [
        'OpenAI API',
        'Integraciones con LLM',
        'Embeddings',
        'Generación aumentada por recuperación (RAG)',
        'Llamadas a herramientas',
        'Model Context Protocol',
        'Flujos de trabajo agénticos',
      ],
    },
  },
];
