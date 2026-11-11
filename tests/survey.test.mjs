// Checks the survey summary against the numbers in spec §2.1 (run: npm run test:unit).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCsv, summarise } from '../scripts/survey.mjs';

const s = summarise(parseCsv(readFileSync('inputs/survey_anonymised.csv', 'utf8')));
const counts = (id) => Object.fromEntries(s.questions.find((q) => q.id === id).options.map((o) => [o.value, o.count]));

test('n = 16', () => assert.equal(s.n, 16));

test('§2.1 single and multiple-choice counts', () => {
  assert.deepEqual(counts('year'), { '3rd year': 10, '2nd year': 3, '4th year': 2, Graduate: 1 });
  assert.deepEqual(counts('devices'), { 'Android phone': 14, 'Windows laptop': 11, Tablet: 3, iPhone: 2, MacBook: 2 });
  assert.deepEqual(counts('browser'), { Chrome: 12, Brave: 2, Safari: 1, Edge: 1 });
  assert.deepEqual(counts('hours'), { 'Less than 2': 2, '2–4': 4, '4–6': 7, '6–8': 1, 'More than 8': 2 });
  assert.deepEqual(counts('distractions'), { Instagram: 14, YouTube: 7, 'Notifications in general': 5, 'Reels / Shorts': 5, WhatsApp: 4, Games: 3, Snapchat: 2, 'Netflix / OTT apps': 2, Other: 1 });
  assert.deepEqual(counts('when'), { 'Before sleeping': 10, 'While studying': 9, 'While doing assignments on a laptop': 4, 'During online classes': 3, Other: 1 });
  assert.deepEqual(counts('bed'), { 'Every night': 10, 'Most nights': 4, Sometimes: 2, Rarely: 0, Never: 0 });
  assert.deepEqual(counts('toolsUsed'), { 'Digital Wellbeing / Screen Time': 11, 'Focus or Do Not Disturb mode': 8, 'Password manager': 6, 'Website-blocker browser extension': 5, 'Forest or a similar focus app': 3, 'None of these': 2 });
  assert.deepEqual(counts('pay'), { 'No, free only': 9, 'Yes, under ₹100 one-time': 5, 'Not sure': 2 });
  assert.deepEqual(counts('matters'), { Free: 10, 'Protects my privacy': 8, 'Easy to set up': 8, 'Works on all my devices': 5, "Doesn't need an account": 5, 'Looks good': 3, 'Hard to bypass': 3 });
  assert.deepEqual(counts('worry'), { 1: 2, 2: 2, 3: 5, 4: 3, 5: 4 });
  assert.equal(counts('features')['Dark mode'], 15);
  assert.equal(counts('features')['Voice typing'], 4);
  assert.equal(counts('features')['Screen reader'], 2);
  assert.equal(counts('features')['Larger text'], 1);
});

test('§2.1 percentages (rounded)', () => {
  const p = (id, v) => s.questions.find((q) => q.id === id).options.find((o) => o.value === v).pct;
  assert.equal(p('devices', 'Android phone'), 88);
  assert.equal(p('year', '3rd year'), 63);
  assert.equal(p('year', 'Graduate'), 6);
  assert.equal(p('hours', '4–6'), 44);
  assert.equal(p('pay', 'No, free only'), 56);
  assert.equal(p('toolsUsed', 'Password manager'), 38);
  assert.equal(p('features', 'Dark mode'), 94);
});

test('§2.1 derived figures and cross-tab', () => {
  const d = s.derived;
  assert.deepEqual(d.anyLaptop, { count: 13, pct: 81 });
  assert.deepEqual(d.chromium, { count: 15, pct: 94 });
  assert.deepEqual(d.fourPlusHours, { count: 10, pct: 63 });
  assert.deepEqual(d.bedEveryOrMostNights, { count: 14, pct: 88 });
  assert.deepEqual(d.worried4or5, { count: 7, pct: 44 });
  assert.equal(d.worryMean, 3.3);
  assert.equal(s.crossTab.builtInUsers, 11);
  assert.equal(s.crossTab.builtInUsersFourPlus, 8);
  assert.equal(s.crossTab.pct, 73); // 8/11 shown on the site as 73%
});

test('open answers come from the respondents listed in §2.1', () => {
  assert.deepEqual(s.openAnswers.map((a) => a.respondent), ['R02', 'R03', 'R04', 'R08', 'R12', 'R14', 'R16']);
});
