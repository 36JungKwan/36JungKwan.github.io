import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).default([]),
    venue: z.string(),
    year: z.number(),
    role: z.enum(['First Author', 'Co-Author']),
    domain: z.enum(['Bioinformatics', 'Speech', 'Computer Vision']),
    status: z.enum(['Accepted', 'Accepted & Presented', 'Published']),
    featured: z.boolean().default(false),
    order: z.number(),
    summary: z.object({
      en: z.string(),
      vi: z.string(),
    }),
    metrics: z.string(),
    architectures: z.array(z.string()).default([]),
    proofImages: z.array(z.string()).default([]),
    conferenceUrl: z.string().optional(),
    pdfUrl: z.string().optional(),
    codeUrl: z.string().optional(),
    publishedUrl: z.string().optional(),
    bibtex: z.string().default(''),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    slug: z.string(),
    lang: z.enum(['en', 'vi']),
    title: z.string(),
    subtitle: z.string(),
    context: z.string(),
    role: z.string(),
    period: z.string(),
    featured: z.boolean().default(false),
    order: z.number(),
    summary: z.string(),
    metrics: z.array(z.string()),
    tags: z.array(z.string()),
    image: z.string().optional(),
    githubUrl: z.string().optional(),
    demoUrl: z.string().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    slug: z.string(),
    lang: z.enum(['en', 'vi']),
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()),
  }),
});

export const collections = { publications, projects, notes };