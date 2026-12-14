import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    author: z.string().default('MindMotion'),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
    // Optional drawing under the description: a wide file for tablets and
    // desktops, a tall one for phones, both lossless WebP; alt describes it.
    // Separate from `image`, which is the share card.
    hero: z
      .object({
        wide: z.object({ src: z.string(), width: z.number(), height: z.number() }),
        narrow: z.object({ src: z.string(), width: z.number(), height: z.number() }),
        alt: z.string(),
      })
      .optional(),
    // Optional fixed position on the Insights page (1 = first). Posts
    // without it are listed after numbered posts, newest first.
    order: z.number().int().positive().optional(),
  }),
});

export const collections = { insights };
