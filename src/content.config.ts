import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  work: defineCollection({
    loader: glob({ base: './src/content/work', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
      title: z.string(),
      summary: z.string(),
      role: z.string(),
      timeframe: z.string(),
      href: z.string().url().optional(),
      stack: z.array(z.string()).default([]),
      metric: z
        .object({
          value: z.string(),
          label: z.string(),
        })
        .optional(),
      order: z.number().default(0),
      draft: z.boolean().default(false),
    }),
  }),
};
