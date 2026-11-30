import { describe, expect, it } from 'vitest';
import {
  aiTierSchema,
  educationSchema,
  experienceSchema,
  projectSchema,
  skillCategorySchema,
} from '../../src/lib/schemas.ts';
import { projectHasDetails } from '../../src/lib/project.ts';
import { experiences } from '../../src/data/experience.ts';
import { skillCategories } from '../../src/data/skills.ts';
import { education } from '../../src/data/education.ts';
import { aiTiers } from '../../src/data/ai.ts';

const validProject = {
  title: 'Example Project',
  description: 'An example case study.',
  slug: 'example-project',
  locale: 'en',
  translationKey: 'example-project',
  role: 'Full Stack Developer',
  period: '2025',
  category: 'professional',
  technologies: ['TypeScript'],
  featured: false,
  order: 1,
  confidential: false,
};

describe('project schema', () => {
  it('accepts a valid project', () => {
    expect(projectSchema.safeParse(validProject).success).toBe(true);
  });

  it('rejects invalid slugs', () => {
    const result = projectSchema.safeParse({ ...validProject, slug: 'Invalid Slug!' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid demo URLs', () => {
    const result = projectSchema.safeParse({ ...validProject, demoUrl: 'not-a-url' });
    expect(result.success).toBe(false);
  });

  it('rejects missing required fields', () => {
    const withoutTitle: Record<string, unknown> = { ...validProject };
    delete withoutTitle.title;
    expect(projectSchema.safeParse(withoutTitle).success).toBe(false);
  });

  it('accepts optional case-study fields only when present', () => {
    const withDetails = {
      ...validProject,
      problem: 'A problem.',
      solution: 'A solution.',
      architecture: ['An architecture item.'],
      challenges: [{ title: 'Challenge', description: 'Description.' }],
      outcomes: ['An outcome.'],
      demoUrl: 'https://example.com',
    };
    const result = projectSchema.safeParse(withDetails);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(projectHasDetails(result.data)).toBe(true);
    }
  });
});

describe('professional data schemas', () => {
  it('validates experience entries', () => {
    for (const experience of experiences) {
      expect(experienceSchema.safeParse(experience).success).toBe(true);
    }
  });

  it('validates skill categories', () => {
    for (const category of skillCategories) {
      expect(skillCategorySchema.safeParse(category).success).toBe(true);
    }
  });

  it('validates education data', () => {
    expect(educationSchema.safeParse(education).success).toBe(true);
  });

  it('validates AI tiers', () => {
    for (const tier of aiTiers) {
      expect(aiTierSchema.safeParse(tier).success).toBe(true);
    }
  });
});
