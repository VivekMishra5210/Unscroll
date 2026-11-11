// Display labels for tool data, shared by pages, the compare island and the CSV export.
import type { Tool } from './types';

export const COST = {
  'built-in': { label: 'Built-in', icon: 'package-check', cls: 'text-builtin', meaning: 'Part of the phone, OS or app you already have. No download, no cost.' },
  free: { label: 'Free', icon: 'badge-check', cls: 'text-free', meaning: 'All essential features free. Donations allowed.' },
  'free-open-source': { label: 'Free · Open source', icon: 'code', cls: 'text-free', meaning: 'Free, and the source code is public under an open-source licence.' },
  freemium: { label: 'Freemium', icon: 'circle-dollar-sign', cls: 'text-freemium', meaning: 'Usable free version, but some important features need payment. We list exactly which.' },
  paid: { label: 'Paid', icon: 'credit-card', cls: 'text-paid', meaning: 'Essential features need payment (a trial may exist).' },
} as const;

export const PLATFORM: Record<string, string> = {
  android: 'Android', ios: 'iPhone', ipados: 'iPad', windows: 'Windows', macos: 'Mac', linux: 'Linux',
  chromeos: 'Chromebook', web: 'Web', chrome: 'Chrome', edge: 'Edge', firefox: 'Firefox',
  'firefox-android': 'Firefox for Android', brave: 'Brave', safari: 'Safari', opera: 'Opera',
};
export const PLATFORM_GROUPS: { label: string; ids: string[] }[] = [
  { label: 'Android', ids: ['android'] },
  { label: 'iPhone / iPad', ids: ['ios', 'ipados'] },
  { label: 'Windows', ids: ['windows'] },
  { label: 'Mac', ids: ['macos'] },
  { label: 'Chrome-family browser', ids: ['chrome', 'edge', 'brave'] },
  { label: 'Firefox', ids: ['firefox', 'firefox-android'] },
  { label: 'Any browser (website)', ids: ['web'] },
];

export const ACCOUNT = { no: 'No account', optional: 'Account optional', yes: 'Account needed' } as const;
export const STRICTNESS = { 1: 'Gentle reminder', 2: 'Pause / friction', 3: 'Hard block' } as const;
export const SOURCE_TYPE = { official: 'Official site', store: 'Official store listing', 'third-party': 'Third-party report', device: 'Checked by us' } as const;

export const GUIDES = [
  { id: 'g1', title: 'Set app timers and Bedtime mode with Digital Wellbeing', device: 'Android', tool: 'digital-wellbeing' },
  { id: 'g2', title: 'Instagram: daily limit, Sleep mode, fewer notifications', device: 'Android (iPhone notes)', tool: 'instagram-time-tools' },
  { id: 'g3', title: 'Block distracting sites while studying with LeechBlock NG', device: 'Chrome/Brave on Windows', tool: 'leechblock-ng' },
  { id: 'g4', title: 'Hide YouTube Shorts and recommendations with Unhook', device: 'Chrome on Windows', tool: 'unhook' },
  { id: 'g5', title: '10-minute privacy check: Google Checkups + Have I Been Pwned', device: 'Phone or laptop browser', tool: 'google-checkups' },
] as const;

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

/** Most recent "checked" date across a tool's sources. */
export const lastChecked = (t: Pick<Tool, 'sources' | 'checked'>) =>
  t.sources.reduce((max, s) => (s.checked > max ? s.checked : max), t.checked);

export const strictnessText = (s: number[]) => s.map((n) => STRICTNESS[n as 1 | 2 | 3]).join(' to ');
export const platformsText = (p: string[]) => p.map((x) => PLATFORM[x] ?? x).join(', ');
export const isUnverified = (t: Pick<Tool, 'verify'>, field: string) => t.verify.some((v) => v === field || v.startsWith(field + '.'));
