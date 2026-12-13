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
    slug: z.string().optional(),
    lang: z.enum(['en', 'vi']),
    title: z.string(),
    subtitle: z.string(),
    context: z.string(),
    contextUrl: z.string().optional(),
    role: z.string(),
    period: z.string(),
    featured: z.boolean().default(false),
    featuredOrder: z.number().default(99),
    order: z.number(),
    summary: z.string(),
    metrics: z.array(z.string()),
    categories: z.array(z.string()).optional(), // Tùy chọn: tự suy luận từ tags nếu bỏ trống
    tags: z.array(z.string()),
    images: z.array(z.string()).default([]),
    githubUrl: z.string().optional(),
    liveUrl: z.string().optional(),
    embedUrl: z.string().optional(),
    embedType: z.enum(['video', 'slide']).optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    slug: z.string().optional(),
    lang: z.enum(['en', 'vi']),
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()),
  }),
});

export const collections = { publications, projects, notes };