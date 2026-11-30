import type { APIRoute } from 'astro';
import { buildSitemapXml } from '../lib/sitemap.ts';
import { getProjects } from '../lib/content.ts';
import { siteConfig } from '../data/site.ts';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const projects = await getProjects('en');
  const xml = buildSitemapXml(
    site ?? siteConfig.defaultSiteUrl,
    projects.map((project) => project.data.slug),
  );

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
