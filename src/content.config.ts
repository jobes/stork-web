import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const docs = defineCollection({
  loader: docsLoader({
    generateId: ({ entry }) => `docs/${entry.replace(/\.(md|mdx)$/, '')}`,
  }),
  schema: docsSchema({
    extend: z.object({
      order: z.number(),
      reviewedAt: z.string().date().optional(),
    }),
  }),
});

export const collections = { docs };
