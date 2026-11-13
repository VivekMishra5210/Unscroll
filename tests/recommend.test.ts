// Tool Finder rules (spec §3.2, Phase 3: "6 test personas return a sensible top 3"). Run: npm run test:unit
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { recommend, parseAnswers, toQuery, userPlatforms, type Answers } from '../src/lib/recommend.ts';

const tools = JSON.parse(readFileSync('data/tools.json', 'utf8'));
const ids = (a: Answers) => recommend(tools, a).map((p) => p.tool.id);

test('persona 1: Android, Instagram, free, pause → Digital Wellbeing, Instagram tools, ScreenZen', () => {
  assert.deepEqual(new Set(ids({ where: 'phone', devices: ['android'], problem: 'instagram', budget: 'free', strict: 2 })),
    new Set(['digital-wellbeing', 'instagram-time-tools', 'screenzen']));
});

test('persona 2: Android, late-night scrolling, free → Digital Wellbeing first (Bedtime mode)', () => {
  assert.equal(ids({ where: 'phone', devices: ['android'], problem: 'late-night', budget: 'free', strict: 1 })[0], 'digital-wellbeing');
});

test('persona 3: Windows + Chrome, YouTube, free → Unhook first, LeechBlock NG also offered', () => {
  const r = ids({ where: 'laptop', devices: ['windows', 'chrome'], problem: 'youtube', budget: 'free', strict: 1 });
  assert.equal(r[0], 'unhook');
  assert.ok(r.includes('leechblock-ng'));
});

test('persona 4: Windows + Chrome, everything, free, hard block → LeechBlock NG (free hard block) first', () => {
  const r = recommend(tools, { where: 'laptop', devices: ['windows', 'chrome'], problem: 'everything', budget: 'free', strict: 3 });
  assert.equal(r[0].tool.id, 'leechblock-ng');
  // Cold Turkey's locks are Pro-only, so on a free budget it must not claim to give a hard block.
  const ct = r.find((p) => p.tool.id === 'cold-turkey');
  if (ct) assert.ok(!ct.why.some((w) => w.includes('hard block, as you asked')));
});

test('persona 5: iPhone, Instagram, free, hard block → iPhone Screen Time first', () => {
  assert.equal(ids({ where: 'phone', devices: ['iphone'], problem: 'instagram', budget: 'free', strict: 3 })[0], 'ios-screen-time');
});

test('persona 6: privacy worries → only the three privacy tools', () => {
  assert.deepEqual(new Set(ids({ where: 'both', devices: ['android', 'windows', 'chrome'], problem: 'privacy', budget: 'free', strict: 1 })),
    new Set(['google-checkups', 'hibp', 'bitwarden']));
});

test('every pick works on a device the user has', () => {
  for (const a of [
    { where: 'laptop', devices: ['mac', 'safari'], problem: 'everything', budget: 'paid', strict: 3 },
    { where: 'phone', devices: ['iphone'], problem: 'youtube', budget: 'free', strict: 2 },
    { where: 'laptop', devices: ['windows', 'firefox'], problem: 'notifications', budget: 'once', strict: 1 },
  ] as Answers[]) {
    const plats = userPlatforms(a);
    for (const p of recommend(tools, a)) assert.ok(p.tool.platforms.some((x: string) => plats.has(x)), `${p.tool.id} for ${toQuery(a)}`);
  }
});

test('a built-in tool is always included when one fits', () => {
  const r = recommend(tools, { where: 'phone', devices: ['android'], problem: 'everything', budget: 'paid', strict: 3 });
  assert.ok(r.some((p) => p.tool.costType === 'built-in'));
});

test('every pick explains itself and has at most 3 results', () => {
  const r = recommend(tools, { where: 'phone', devices: ['android'], problem: 'instagram', budget: 'free', strict: 2 });
  assert.ok(r.length <= 3);
  for (const p of r) assert.ok(p.why.length >= 3);
});

test('answers round-trip through the URL; bad URLs are rejected', () => {
  const a: Answers = { where: 'both', devices: ['android', 'chrome'], problem: 'youtube', budget: 'once', strict: 2 };
  assert.deepEqual(parseAnswers(new URLSearchParams(toQuery(a))), a);
  assert.equal(parseAnswers(new URLSearchParams('where=phone&devices=android&problem=tiktok&budget=free&strict=2')), null);
  assert.equal(parseAnswers(new URLSearchParams('')), null);
});

test('"When is it worst?": at night lifts tools with a bedtime or sleep setting, and says why', () => {
  const r = recommend(tools, { where: 'phone', devices: ['android'], problem: 'everything', when: 'night', budget: 'free', strict: 1 });
  assert.equal(r[0].tool.id, 'digital-wellbeing');
  assert.ok(r[0].why.some((w) => w.includes('at night')));
});

test('"When is it worst?": while studying, a laptop user gets a blocker that covers any site', () => {
  const r = recommend(tools, { where: 'laptop', devices: ['windows', 'chrome'], problem: 'youtube', when: 'study', budget: 'free', strict: 3 });
  assert.equal(r[0].tool.id, 'leechblock-ng');
  assert.ok(r[0].why.some((w) => w.includes('while you study')));
});

test('links shared before v1.1 (no "when") still parse; a bad "when" is rejected', () => {
  assert.deepEqual(parseAnswers(new URLSearchParams('where=phone&devices=android&problem=instagram&budget=free&strict=2')),
    { where: 'phone', devices: ['android'], problem: 'instagram', budget: 'free', strict: 2 });
  assert.equal(parseAnswers(new URLSearchParams('where=phone&devices=android&problem=instagram&when=weekend&budget=free&strict=2')), null);
  const a: Answers = { where: 'both', devices: ['android', 'windows', 'firefox'], problem: 'youtube', when: 'study', budget: 'free', strict: 2 };
  assert.deepEqual(parseAnswers(new URLSearchParams(toQuery(a))), a);
});
