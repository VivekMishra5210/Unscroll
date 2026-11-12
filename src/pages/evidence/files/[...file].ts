// Every evidence file as a download, e.g. /evidence/files/link-test-record-v1.0.csv.
import type { APIRoute } from 'astro';
import { EVIDENCE_FILES } from '../../../lib/evidence';

export const getStaticPaths = () => Object.keys(EVIDENCE_FILES).map((file) => ({ params: { file } }));

export const GET: APIRoute = ({ params }) =>
  new Response(EVIDENCE_FILES[params.file!], {
    headers: { 'Content-Type': params.file!.endsWith('.csv') ? 'text/csv; charset=utf-8' : 'text/markdown; charset=utf-8' },
  });
