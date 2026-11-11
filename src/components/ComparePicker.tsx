import { useEffect, useState } from 'preact/hooks';

type Row = { label: string; values: Record<string, string> };
interface Props { tools: { id: string; name: string }[]; rows: Row[] }
const MAX = 3;

// Pick up to 3 tools and see them side by side. Choice lives in the URL (?pick=a,b,c), nothing is stored.
export default function ComparePicker({ tools, rows }: Props) {
  const [pick, setPick] = useState<string[]>([]);

  useEffect(() => {
    const ids = new URLSearchParams(location.search).get('pick')?.split(',') ?? [];
    setPick(ids.filter((id) => tools.some((t) => t.id === id)).slice(0, MAX));
  }, []);

  const toggle = (id: string) => {
    const next = pick.includes(id) ? pick.filter((p) => p !== id) : [...pick, id].slice(0, MAX);
    setPick(next);
    const url = new URL(location.href);
    if (next.length) url.searchParams.set('pick', next.join(','));
    else url.searchParams.delete('pick');
    history.replaceState(history.state, '', url);
  };

  const chosen = pick.map((id) => tools.find((t) => t.id === id)!);
  return (
    <div>
      <fieldset>
        <legend class="font-bold">Choose up to {MAX} tools</legend>
        <p class="text-sm text-muted" aria-live="polite">{pick.length} of {MAX} chosen{pick.length === MAX ? '. Untick one to choose another.' : ''}</p>
        <div class="mt-2 grid gap-x-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <label class="flex min-h-11 sm:min-h-8 items-center gap-2 cursor-pointer">
              <input type="checkbox" class="size-5 accent-[var(--accent)]" checked={pick.includes(t.id)} disabled={!pick.includes(t.id) && pick.length >= MAX} onChange={() => toggle(t.id)} />
              {t.name}
            </label>
          ))}
        </div>
      </fieldset>

      {chosen.length >= 2 ? (
        <div class="mt-6 overflow-x-auto">
          <table class="w-full min-w-[40rem] text-left text-base">
            <caption class="text-left font-bold mb-2">Side by side: {chosen.map((t) => t.name).join(', ')}</caption>
            <thead>
              <tr class="border-b-2 border-border">
                <th scope="col" class="py-2 pr-3 w-40">Criterion</th>
                {chosen.map((t) => <th scope="col" class="py-2 pr-3"><a href={`/tools/${t.id}`}>{t.name}</a></th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const vals = chosen.map((t) => r.values[t.id]);
                const differs = new Set(vals).size > 1;
                return (
                  <tr class={`border-b border-border align-top ${differs ? 'bg-surface' : ''}`}>
                    <th scope="row" class="py-2 pr-3">
                      {r.label}
                      <span class={`block text-sm font-normal ${differs ? 'text-freemium' : 'text-muted'}`}>{differs ? '≠ Different' : '= Same'}</span>
                    </th>
                    {vals.map((v) => <td class="py-2 pr-3">{v}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p class="mt-4">Pick at least 2 tools to see them side by side.</p>
      )}
    </div>
  );
}
