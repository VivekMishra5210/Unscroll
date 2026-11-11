import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { readFileSync } from 'node:fs';
import { toolSchema, categorySchema } from './lib/types';

const categoryIds = JSON.parse(readFileSync('data/categories.json', 'utf8')).map((c: { id: string }) => c.id);

const categories = defineCollection({ loader: file('data/categories.json'), schema: categorySchema });

const tools = defineCollection({
  loader: file('data/tools.json'),
  // Build fails if a tool names a category that doesn't exist.
  schema: toolSchema.refine((t) => categoryIds.includes(t.category), { message: `category must be one of: ${categoryIds.join(', ')}` }),
});

export const collections = { categories, tools };
