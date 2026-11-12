// Full-page screenshots of key pages for before/after evidence (spec §9).
// Usage: node scripts/snap.mjs [v1.0|v1.1|any-label] [phone]  (phone = 390px only; needs `npm run build` first) → evidence/screens/<version>/<page>-<width>-<theme>.png
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { serve, distFile } from './serve-dist.mjs';

const version = process.argv[2] ?? 'v1.0';
const PAGES = { home: '/', find: '/find/?where=phone&devices=android&problem=instagram&budget=free&strict=2', tools: '/tools', compare: '/compare', tool: '/tools/digital-wellbeing', guides: '/guides', guide1: '/guides/g1', about: '/about', evidence: '/evidence' };
const out = `evidence/screens/${version}`;
mkdirSync(out, { recursive: true });

const server = serve();
const browser = await chromium.launch();
let n = 0;
for (const theme of ['light', 'dark']) {
  for (const width of process.argv[3] === 'phone' ? [390] : [390, 1280]) {
    const ctx = await browser.newContext({ colorScheme: theme, viewport: { width, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: width < 600 ? 2 : 1 });
    const page = await ctx.newPage();
    for (const [name, path] of Object.entries(PAGES)) {
      if (!distFile(path.split('?')[0])) continue; // e.g. draft guides aren't built
      await page.goto(server.base + path, { waitUntil: 'networkidle' });
      await page.screenshot({ path: `${out}/${name}-${width}-${theme}.png`, fullPage: true });
      n++;
    }
    await ctx.close();
  }
}
await browser.close();
server.close();
console.log(`Wrote ${n} screenshots to ${out}/`);
