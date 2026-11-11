// Built at build time into /downloads/comparison.csv.
import type { APIRoute } from 'astro';
import { getTools, getCategories } from '../../lib/data';
import { toCsv } from '../../lib/comparison';

export const GET: APIRoute = async () =>
  new Response(toCsv(await getTools(), await getCategories()), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
