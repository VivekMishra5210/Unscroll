import { useEffect, useRef, useState } from 'preact/hooks';
import { PackageCheck, BadgeCheck, Code, CircleDollarSign, CreditCard } from 'lucide-static';
import { COST } from '../lib/labels';
import {
  recommend, parseAnswers, toQuery, DEVICE_LABEL, PHONE_DEVICES, COMPUTERS, BROWSERS, LAPTOP_DEVICES, PROBLEM_LABEL, WHEN_LABEL,
  type Answers, type Device, type FinderTool, type Pick3,
} from '../lib/recommend';

interface Props { tools: FinderTool[]; guides: { id: string; title: string; n: number; published: boolean }[] }
type Draft = Partial<Answers>;

const ICONS: Record<string, string> = { 'built-in': PackageCheck, free: BadgeCheck, 'free-open-source': Code, freemium: CircleDollarSign, paid: CreditCard };
const icon = (svg: string) => svg.replace('<svg', '<svg aria-hidden="true" focusable="false" width="16" height="16"');

const dev = (list: Device[]) => list.map((d) => [d, DEVICE_LABEL[d]]);
// Device questions write into `devices`; `group` is the slice of devices each one owns.
const ALL_STEPS = [
  { key: 'where', num: 1, q: "Where's the problem?", options: [['phone', 'My phone'], ['laptop', 'My laptop'], ['both', 'Both']] },
  { key: 'phone', num: 2, q: 'Which phone?', group: PHONE_DEVICES, options: dev(PHONE_DEVICES), show: (d: Draft) => d.where !== 'laptop' },
  { key: 'laptop', num: 2, q: 'Which laptop?', group: COMPUTERS, options: dev(COMPUTERS), show: (d: Draft) => d.where !== 'phone' },
  { key: 'browser', num: 2, q: 'Which browser?', hint: 'Pick all you use.', group: BROWSERS, multi: true, options: dev(BROWSERS), show: (d: Draft) => d.where !== 'phone' },
  { key: 'problem', num: 3, q: 'What pulls you in the most?', options: Object.entries({ instagram: 'Instagram and Reels', youtube: 'YouTube and Shorts', notifications: 'Notifications', 'late-night': 'Late-night scrolling', everything: 'Everything, honestly', privacy: 'Privacy worries' }) },
  { key: 'when', num: 4, q: 'When is it worst?', options: Object.entries(WHEN_LABEL) },
  { key: 'budget', num: 5, q: "What's your budget?", options: [['free', 'Free only'], ['once', 'A small one-time payment is OK (under ₹100)'], ['paid', 'Paying is OK']] },
  { key: 'strict', num: 6, q: 'How strict should it be?', options: [['1', 'A gentle reminder'], ['2', 'A pause before opening'], ['3', "A hard block I can't easily undo"]] },
] as const;
// Phone, laptop and browser share number 2, so the total stays 6 whatever you answer first (testers saw "of 8" turn into "of 6").
const TOTAL = ALL_STEPS[ALL_STEPS.length - 1].num;
type Step = (typeof ALL_STEPS)[number];
const has = <K extends string>(s: Step, k: K): s is Extract<Step, Record<K, unknown>> => k in s;

export default function ToolFinder({ tools, guides }: Props) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>({});
  const [results, setResults] = useState<Pick3[] | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const focusRef = useRef<HTMLElement>(null);
  const moved = useRef(false);

  // Answers in the URL → show results straight away (shareable, testable).
  useEffect(() => {
    const a = parseAnswers(new URLSearchParams(location.search));
    if (a) { setDraft(a); setResults(recommend(tools, a)); }
  }, []);
  // Move focus to the new question or the results after each step (not on first load).
  useEffect(() => { if (moved.current) focusRef.current?.focus(); }, [step, results]);

  const STEPS = ALL_STEPS.filter((x) => !has(x, 'show') || x.show(draft));
  const s = STEPS[Math.min(step, STEPS.length - 1)];
  const group = has(s, 'group') ? (s.group as readonly Device[]) : null;
  const multi = has(s, 'multi');
  const value = draft[s.key as keyof Draft];
  const answered = group ? !!draft.devices?.some((d) => group.includes(d)) : value !== undefined;

  const set = (key: keyof Draft, v: string) => {
    setError('');
    setDraft((d) => {
      if (key === 'where') {
        const allowed = v === 'phone' ? PHONE_DEVICES : v === 'laptop' ? LAPTOP_DEVICES : [...PHONE_DEVICES, ...LAPTOP_DEVICES];
        return { ...d, where: v as Answers['where'], devices: d.devices?.filter((x) => allowed.includes(x)) };
      }
      if (key === 'strict') return { ...d, strict: Number(v) as Answers['strict'] };
      return { ...d, [key]: v };
    });
  };
  const pickDevice = (dev: Device) => {
    setError('');
    setDraft((d) => {
      const cur = d.devices ?? [];
      if (multi) return { ...d, devices: cur.includes(dev) ? cur.filter((x) => x !== dev) : [...cur, dev] };
      return { ...d, devices: [...cur.filter((x) => !group!.includes(x)), dev] }; // one phone, one laptop
    });
  };

  const next = (e: Event) => {
    e.preventDefault();
    if (!answered) { setError(multi ? 'Pick at least one to continue.' : 'Pick an answer to continue.'); return; }
    moved.current = true;
    if (step < STEPS.length - 1) { setStep(step + 1); return; }
    const a = draft as Answers;
    history.replaceState(history.state, '', `?${toQuery(a)}`);
    setResults(recommend(tools, a));
  };
  const back = () => { moved.current = true; setError(''); setStep(step - 1); };
  const restart = () => { moved.current = true; setResults(null); setStep(0); history.replaceState(history.state, '', location.pathname); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(location.href); setCopied('Link copied.'); }
    catch { setCopied('Copy the address from your browser bar to share these results.'); }
  };

  if (results) {
    const a = draft as Answers;
    const summary = [a.devices.map((d) => DEVICE_LABEL[d]).join(', '), PROBLEM_LABEL[a.problem], a.when && WHEN_LABEL[a.when].toLowerCase(), { free: 'free only', once: 'small one-time OK', paid: 'paying is OK' }[a.budget], ['', 'gentle reminder', 'pause before opening', 'hard block'][a.strict]];
    return (
      <section aria-labelledby="results-h">
        <h2 id="results-h" ref={focusRef as any} tabIndex={-1} class="text-3xl font-bold">Your top picks</h2>
        <p class="mt-2 text-muted">For: {summary.filter(Boolean).join(' · ')}</p>
        {a.budget === 'once' && <p class="mt-2">None of the paid upgrades we found cost under ₹100, so these picks work for free.</p>}
        <p class="mt-3 flex flex-wrap gap-3">
          <button type="button" onClick={restart} class="min-h-11 rounded-md border border-border px-4 font-semibold">Change answers</button>
          <button type="button" onClick={copy} class="min-h-11 rounded-md border border-border px-4 font-semibold">Copy link to these results</button>
          <span aria-live="polite" class="self-center text-base">{copied}</span>
        </p>
        {results.length === 0 ? (
          <p class="mt-6">We couldn't find a tool that fits all of that. Try "Both" or another device, or <a href="/tools">browse all tools</a>.</p>
        ) : (
          <ol class="mt-6 grid gap-5">
            {results.map((r, i) => {
              const c = COST[r.tool.costType];
              const g = guides.find((x) => x.id === r.tool.guideId);
              return (
                <li class="bg-surface rounded-2xl border border-border p-5 sm:p-6">
                  <p class="text-sm font-semibold text-muted">Pick {i + 1}</p>
                  <h3 class="mt-1 text-2xl font-bold"><a href={`/tools/${r.tool.id}`} class="text-text">{r.tool.name}</a></h3>
                  <p class="mt-1">{r.tool.oneLiner}</p>
                  <p class="mt-3">
                    <span class={`inline-flex items-center gap-1 rounded-full border border-current px-2.5 py-0.5 text-sm font-semibold ${c.cls}`}>
                      <span dangerouslySetInnerHTML={{ __html: icon(ICONS[r.tool.costType]) }} />{c.label}
                    </span>
                  </p>
                  <h4 class="mt-4 font-bold">Why this fits you</h4>
                  <ul class="mt-1 list-disc pl-5 space-y-1">{r.why.map((w) => <li>{w}</li>)}</ul>
                  {r.tool.findIt && <p class="mt-3"><strong>Where to find it:</strong> {r.tool.findIt}</p>}
                  {g && (g.published
                    ? <p class="mt-3"><strong>Start with</strong> <a href={`/guides/${g.id}`}>Guide {g.n}: {g.title}</a></p>
                    : <p class="mt-3"><strong>Start with Guide {g.n}:</strong> {g.title} <span class="text-muted">(coming soon; <a href={`/guides#${g.id}`}>see guides</a>)</span></p>)}
                  {r.planB && <p class="mt-3"><strong>Plan B:</strong> if this doesn't work on your device, try <a href={`/tools/${r.planB.id}`}>{r.planB.name}</a>.</p>}
                  <p class="mt-4"><a href={`/tools/${r.tool.id}`}>Full details for {r.tool.name}</a></p>
                </li>
              );
            })}
          </ol>
        )}
        <p class="mt-6 text-base text-muted">How we pick: tools must work on your devices and fit your problem and budget. Then they score points for matching how strict you want it, being free or built in, and not needing an account. <a href="/about#criteria">Our criteria</a></p>
      </section>
    );
  }

  const opts = s.options as unknown as [string, string][];
  const errId = 'finder-error';
  return (
    <form onSubmit={next} noValidate>
      <p class="font-semibold">Question {s.num} of {TOTAL}</p>
      <div class="mt-2 h-2 rounded-full bg-border/40" aria-hidden="true">
        <div class="h-2 rounded-full bg-accent transition-[width]" style={{ width: `${(s.num / TOTAL) * 100}%` }} />
      </div>
      <fieldset class="mt-6" aria-describedby={error ? errId : undefined}>
        <legend ref={focusRef as any} tabIndex={-1} class="text-2xl font-bold">{s.q}</legend>
        {'hint' in s && <p class="mt-1 text-muted">{s.hint}</p>}
        <div class="mt-4 grid gap-2 sm:grid-cols-2">
          {opts.map(([v, label]) => {
            const checked = group ? !!draft.devices?.includes(v as Device) : String(value) === v;
            return (
              <label class={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2 ${checked ? 'border-accent border-2 bg-surface' : 'border-border'}`}>
                <input
                  type={multi ? 'checkbox' : 'radio'}
                  name={s.key}
                  value={v}
                  checked={checked}
                  onChange={() => (group ? pickDevice(v as Device) : set(s.key as keyof Draft, v))}
                  class="size-5 accent-[var(--accent)]"
                />
                {label}
              </label>
            );
          })}
        </div>
      </fieldset>
      {error && <p id={errId} role="alert" class="mt-3 font-semibold text-paid">{error}</p>}
      <div class="mt-6 flex flex-wrap gap-3">
        {step > 0 && <button type="button" onClick={back} class="min-h-11 rounded-lg border border-border px-5 font-semibold">Back</button>}
        <button type="submit" class="min-h-11 rounded-lg bg-accent px-5 font-semibold text-on-accent">{step === STEPS.length - 1 ? 'See my picks' : 'Next'}</button>
      </div>
    </form>
  );
}
