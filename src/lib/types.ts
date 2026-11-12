// Schemas for data/tools.json and data/categories.json (spec §4.1, §4.5).
// Used by src/content.config.ts, so `astro build` fails if any tool breaks these rules.
import { z } from 'astro/zod';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');

export const PLATFORMS = ['android', 'ios', 'ipados', 'windows', 'macos', 'linux', 'chromeos', 'web', 'chrome', 'edge', 'firefox', 'firefox-android', 'brave', 'safari', 'opera'] as const;
export const COST_TYPES = ['built-in', 'free', 'free-open-source', 'freemium', 'paid'] as const;
export const PROBLEMS = ['instagram', 'youtube', 'notifications', 'late-night', 'everything', 'privacy'] as const;
export const GUIDE_IDS = ['g1', 'g2', 'g3', 'g4', 'g5'] as const;

export const sourceSchema = z
  .object({
    label: z.string().min(1),
    // official = product site/help centre · store = official store listing · device = checked by us on our own device
    type: z.enum(['official', 'store', 'third-party', 'device']),
    url: z.string().url().optional(),
    checked: isoDate,
    screenshot: z.string().optional(), // file in evidence/verification/ (raw original in inputs/verification/, gitignored)
    note: z.string().optional(),
  })
  .refine((s) => s.type === 'device' || s.url, { message: 'Non-device sources need a url' });

export const toolSchema = z
  .object({
    name: z.string().min(1),
    category: z.string().min(1), // must match an id in data/categories.json (checked in content.config.ts)
    oneLiner: z.string().min(1),
    purpose: z.string().min(1),
    platforms: z.array(z.enum(PLATFORMS)).min(1),
    platformNotes: z.string().optional(),
    costType: z.enum(COST_TYPES),
    costDetails: z.string().min(1),
    paidTier: z
      .object({ name: z.string(), price: z.string(), adds: z.array(z.string()).min(1), trial: z.string().optional() })
      .optional(),
    openSource: z.boolean(),
    licence: z.string().optional(),
    accountRequired: z.enum(['no', 'optional', 'yes']),
    accountNote: z.string().optional(),
    dataCollected: z.string().min(1),
    permissions: z.array(z.string()),
    accessibility: z.object({ developer: z.string().nullable(), ourCheck: z.string().nullable() }),
    strictness: z.array(z.union([z.literal(1), z.literal(2), z.literal(3)])).min(1), // 1 reminder · 2 friction · 3 hard block
    freeStrictness: z.array(z.union([z.literal(1), z.literal(2), z.literal(3)])).optional(), // Freemium: how strict the free version alone gets
    setupMinutes: z.number().int().positive().optional(), // only for guided tools, timed by the student
    limitations: z.array(z.string()).min(1),
    bestFor: z.string().min(1),
    skipIf: z.string().min(1),
    makeItStick: z.array(z.string()).min(1),
    deviceNotes: z.array(z.string()).optional(), // what we saw on our own phones/laptop
    findIt: z.string().optional(), // where to find a built-in tool (shown in Tool Finder results)
    guideId: z.enum(GUIDE_IDS).nullable(),
    problems: z.array(z.enum(PROBLEMS)).min(1), // used by the Tool Finder
    sources: z.array(sourceSchema).min(1),
    checked: isoDate,
    verify: z.array(z.string()).default([]), // field names still unverified; shown as "Unverified" on the site
  })
  .superRefine((t, ctx) => {
    // Spec §4.2: Freemium/Paid must say exactly what costs money; Free/Built-in can't have a paid tier.
    const paid = t.costType === 'freemium' || t.costType === 'paid';
    if (paid && !t.paidTier) ctx.addIssue({ code: 'custom', path: ['paidTier'], message: `${t.costType} tools must list their paid tier` });
    if (!paid && t.paidTier) ctx.addIssue({ code: 'custom', path: ['costType'], message: 'A tool with a paid tier is Freemium or Paid, never Free/Built-in' });
    if (t.costType === 'free-open-source' && !t.openSource) ctx.addIssue({ code: 'custom', path: ['openSource'], message: 'free-open-source needs openSource: true' });
    if (t.openSource && !t.licence) ctx.addIssue({ code: 'custom', path: ['licence'], message: 'Open-source tools need a licence' });
  });

export const categorySchema = z.object({
  name: z.string(),
  problem: z.string(),
  icon: z.string(), // Lucide icon name
  order: z.number().int(),
});

const pct = z.number().min(0).max(100);
// Guides (spec §6.2). Screenshot details live in frontmatter so the build fails if any alt text is missing.
export const guideSchema = z
  .object({
    title: z.string().min(1), // an outcome, e.g. "Stop Instagram at 30 minutes a day"
    toolId: z.string(),
    order: z.number().int().min(1).max(5),
    summary: z.string().min(1),
    draft: z.boolean(), // true until the student confirms the steps on their own device
    testedOn: z.string().optional(), // e.g. "Redmi Note 13 5G, HyperOS 3.0.4.0, Android 15"
    testedDate: isoDate.optional(),
    minutes: z.number().int().positive().optional(), // timed by the student
    difficulty: z.enum(['Easy', 'Medium']),
    before: z.array(z.string()).min(1).max(3),
    shots: z.record(z.string(), z.object({
      alt: z.string().min(15, 'Alt text must describe what is on screen and what to tap'),
      caption: z.string().optional(),
      highlight: z.object({ x: pct, y: pct, w: pct, h: pct }).optional(), // % of the processed image
    })).default({}),
    troubleshooting: z.array(z.object({ problem: z.string(), fix: z.string() })).min(1).max(4),
    undo: z.array(z.string()).min(1),
    makeItStick: z.array(z.string()).min(1).max(3),
    next: z.array(z.object({ label: z.string(), href: z.string() })).min(1),
  })
  .superRefine((g, ctx) => {
    if (!g.draft && (!g.testedOn || !g.testedDate || !g.minutes))
      ctx.addIssue({ code: 'custom', path: ['draft'], message: 'Published guides need testedOn, testedDate and minutes (from the student)' });
  });

export type Tool = z.infer<typeof toolSchema> & { id: string };
export type Guide = z.infer<typeof guideSchema> & { id: string };
export type Source = z.infer<typeof sourceSchema>;
export type Category = z.infer<typeof categorySchema> & { id: string };
