import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const kursy = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kursy' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(65),
    description: z.string().max(165),
    summary: z.string(),
    order: z.number(),
    forWhom: z.string(),
    duration: z.string().optional(),
    price: z.string().optional(),
  }),
});

export const collections = { kursy };
