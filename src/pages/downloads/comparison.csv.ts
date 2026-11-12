// Built at build time into /downloads/comparison.csv.
import type { APIRoute } from 'astro';
import { getTools, getCategories, getGuides } from '../../lib/data';
import { toCsv } from '../../lib/comparison';

export const GET: APIRoute = async () =>
  new Response(toCsv(await getTools(), await getCategories(), (await getGuides()).map((g) => g.id)), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
