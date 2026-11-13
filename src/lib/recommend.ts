// Tool Finder: transparent, rule-based recommendations (spec §3.2).
// Only type imports here, so tests can run this file directly with `node --experimental-strip-types`.
import type { Tool } from './types';

export type Where = 'phone' | 'laptop' | 'both';
export type Device = 'android' | 'iphone' | 'windows' | 'mac' | 'chrome' | 'firefox' | 'safari';
export type Problem = 'instagram' | 'youtube' | 'notifications' | 'late-night' | 'everything' | 'privacy';
export type Budget = 'free' | 'once' | 'paid';
export type Strict = 1 | 2 | 3;
export type When = 'study' | 'night' | 'allday';
/** `when` is optional so links shared before v1.1 (no `when`) still open their results. */
export interface Answers { where: Where; devices: Device[]; problem: Problem; when?: When; budget: Budget; strict: Strict }

/** The tool fields the Finder needs (keeps the browser bundle small). */
export type FinderTool = Pick<Tool, 'id' | 'name' | 'oneLiner' | 'costType' | 'platforms' | 'problems' | 'strictness' | 'accountRequired' | 'guideId' | 'paidTier' | 'freeStrictness' | 'findIt'>;
export interface Pick3 { tool: FinderTool; score: number; why: string[]; planB?: FinderTool }

export const DEVICE_LABEL: Record<Device, string> = {
  android: 'Android phone', iphone: 'iPhone', windows: 'Windows laptop', mac: 'Mac',
  chrome: 'Chrome, Brave or Edge', firefox: 'Firefox', safari: 'Safari',
};
export const PHONE_DEVICES: Device[] = ['android', 'iphone'];
export const COMPUTERS: Device[] = ['windows', 'mac'];
export const BROWSERS: Device[] = ['chrome', 'firefox', 'safari'];
export const LAPTOP_DEVICES: Device[] = [...COMPUTERS, ...BROWSERS];
export const WHEN_LABEL: Record<When, string> = { study: 'While studying', night: 'At night', allday: 'All day' };
export const PROBLEM_LABEL: Record<Problem, string> = {
  instagram: 'Instagram and Reels', youtube: 'YouTube and Shorts', notifications: 'notifications',
  'late-night': 'late-night scrolling', everything: 'everything at once', privacy: 'privacy worries',
};
const STRICT_LABEL = { 1: 'a gentle reminder', 2: 'a pause before opening', 3: 'a hard block' } as const;
const PHONE_PLATFORMS = ['android', 'ios', 'ipados', 'firefox-android', 'web'];

/** Platform ids (as in tools.json) that the user's answers cover. Websites work everywhere. */
export function userPlatforms(a: Answers): Set<string> {
  const p = new Set<string>(['web']);
  const map: Record<Device, string[]> = {
    android: ['android'], iphone: ['ios', 'ipados'], windows: ['windows'], mac: ['macos'],
    chrome: ['chrome', 'edge', 'brave'], firefox: ['firefox'], safari: ['safari'],
  };
  for (const d of a.devices) map[d].forEach((x) => p.add(x));
  if (a.devices.includes('firefox') && a.devices.includes('android')) p.add('firefox-android');
  if (a.where === 'phone') for (const x of [...p]) if (!PHONE_PLATFORMS.includes(x)) p.delete(x);
  return p;
}

function score(t: FinderTool, a: Answers, plats: Set<string>): { score: number; why: string[] } | null {
  const matched = t.platforms.filter((p) => plats.has(p));
  if (!matched.length) return null;
  if (a.budget !== 'paid' && t.costType === 'paid') return null;
  // Privacy tools only for privacy worries, and the other way round.
  if ((a.problem === 'privacy') !== t.problems.includes('privacy')) return null;

  const why: string[] = [];
  let s = 0;

  const deviceNames = a.devices.filter((d) => {
    const own = userPlatforms({ ...a, devices: [d] });
    return t.platforms.some((p) => p !== 'web' && own.has(p));
  }).map((d) => DEVICE_LABEL[d]);
  why.push(deviceNames.length ? `Works on your ${deviceNames.join(' and ')}` : 'Works in any web browser');

  if (t.problems.includes(a.problem)) { s += 5; why.push(`Made for ${PROBLEM_LABEL[a.problem]}`); }
  else if (t.problems.includes('everything')) { s += 2; why.push('Blocks or limits any app or site you pick'); }
  else return null;

  const free = t.costType === 'built-in' || t.costType === 'free' || t.costType === 'free-open-source';
  if (free) {
    s += 3;
    why.push(t.costType === 'built-in' ? 'Built in: nothing to install or pay' : t.costType === 'free-open-source' ? 'Free and open source' : 'Free, no subscription');
  } else if (t.costType === 'freemium') {
    s += a.budget === 'paid' ? 2 : 1;
    why.push(a.budget === 'paid' ? `Free version, or ${t.paidTier?.name} for ${t.paidTier?.price}` : `The free version works; ${t.paidTier?.name} costs ${t.paidTier?.price}`);
  } else { s += 1; why.push(`Paid: ${t.paidTier?.price ?? 'see tool page'}`); }

  if (a.when === 'night' && t.problems.includes('late-night')) { s += 2; why.push('Has a bedtime or sleep setting for your worst time, at night'); }
  if (a.when === 'study' && t.problems.includes('everything')) { s += 2; why.push('Can limit any app or site you pick while you study'); }

  // On a free budget, judge strictness by what the free version can do (e.g. Cold Turkey locks are Pro-only).
  const strictness = a.budget !== 'paid' && t.freeStrictness ? t.freeStrictness : t.strictness;
  if (strictness.includes(a.strict)) { s += 3; why.push(`Gives you ${STRICT_LABEL[a.strict]}, as you asked`); }
  else if (strictness.some((x) => Math.abs(x - a.strict) === 1)) {
    s += 1;
    const closest = strictness.reduce((c, x) => (Math.abs(x - a.strict) < Math.abs(c - a.strict) ? x : c));
    why.push(`${closest < a.strict ? 'Gentler' : 'Stricter'} than you asked: ${STRICT_LABEL[closest as Strict]}${strictness !== t.strictness ? ' in the free version' : ''}`);
  }

  if (t.accountRequired === 'no') { s += 1; why.push('No account needed'); }
  else if (t.accountRequired === 'optional') { s += 0.5; why.push('Account optional'); }
  if (t.costType === 'built-in') s += 1; // already on your device: least effort
  if (a.where === 'both' && t.platforms.some((p) => PHONE_PLATFORMS.includes(p) && p !== 'web') && t.platforms.some((p) => !PHONE_PLATFORMS.includes(p))) s += 1;

  return { score: s, why };
}

/** Top 3 tools for these answers, best first. Always includes a built-in tool when one fits. */
export function recommend(tools: FinderTool[], a: Answers): Pick3[] {
  const plats = userPlatforms(a);
  const ranked = tools
    .map((tool) => ({ tool, r: score(tool, a, plats) }))
    .filter((x): x is { tool: FinderTool; r: { score: number; why: string[] } } => x.r !== null)
    .sort((x, y) => y.r.score - x.r.score || x.tool.name.localeCompare(y.tool.name))
    .map(({ tool, r }) => ({ tool, score: r.score, why: r.why }));

  const top = ranked.slice(0, 3);
  const builtIn = ranked.find((x) => x.tool.costType === 'built-in');
  if (builtIn && !top.includes(builtIn)) top[Math.min(top.length, 2)] = builtIn;
  top.sort((x, y) => y.score - x.score);

  // Plan B: the best other match that shares a platform with this pick.
  return top.map((p) => ({
    ...p,
    planB: ranked.find((o) => o.tool.id !== p.tool.id && o.tool.platforms.some((x) => x !== 'web' && p.tool.platforms.includes(x) && plats.has(x)))?.tool,
  }));
}

/** Read answers from a URL query string; null if any answer is missing or invalid. */
export function parseAnswers(q: URLSearchParams): Answers | null {
  const where = q.get('where') as Where;
  const devices = (q.get('devices') ?? '').split(',').filter((d): d is Device => d in DEVICE_LABEL);
  const problem = q.get('problem') as Problem;
  const budget = q.get('budget') as Budget;
  const strict = Number(q.get('strict')) as Strict;
  const when = (q.get('when') ?? undefined) as When | undefined;
  if (when !== undefined && !(when in WHEN_LABEL)) return null;
  if (!['phone', 'laptop', 'both'].includes(where) || !devices.length || !(problem in PROBLEM_LABEL) || !['free', 'once', 'paid'].includes(budget) || ![1, 2, 3].includes(strict)) return null;
  return when ? { where, devices, problem, when, budget, strict } : { where, devices, problem, budget, strict };
}

export function toQuery(a: Answers) {
  return new URLSearchParams({ where: a.where, devices: a.devices.join(','), problem: a.problem, ...(a.when && { when: a.when }), budget: a.budget, strict: String(a.strict) }).toString();
}
