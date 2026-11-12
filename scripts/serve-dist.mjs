// Serves the built site (dist/) on a random local port. Shared by check-a11y, check-links and snap.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';

export const DIST = 'dist';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.csv': 'text/csv', '.png': 'image/png', '.webp': 'image/webp', '.pdf': 'application/pdf' };

/** Path of the file a URL path maps to in dist/, or null if none. */
export function distFile(pathname) {
  let p = join(DIST, decodeURIComponent(pathname));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  return existsSync(p) && statSync(p).isFile() ? p : null;
}

/** Every built page route ("/", "/about", …), sorted. */
export function routes() {
  const out = [];
  (function walk(dir) {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f === 'index.html') out.push('/' + dir.slice(DIST.length + 1).replace(/\\/g, '/'));
    }
  })(DIST);
  return out.sort();
}

export function serve() {
  if (!existsSync(DIST)) { console.error('Run `npm run build` first.'); process.exit(1); }
  const server = createServer((req, res) => {
    const p = distFile(new URL(req.url, 'http://x').pathname);
    if (!p) { res.writeHead(404, { 'Content-Type': 'text/html' }); return res.end(readFileSync(join(DIST, '404.html'))); }
    res.writeHead(200, { 'Content-Type': TYPES[extname(p)] ?? 'application/octet-stream' });
    res.end(readFileSync(p));
  }).listen(0);
  return { base: `http://localhost:${server.address().port}`, close: () => server.close() };
}
