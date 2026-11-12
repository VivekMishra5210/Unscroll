// Student's tool-check screenshots: inputs/verification/*.png (raw, gitignored) → evidence/verification/ (committed).
// Same treatment as guide shots: phone status bars cropped, personal areas blurred, metadata stripped.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { processImage } from './process-screenshots.mjs';

const IN = 'inputs/verification';
const OUT = 'evidence/verification';
// Boxes are % of the original image. Every file was viewed on 2026-11-13; files not listed only needed the status-bar crop (or nothing).
const BLUR = {
  'v01a-dw-app-paused.png': [{ x: 0, y: 4, w: 100, h: 37, why: 'installed apps and unread count' }, { x: 0, y: 62, w: 100, h: 38, why: 'installed apps' }],
  'v01c-dw-focus-mode.png': [{ x: 0, y: 82, w: 100, h: 18, why: 'personal installed apps' }],
  'v15a-hibp-check-no-account.png': [{ x: 29, y: 25, w: 35, h: 8.5, why: 'email address' }],
  'v15b-hibp-notify-signup.png': [{ x: 3, y: 33, w: 82, h: 17, why: 'email address' }],
};

mkdirSync(OUT, { recursive: true });
const rows = [];
for (const f of readdirSync(IN).filter((f) => f.endsWith('.png')).sort()) {
  const blur = BLUR[f] ?? [];
  writeFileSync(`${OUT}/${f}`, await processImage(readFileSync(`${IN}/${f}`), { blur }));
  rows.push(`| ${f} | ${blur.length ? blur.map((b) => b.why).join('; ') : '—'} |`);
}
writeFileSync(`${OUT}/README.md`, `# Verification screenshots (privacy-processed)

The student's own screenshots behind every "Checked by us" source in \`data/tools.json\`, listed in \`inputs/evidence/verification-log.md\`.
Made by \`npm run screenshots:verification\`: phone status bars cropped (notification icons), metadata stripped, and these areas blurred:

| File | Blurred |
|---|---|
${rows.join('\n')}
`);
console.log(`Wrote ${rows.length} screenshots to ${OUT}/`);
