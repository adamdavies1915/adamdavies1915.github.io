import { defineCollection, reference, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.date(),
    author: z.string().default('Adam Davies'),
    image: image().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    collection: z.enum(['permanent', 'field', 'unfinished']),
    order: z.number().default(100),
    year: z.number().int().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    article: reference('blog').optional(),
    website: z.union([z.string().url(), z.string().regex(/^\/(?!\/)/)]).optional(),
    github: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    poster: z.object({
      dark: image(),
      light: image(),
      alt: z.string().min(1),
    }).optional(),
  }),
});

export const collections = {
  projects,
  blog: blogCollection,
};
