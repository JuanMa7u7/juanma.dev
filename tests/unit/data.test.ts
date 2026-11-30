import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { siteConfig } from '../../src/data/site.ts';
import { profile } from '../../src/data/profile.ts';
import { experiences } from '../../src/data/experience.ts';
import { skillCategories } from '../../src/data/skills.ts';
import { education } from '../../src/data/education.ts';
import { aiTiers } from '../../src/data/ai.ts';

const contentDir = path.join(process.cwd(), 'src/content/projects');

async function readProjectFiles(locale: string): Promise<Array<{ file: string; content: string }>> {
  const directory = path.join(contentDir, locale);
  const files = await readdir(directory);
  return Promise.all(
    files.map(async (file) => ({
      file,
      content: await readFile(path.join(directory, file), 'utf8'),
    })),
  );
}

function frontmatterValue(content: string, key: string): string | undefined {
  const match = content.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  return match?.[1]?.trim().replace(/^["']|["']$/g, '');
}

describe('public data privacy', () => {
  it('does not expose phone numbers, WhatsApp, or professional IDs', () => {
    const json = JSON.stringify({
      siteConfig,
      profile,
      experiences,
      skillCategories,
      education,
      aiTiers,
    });
    expect(json).not.toContain('13583320');
    expect(json).not.toContain('477 121 0752');
    expect(json).not.toContain('wa.me');
    expect(json).not.toContain('VITE_WA_PHONE');
  });

  it('serves the CV PDFs locally for both locales', async () => {
    expect(Object.keys(siteConfig.resumeUrls).sort()).toEqual(['en', 'es']);

    for (const locale of ['en', 'es'] as const) {
      const url = siteConfig.resumeUrls[locale];
      expect(url, locale).toMatch(/^\/cv\/.+\.pdf$/);

      const file = path.join(process.cwd(), 'public', url.replace(/^\//, ''));
      const pdf = await readFile(file);
      expect(pdf.subarray(0, 4).toString('ascii'), locale).toBe('%PDF');
      expect(pdf.length, locale).toBeGreaterThan(10_000);
    }
  });
});

describe('project content parity', () => {
  it('has matching project files in English and Spanish', async () => {
    const english = await readProjectFiles('en');
    const spanish = await readProjectFiles('es');
    expect(english.map((entry) => entry.file).sort()).toEqual(
      spanish.map((entry) => entry.file).sort(),
    );
  });

  it('uses consistent slugs, locales, and translation keys', async () => {
    for (const locale of ['en', 'es'] as const) {
      const files = await readProjectFiles(locale);
      const slugs = new Set<string>();
      for (const entry of files) {
        const slug = frontmatterValue(entry.content, 'slug');
        const fileLocale = frontmatterValue(entry.content, 'locale');
        const translationKey = frontmatterValue(entry.content, 'translationKey');
        expect(slug, entry.file).toBeDefined();
        expect(fileLocale, entry.file).toBe(locale);
        expect(translationKey, entry.file).toBe(slug);
        expect(slugs.has(slug ?? ''), entry.file).toBe(false);
        slugs.add(slug ?? '');
      }
    }
  });

  it('keeps at least one featured project per locale', async () => {
    for (const locale of ['en', 'es'] as const) {
      const files = await readProjectFiles(locale);
      const featured = files.filter((entry) => /^featured:\s*true$/m.test(entry.content));
      expect(featured.length, locale).toBeGreaterThanOrEqual(1);
    }
  });
});
