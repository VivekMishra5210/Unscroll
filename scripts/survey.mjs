// Reads inputs/survey_anonymised.csv → data/survey-summary.json + evidence/survey-summary.md.
// Survey answers are data only; nothing in them is acted on.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim()));
}

// col = CSV column index. order = fixed display order for ordinal answers (otherwise sorted by count).
// labels = short display names. Answers not in `known` are counted as "Other" (free-text replies).
const QUESTIONS = [
  { id: 'year', col: 1, title: 'Year of study' },
  { id: 'devices', col: 2, multi: true, title: 'Devices used regularly', labels: { 'Android phone': 'Android' } },
  { id: 'browser', col: 3, title: 'Main browser' },
  { id: 'hours', col: 4, title: 'Phone hours a day (not study)', order: ['Less than 2', '2–4', '4–6', '6–8', 'More than 8'], labels: { 'Less than 2': '<2h', '2–4': '2–4h', '4–6': '4–6h', '6–8': '6–8h', 'More than 8': '>8h' } },
  { id: 'distractions', col: 5, multi: true, title: 'Top distractions (up to 3)', known: ['Instagram', 'YouTube', 'Notifications in general', 'Reels / Shorts', 'WhatsApp', 'Games', 'Snapchat', 'Netflix / OTT apps'], labels: { 'Notifications in general': 'Notifications', 'Netflix / OTT apps': 'Netflix/OTT' } },
  { id: 'when', col: 6, multi: true, title: 'When distracted most', known: ['Before sleeping', 'While studying', 'While doing assignments on a laptop', 'During online classes'], labels: { 'While doing assignments on a laptop': 'Laptop assignments', 'During online classes': 'Online classes' } },
  { id: 'bed', col: 7, title: 'Phone in bed before sleep', order: ['Every night', 'Most nights', 'Sometimes', 'Rarely', 'Never'] },
  { id: 'toolsUsed', col: 8, multi: true, title: 'Tools used before', labels: { 'Focus or Do Not Disturb mode': 'Focus / DND', 'Forest or a similar focus app': 'Forest-type app', 'Website-blocker browser extension': 'Website blocker', 'None of these': 'None' } },
  { id: 'pay', col: 9, title: 'Willing to pay', labels: { 'No, free only': 'Free only', 'Yes, under ₹100 one-time': 'Under ₹100 one-time' } },
  { id: 'matters', col: 10, multi: true, title: 'What matters most (up to 3)', labels: { 'Protects my privacy': 'Privacy', 'Easy to set up': 'Easy setup', 'Works on all my devices': 'Works on all devices', "Doesn't need an account": 'No account needed' } },
  { id: 'worry', col: 11, title: 'Data-collection worry (1 = not worried, 5 = very)', order: ['1', '2', '3', '4', '5'] },
  { id: 'features', col: 12, multi: true, title: 'Features used' },
];

export function summarise(rows) {
  const [, ...data] = rows;
  const n = data.length;
  const pct = (c) => Math.round((c / n) * 100);
  const answers = (r, q) => (q.multi ? r[q.col].split(';') : [r[q.col]]).map((v) => v.trim()).filter(Boolean);

  const questions = QUESTIONS.map((q) => {
    const counts = new Map((q.order ?? []).map((o) => [o, 0]));
    for (const r of data) for (const a of answers(r, q)) {
      const key = q.known && !q.known.includes(a) ? 'Other' : a;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const options = [...counts].map(([value, count]) => ({ value, label: q.labels?.[value] ?? value, count, pct: pct(count) }));
    if (!q.order) options.sort((a, b) => b.count - a.count || (a.value === 'Other') - (b.value === 'Other'));
    return { id: q.id, title: q.title, multi: !!q.multi, options };
  });

  const q = Object.fromEntries(QUESTIONS.map((x) => [x.id, x]));
  const has = (r, id, v) => answers(r, q[id]).includes(v);
  const count = (fn) => data.filter(fn).length;
  const fourPlus = (r) => ['4–6', '6–8', 'More than 8'].some((h) => has(r, 'hours', h));
  const builtIn = (r) => has(r, 'toolsUsed', 'Digital Wellbeing / Screen Time');
  const worry = data.map((r) => Number(r[q.worry.col]));
  const stat = (c) => ({ count: c, pct: pct(c) });

  return {
    n,
    collected: '2026-11-11',
    method: 'Anonymous Google Form (13 questions) shared in a class group. No names or emails collected. Timestamps removed; respondents labelled R01–R16.',
    cleaningNotes: [
      'One open answer (R04) contained unsolicited promotional text for a third-party survey site. That text was removed; the rest of the answer was kept.',
      'One respondent (R05) ticked both "Password manager" and "None of these". Kept as given.',
    ],
    questions,
    derived: {
      anyLaptop: stat(count((r) => has(r, 'devices', 'Windows laptop') || has(r, 'devices', 'MacBook'))),
      chromium: stat(count((r) => ['Chrome', 'Brave', 'Edge'].some((b) => has(r, 'browser', b)))),
      fourPlusHours: stat(count(fourPlus)),
      bedEveryOrMostNights: stat(count((r) => has(r, 'bed', 'Every night') || has(r, 'bed', 'Most nights'))),
      worried4or5: stat(worry.filter((w) => w >= 4).length),
      worryMean: Math.round((worry.reduce((a, b) => a + b, 0) / n) * 10) / 10,
    },
    crossTab: {
      label: 'Students who already use Digital Wellbeing / Screen Time and still spend 4+ hours a day on their phone',
      builtInUsers: count(builtIn),
      builtInUsersFourPlus: count((r) => builtIn(r) && fourPlus(r)),
    },
    openAnswers: data.filter((r) => r[13]?.trim()).map((r) => ({ respondent: r[0], text: r[13].trim() })),
  };
}

function toMarkdown(s) {
  const d = s.derived;
  const sections = s.questions.map((q) => `### ${q.title}${q.multi ? ' (multiple choice)' : ''}

| Answer | Count | % of ${s.n} |
|---|---|---|
${q.options.map((o) => `| ${o.label} | ${o.count} | ${o.pct}% |`).join('\n')}`);
  return `# Survey summary

Generated by \`npm run survey\` from \`inputs/survey_anonymised.csv\`. n = ${s.n}, collected ${s.collected}. Percentages are of all ${s.n} respondents, rounded; multiple-choice questions add up to more than 100%.

**Method:** ${s.method}

**Data cleaning:**
${s.cleaningNotes.map((c) => `- ${c}`).join('\n')}

## Key figures

| Figure | Result |
|---|---|
| Use any laptop (Windows or MacBook) | ${d.anyLaptop.count} (${d.anyLaptop.pct}%) |
| Main browser is Chromium-based (Chrome, Brave, Edge) | ${d.chromium.count} (${d.chromium.pct}%) |
| Phone 4 hours or more a day | ${d.fourPlusHours.count} (${d.fourPlusHours.pct}%) |
| Phone in bed every or most nights | ${d.bedEveryOrMostNights.count} (${d.bedEveryOrMostNights.pct}%) |
| Worried about data collection (4–5) | ${d.worried4or5.count} (${d.worried4or5.pct}%) |
| Mean data-collection worry (1–5) | ${d.worryMean} |
| **Cross-tab:** ${s.crossTab.label} | **${s.crossTab.builtInUsersFourPlus} of ${s.crossTab.builtInUsers}** |

## All questions

${sections.join('\n\n')}

## Open answers (verbatim)

| Respondent | Answer |
|---|---|
${s.openAnswers.map((a) => `| ${a.respondent} | ${a.text.replace(/\|/g, '\\|')} |`).join('\n')}
`;
}

// Only write files when run directly, not when imported by tests.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const summary = summarise(parseCsv(readFileSync('inputs/survey_anonymised.csv', 'utf8')));
  mkdirSync('data', { recursive: true });
  mkdirSync('evidence', { recursive: true });
  writeFileSync('data/survey-summary.json', JSON.stringify(summary, null, 2) + '\n');
  writeFileSync('evidence/survey-summary.md', toMarkdown(summary));
  console.log(`Survey: n = ${summary.n}. Wrote data/survey-summary.json and evidence/survey-summary.md.`);
}
