import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    // A person's name is shown under the title as the byline; the default, the
    // company, is not shown.
    author: z.string().default('MindMotion'),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
    // Optional drawing under the description: a wide file for tablets and
    // desktops, a tall one for phones, both lossless WebP; alt describes it.
    // Separate from `image`, which is the share card. With play (an animation
    // that ends on the still) and ground (the share of the image's height at
    // which it starts to play), it plays as the homepage drawing does.
    hero: z
      .object({
        wide: z.object({ src: z.string(), width: z.number(), height: z.number(), play: z.string().optional(), ground: z.number().optional() }),
        narrow: z.object({ src: z.string(), width: z.number(), height: z.number(), play: z.string().optional(), ground: z.number().optional() }),
        alt: z.string(),
      })
      .optional(),
    // Optional fixed position on the Insights page (1 = first). Posts
    // without it are listed after numbered posts, newest first.
    order: z.number().int().positive().optional(),
  }),
});

export const collections = { insights };
