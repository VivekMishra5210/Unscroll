import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { readFileSync } from 'node:fs';
import { toolSchema, categorySchema, guideSchema } from './lib/types';

const categoryIds = JSON.parse(readFileSync('data/categories.json', 'utf8')).map((c: { id: string }) => c.id);

const categories = defineCollection({ loader: file('data/categories.json'), schema: categorySchema });

const tools = defineCollection({
  loader: file('data/tools.json'),
  // Build fails if a tool names a category that doesn't exist.
  schema: toolSchema.refine((t) => categoryIds.includes(t.category), { message: `category must be one of: ${categoryIds.join(', ')}` }),
});

const toolIds = JSON.parse(readFileSync('data/tools.json', 'utf8')).map((t: { id: string }) => t.id);
const guides = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/guides' }),
  schema: guideSchema.refine((g) => toolIds.includes(g.toolId), { message: 'toolId must match a tool in data/tools.json' }),
});

export const collections = { categories, tools, guides };
