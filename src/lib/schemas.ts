import { z } from 'zod';

export const localeSchema = z.enum(['en', 'es']);

export const slugSchema = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be a lowercase URL-safe identifier');

export const externalUrlSchema = z.url();

export const projectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  slug: slugSchema,
  locale: localeSchema,
  translationKey: slugSchema,
  role: z.string().min(1),
  period: z.string().min(1),
  category: z.enum(['professional', 'personal']),
  technologies: z.array(z.string().min(1)).min(1),
  featured: z.boolean().default(false),
  order: z.number().int().nonnegative(),
  problem: z.string().min(1).optional(),
  solution: z.string().min(1).optional(),
  architecture: z.array(z.string().min(1)).optional(),
  challenges: z
    .array(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
      }),
    )
    .optional(),
  outcomes: z.array(z.string().min(1)).optional(),
  confidential: z.boolean().default(false),
  demoUrl: externalUrlSchema.optional(),
  repositoryUrl: externalUrlSchema.optional(),
  cover: z.string().min(1).optional(),
  coverAlt: z.string().min(1).optional(),
});

export type Project = z.infer<typeof projectSchema>;

export const experienceSchema = z.object({
  id: z.string().min(1),
  role: z.object({ en: z.string().min(1), es: z.string().min(1) }),
  company: z.string().min(1),
  period: z.object({ en: z.string().min(1), es: z.string().min(1) }),
  location: z.object({ en: z.string().min(1), es: z.string().min(1) }),
  bullets: z.object({
    en: z.array(z.string().min(1)).min(1),
    es: z.array(z.string().min(1)).min(1),
  }),
  technologies: z.array(z.string().min(1)).min(1),
});

export type Experience = z.infer<typeof experienceSchema>;

export const skillCategorySchema = z.object({
  id: z.string().min(1),
  name: z.object({ en: z.string().min(1), es: z.string().min(1) }),
  description: z.object({ en: z.string().min(1), es: z.string().min(1) }),
  tier: z.enum(['established', 'developing']),
  items: z.object({
    en: z.array(z.string().min(1)).min(1),
    es: z.array(z.string().min(1)).min(1),
  }),
});

export type SkillCategory = z.infer<typeof skillCategorySchema>;

export const certificateSchema = z.object({
  title: z.string().min(1),
  provider: z.string().min(1),
  url: externalUrlSchema,
});

export type Certificate = z.infer<typeof certificateSchema>;

export const educationSchema = z.object({
  degree: z.object({ en: z.string().min(1), es: z.string().min(1) }),
  institution: z.string().min(1),
  period: z.string().min(1),
  certificates: z.array(certificateSchema),
});

export type Education = z.infer<typeof educationSchema>;

export const aiTierSchema = z.object({
  id: z.string().min(1),
  title: z.object({ en: z.string().min(1), es: z.string().min(1) }),
  description: z.object({ en: z.string().min(1), es: z.string().min(1) }),
  items: z.object({
    en: z.array(z.string().min(1)).min(1),
    es: z.array(z.string().min(1)).min(1),
  }),
});

export type AiTier = z.infer<typeof aiTierSchema>;
