import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    category: z.enum([
      'Projetos',
      'Estruturas',
      'Proteções NR-12',
      'Caldeiraria',
      'Preparação para fabricação',
    ]),
    summary: z.string(),
    deliverables: z.array(z.string()),
    region: z.string(),
    isExample: z.boolean().default(true),
    order: z.number().default(1),
  }),
});

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artigos' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.string(),
    category: z.string(),
    readingTime: z.string(),
    needsEngineerReview: z.boolean().default(true),
  }),
});

export const collections = { portfolio, artigos };
