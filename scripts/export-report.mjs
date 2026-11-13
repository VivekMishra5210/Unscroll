// Phase 8 exports (spec §11.1, §12): report/REPORT.md → report/REPORT.html, .pdf (headless Chromium) and .docx (Microsoft Word,
// via PowerShell COM, Windows only), plus printable guide PDFs → evidence/guides/gN.pdf (needs `npm run build` first).
// Usage: node scripts/export-report.mjs [--no-docx] [--no-guides]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { micromark } from 'micromark';
import { gfm, gfmHtml } from 'micromark-extension-gfm';
import { chromium } from '@playwright/test';
import { serve, distFile } from './serve-dist.mjs';

const arg = (f) => process.argv.includes(f);
const md = readFileSync('report/REPORT.md', 'utf8');
// Relative to report/, so the committed HTML holds no machine paths.
const font = '../node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2';
// Figures: markdown alt text becomes a visible caption.
const body = micromark(md, { extensions: [gfm()], htmlExtensions: [gfmHtml()] })
  .replace(/<p><img src="([^"]+)" alt="([^"]+)" \/><\/p>/g, '<figure><img src="$1" alt="$2" /><figcaption>$2</figcaption></figure>');

const html = `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><title>Unscroll: report</title><style>
@font-face { font-family: 'Atkinson Hyperlegible Next'; src: url('${font}') format('woff2'); font-weight: 200 800; }
@page { size: A4; margin: 20mm 18mm; }
body { font-family: 'Atkinson Hyperlegible Next', Calibri, sans-serif; font-size: 11pt; line-height: 1.5; color: #1a2233; max-width: 170mm; margin: 0 auto; }
h1 { font-size: 22pt; color: #1f6f62; margin: 0 0 8pt; } h2 { font-size: 15pt; color: #1f6f62; margin-top: 18pt; break-after: avoid; } h3 { font-size: 12pt; break-after: avoid; }
h2:first-of-type { break-before: page; }
table { border-collapse: collapse; width: 100%; margin: 8pt 0; font-size: 9.5pt; break-inside: avoid; }
th, td { border: 1px solid #8a8272; padding: 4pt 6pt; text-align: left; vertical-align: top; } th { background: #eef4f1; }
figure { margin: 10pt 0; text-align: center; break-inside: avoid; } img { max-width: 100%; max-height: 120mm; border: 1px solid #ccc; }
figcaption { font-size: 9pt; color: #4f5866; margin-top: 4pt; } code { font-size: 9.5pt; } a { color: #1f6f62; }
</style></head><body>${body}</body></html>`;
writeFileSync('report/REPORT.html', html);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(resolve('report/REPORT.html')).href, { waitUntil: 'load' });
await page.pdf({ path: 'report/REPORT.pdf', format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
  footerTemplate: '<div style="font-size:8pt;width:100%;text-align:center;color:#666">Unscroll report · <span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  margin: { top: '18mm', bottom: '18mm', left: '16mm', right: '16mm' } });
console.log('report/REPORT.pdf');

if (!arg('--no-guides')) {
  mkdirSync('evidence/guides', { recursive: true });
  const server = serve();
  for (const g of ['g1', 'g2', 'g3', 'g4', 'g5']) {
    if (!distFile(`/guides/${g}`)) { console.warn(`skip ${g}: not built`); continue; }
    await page.goto(`${server.base}/guides/${g}`, { waitUntil: 'networkidle' });
    // Same reason as the guide page's own print script: lazy screenshots print as grey boxes unless loaded first.
    const missing = await page.evaluate(async () => {
      const imgs = [...document.images];
      await Promise.all(imgs.map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
      return imgs.filter((i) => !i.complete || !i.naturalWidth).length;
    });
    if (missing) throw new Error(`${g}: ${missing} screenshot(s) failed to load`);
    await page.emulateMedia({ media: 'print' });
    await page.pdf({ path: `evidence/guides/${g}.pdf`, format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' } });
    await page.emulateMedia({ media: 'screen' });
    console.log(`evidence/guides/${g}.pdf`);
  }
  server.close();
}
await browser.close();

if (!arg('--no-docx')) {
  // Word opens the HTML and saves a real .docx; pictures are embedded (not linked) so the file stands alone.
  const src = resolve('report/REPORT.html'), out = resolve('report/REPORT.docx');
  const ps = `$ErrorActionPreference='Stop'; $w=New-Object -ComObject Word.Application; $w.Visible=$false
try { $d=$w.Documents.Open('${src}', $false, $true)
  foreach ($s in @($d.InlineShapes)) { if ($s.LinkFormat) { $s.LinkFormat.SavePictureWithDocument=$true; $s.LinkFormat.BreakLink() } }
  $d.SaveAs2('${out}', 16); $d.Close($false) } finally { $w.Quit() }`;
  if (existsSync(out)) execFileSync('powershell', ['-NoProfile', '-Command', `Remove-Item -LiteralPath '${out}'`]);
  execFileSync('powershell', ['-NoProfile', '-Command', ps], { stdio: 'inherit' });
  console.log('report/REPORT.docx');
}
