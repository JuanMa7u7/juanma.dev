import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../types/index.ts';

export type ProjectEntry = CollectionEntry<'projects'>;

function isPublished(entry: ProjectEntry): boolean {
  return entry.data.locale === entry.id.split('/')[0];
}

export async function getProjects(locale: Locale): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects', (entry) => {
    return isPublished(entry) && entry.data.locale === locale;
  });

  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(locale: Locale): Promise<ProjectEntry[]> {
  const projects = await getProjects(locale);
  return projects.filter((project) => project.data.featured);
}
