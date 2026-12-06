import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  // Starlight 的 docs 集合：必须由用户定义（见施工方案 §7.1）
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),

  // 项目案例：zh 为默认语言（根路径），en 挂在 /en
  work: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/work/zh' }),
    schema: z.object({
      title: z.string(),
      summary: z.string().max(80),
      role: z.string(),
      year: z.number(),
      team: z.string().optional(),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).min(1).max(4),
      stack: z.array(z.string()).max(5),
      order: z.number().default(99),
      draft: z.boolean().default(false),
    }),
  }),

  workEn: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/work/en' }),
    schema: z.object({
      title: z.string(),
      summary: z.string().max(120),
      role: z.string(),
      year: z.number(),
      team: z.string().optional(),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).min(1).max(4),
      stack: z.array(z.string()).max(5),
      order: z.number().default(99),
      draft: z.boolean().default(false),
    }),
  }),

  papers: defineCollection({
    loader: file('src/data/papers.json'),
    schema: z.object({
      title: z.string(),
      titleEn: z.string().optional(),
      authors: z.array(z.string()).min(1),
      venue: z.string(),
      venueEn: z.string().optional(),
      year: z.number(),
      url: z.url().optional(),
      pdf: z.string().optional(),
      featured: z.boolean().default(false),
    }),
  }),

  links: defineCollection({
    loader: file('src/data/links.json'),
    schema: z.object({
      title: z.string(),
      titleEn: z.string().optional(),
      platform: z.string(),
      url: z.url(),
      year: z.number().optional(),
      note: z.string().optional(),
    }),
  }),
};
