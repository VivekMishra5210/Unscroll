// Link test record (spec §9): every link on every built page, internal and external.
// Usage: node scripts/check-links.mjs [v1.0|v1.1]  (needs `npm run build` first)
// Writes evidence/link-test-record-<version>.md + .csv. Exits 1 if any link is broken.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { DIST, distFile, routes } from './serve-dist.mjs';

const version = process.argv[2] ?? 'v1.0';
if (!existsSync(DIST)) { console.error('Run `npm run build` first.'); process.exit(1); }
const SITE = 'https://unscroll-pi.vercel.app';

function anchors(html) {
  const out = [];
  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = m[1].match(/\bhref="([^"]*)"/i)?.[1];
    if (!href) continue;
    const label = m[1].match(/\baria-label="([^"]*)"/i)?.[1];
    const text = m[2].replace(/<[^>]+>/g, ' ').replace(/\(opens official site\)/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
    out.push({ href: href.replace(/&amp;/g, '&'), text: text || label || '(no text)' });
  }
  return out;
}

// One row per unique URL; remember the first page and link text it was found on.
const found = new Map();
// The record page lists every link itself, so crawling it would only echo the last run.
const pages = [...routes(), '/404.html'].filter((p) => p !== '/evidence/links');
for (const page of pages) {
  const html = readFileSync(distFile(page), 'utf8');
  for (const a of anchors(html)) {
    if (/^(mailto|tel|javascript):/.test(a.href)) continue;
    const url = new URL(a.href, SITE + page).href.replace(/^https:\/\/unscroll-pi\.vercel\.app/, '');
    const f = found.get(url) ?? { url, text: a.text, page, pages: new Set() };
    f.pages.add(page);
    found.set(url, f);
  }
}

const ids = (file) => new Set([...readFileSync(file, 'utf8').matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));

function checkInternal(url) {
  const u = new URL(url, SITE);
  const file = distFile(u.pathname);
  if (!file) return { status: 404, result: 'Broken', fix: 'Page missing from the build' };
  const frag = decodeURIComponent(u.hash.slice(1));
  if (frag && file.endsWith('.html') && !ids(file).has(frag)) return { status: 200, result: 'Broken', fix: `No element with id "${frag}" on that page` };
  return { status: 200, result: 'OK' };
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36 UnscrollLinkCheck/1.0';
async function checkExternal(url, tries = 2) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html,*/*' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
    res.body?.cancel();
    const moved = res.url.replace(/\/$/, '') !== url.replace(/\/$/, '') ? res.url : '';
    if (res.ok) return { status: res.status, result: moved ? 'OK (redirects)' : 'OK', fix: moved ? `Redirects to ${moved}` : '' };
    // Sites like Instagram and Google often refuse scripts but work in a browser: flag for a manual check, not "broken".
    if ([401, 403, 405, 429, 999].includes(res.status)) return { status: res.status, result: 'Check by hand', fix: 'Site blocks automated checks; open it in a browser and confirm' };
    return { status: res.status, result: 'Broken', fix: 'Find the new address or remove the link' };
  } catch (e) {
    if (tries > 1) return checkExternal(url, tries - 1);
    return { status: 'error', result: 'Broken', fix: `No response (${e.cause?.code ?? e.name})` };
  }
}

const rows = [...found.values()];
let next = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (next < rows.length) {
    const r = rows[next++];
    Object.assign(r, { fix: '' }, r.url.startsWith('http') ? await checkExternal(r.url) : checkInternal(r.url), { at: new Date().toISOString() });
  }
}));
// Second chance in a real browser: Instagram's help centre answers scripts with 400 but loads fine in Chrome.
const retry = rows.filter((r) => r.url.startsWith('http') && r.result !== 'OK' && r.result !== 'OK (redirects)');
if (retry.length) {
  const { chromium } = await import('@playwright/test');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const r of retry) {
    try {
      const res = await page.goto(r.url, { waitUntil: 'networkidle', timeout: 30000 });
      const title = (await page.title()).trim();
      if (res && res.status() < 400 && !/isn't available|not found|404/i.test(title))
        Object.assign(r, { status: res.status(), result: 'OK (checked in browser)', fix: `Blocks scripts; loaded in Chromium, page title "${title}"` });
    } catch { /* keep the first result */ }
  }
  await browser.close();
}
rows.sort((a, b) => (a.result === 'OK') - (b.result === 'OK') || a.url.localeCompare(b.url));

const broken = rows.filter((r) => r.result === 'Broken');
const manual = rows.filter((r) => r.result === 'Check by hand');
const internal = rows.filter((r) => !r.url.startsWith('http'));
const where = (r) => r.page + (r.pages.size > 1 ? ` (+${r.pages.size - 1} more)` : '');
const csvCell = (v) => `"${String(v).replace(/"/g, '""')}"`;
const mdCell = (v) => String(v).replace(/\|/g, '\\|');

mkdirSync('evidence', { recursive: true });
writeFileSync(`evidence/link-test-record-${version}.csv`, '﻿' + [['URL', 'Link text', 'Page', 'Status', 'Result', 'Checked at', 'Fix'], ...rows.map((r) => [r.url, r.text, where(r), r.status, r.result, r.at, r.fix])].map((l) => l.map(csvCell).join(',')).join('\r\n') + '\r\n');
writeFileSync(`evidence/link-test-record-${version}.md`, `# Link test record (${version})

Generated by \`npm run check:links\` on ${new Date().toISOString()}. Every link on all ${pages.length} built pages (except this record itself) was checked: internal links against the build (including \`#section\` targets), external links by loading them.

- Unique links: ${rows.length} (${internal.length} internal, ${rows.length - internal.length} external)
- **Broken: ${broken.length}**
- Checked in a browser: ${rows.filter((r) => r.result === 'OK (checked in browser)').length} (the site refuses plain scripts, so it was loaded in headless Chromium and its page title recorded)
- Check by hand: ${manual.length} (couldn't be confirmed automatically; open in a browser and note the result)

Same data as \`evidence/link-test-record-${version}.csv\`. "Page" is the first page the link appears on.

| URL | Link text | Page | Status | Result | Checked at (UTC) | Fix |
|---|---|---|---|---|---|---|
${rows.map((r) => `| ${mdCell(r.url)} | ${mdCell(r.text)} | ${where(r)} | ${r.status} | ${r.result} | ${r.at.slice(0, 16).replace('T', ' ')} | ${mdCell(r.fix)} |`).join('\n')}
`);
console.log(`${rows.length} links. Broken: ${broken.length}. Check by hand: ${manual.length}. See evidence/link-test-record-${version}.md`);
for (const b of broken) console.log(`  BROKEN ${b.status} ${b.url} on ${where(b)}: ${b.fix}`);
process.exit(broken.length ? 1 : 0);
