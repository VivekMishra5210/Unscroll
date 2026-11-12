import { getCollection } from 'astro:content';
import type { Tool, Category, Guide } from './types';

/** Draft guides show in `npm run dev` (or with SHOW_DRAFTS=1) but never in the published site. */
export const SHOW_DRAFTS = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export async function getCategories(): Promise<Category[]> {
  return (await getCollection('categories')).map((c) => ({ id: c.id, ...c.data })).sort((a, b) => a.order - b.order);
}

/** All tools, in category order then file order. */
export async function getTools(): Promise<Tool[]> {
  const order = Object.fromEntries((await getCategories()).map((c) => [c.id, c.order]));
  const tools = (await getCollection('tools')).map((t) => ({ ...t.data, id: t.id }));
  return tools.map((t, i) => ({ t, i })).sort((a, b) => order[a.t.category] - order[b.t.category] || a.i - b.i).map(({ t }) => t);
}

/** Published guides (plus drafts in dev), in guide order. */
export async function getGuides(): Promise<Guide[]> {
  return (await getCollection('guides', ({ data }) => SHOW_DRAFTS || !data.draft))
    .map((g) => ({ ...g.data, id: g.id }))
    .sort((a, b) => a.order - b.order);
}
