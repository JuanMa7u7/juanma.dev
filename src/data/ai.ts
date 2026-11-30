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
    items: [
      'React and TypeScript applications',
      'Node.js services and REST APIs',
      'SQL Server and relational data modeling',
      'Azure, AWS, Docker, and CI/CD',
      'Multi-tenant SaaS product work',
    ],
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
    items: [
      'OpenCode',
      'Planning and implementation assistance',
      'Test-assisted development workflows',
    ],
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
    items: [
      'OpenAI API',
      'LLM integrations',
      'Embeddings',
      'Retrieval-augmented generation',
      'Tool calling',
      'Model Context Protocol',
      'Agentic workflows',
    ],
  },
];
