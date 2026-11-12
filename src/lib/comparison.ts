// One list of comparison criteria, used by /compare (table + pick-3) and the CSV download.
import type { Tool, Category } from './types';
import { COST, ACCOUNT, GUIDES, lastChecked, platformsText, strictnessText } from './labels';

export type Criterion = { key: string; label: string; value: (t: Tool) => string; short?: boolean };

export function criteria(categories: Category[], publishedGuides: string[] = []): Criterion[] {
  const cat = Object.fromEntries(categories.map((c) => [c.id, c.name]));
  const guide = (t: Tool) => {
    const i = GUIDES.findIndex((g) => g.id === t.guideId);
    return i < 0 ? 'None' : publishedGuides.includes(t.guideId!) ? `Guide ${i + 1}` : `Guide ${i + 1} (coming soon)`;
  };
  return [
    { key: 'category', label: 'Category', value: (t) => cat[t.category], short: true },
    { key: 'purpose', label: 'What it does', value: (t) => t.purpose },
    { key: 'cost', label: 'Cost', value: (t) => COST[t.costType].label, short: true },
    { key: 'costDetails', label: 'Free version', value: (t) => t.costDetails },
    { key: 'paid', label: 'Paid version', value: (t) => (t.paidTier ? `${t.paidTier.name}: ${t.paidTier.price}` : 'None'), short: true },
    { key: 'paidAdds', label: 'Only in paid version', value: (t) => t.paidTier?.adds.join('; ') ?? 'n/a' },
    { key: 'platforms', label: 'Works on', value: (t) => platformsText(t.platforms), short: true },
    { key: 'account', label: 'Account', value: (t) => ACCOUNT[t.accountRequired], short: true },
    { key: 'openSource', label: 'Open source', value: (t) => (t.openSource ? 'Yes' : 'No'), short: true },
    { key: 'strictness', label: 'How strict', value: (t) => strictnessText(t.strictness), short: true },
    { key: 'data', label: 'Data collected', value: (t) => t.dataCollected },
    { key: 'permissions', label: 'Permissions', value: (t) => t.permissions.join('; ') || 'None needed' },
    { key: 'a11y', label: 'Accessibility (developer)', value: (t) => t.accessibility.developer ?? 'Not recorded' },
    { key: 'limitations', label: 'Limitations', value: (t) => t.limitations.join(' '), },
    { key: 'mainLimitation', label: 'Main limitation', value: (t) => t.limitations[0], short: true },
    { key: 'bestFor', label: 'Best for', value: (t) => t.bestFor },
    { key: 'skipIf', label: 'Skip if', value: (t) => t.skipIf },
    { key: 'guide', label: 'Guide', value: guide, short: true },
    { key: 'checked', label: 'Last checked', value: (t) => lastChecked(t), short: true },
  ];
}

export function toCsv(tools: Tool[], categories: Category[], publishedGuides: string[] = []) {
  const cols = criteria(categories, publishedGuides).filter((c) => c.key !== 'mainLimitation');
  const esc = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const rows = [['Tool', ...cols.map((c) => c.label), 'Sources'], ...tools.map((t) => [t.name, ...cols.map((c) => c.value(t)), t.sources.map((s) => `${s.label} (${s.type}, ${s.checked})${s.url ? ' ' + s.url : ''}`).join(' | ')])];
  return '﻿' + rows.map((r) => r.map(esc).join(',')).join('\r\n') + '\r\n'; // BOM so Excel reads ₹ correctly
}
