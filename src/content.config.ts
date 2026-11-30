import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { projectSchema } from './lib/schemas.ts';

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '**/*.mdx',
    generateId: ({ entry, data }) => {
      const locale = typeof data.locale === 'string' ? data.locale : 'unknown';
      const slug = typeof data.slug === 'string' ? data.slug : entry;
      return `${locale}/${slug}`;
    },
  }),
  schema: projectSchema,
});

export const collections = { projects };
