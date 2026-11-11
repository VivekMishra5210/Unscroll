import { useEffect, useState } from 'preact/hooks';

type Theme = 'system' | 'light' | 'dark';
const THEMES: Theme[] = ['system', 'light', 'dark'];
const SIZES = [
  { label: 'A', name: 'normal' },
  { label: 'A+', name: 'large' },
  { label: 'A++', name: 'larger' },
];

function load(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* storage blocked: setting lasts for this page only */ }
}

export default function DisplayControls() {
  const [theme, setTheme] = useState<Theme>('system');
  const [size, setSize] = useState(0);

  useEffect(() => {
    const t = load('theme');
    if (t === 'light' || t === 'dark') setTheme(t);
    setSize(Number(load('size')) || 0);
  }, []);

  const pickTheme = (t: Theme) => {
    setTheme(t);
    save('theme', t);
    if (t === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = t;
  };
  const pickSize = (s: number) => {
    setSize(s);
    save('size', String(s));
    document.documentElement.dataset.size = String(s);
  };

  const btn = 'min-h-11 min-w-11 px-2 rounded-md border border-border text-sm sm:min-h-8 sm:min-w-8';
  const on = 'bg-accent text-on-accent border-accent';

  return (
    <div class="flex flex-wrap items-center gap-3">
      <div role="group" aria-label="Colour theme" class="flex gap-1">
        {THEMES.map((t) => (
          <button type="button" aria-pressed={theme === t} class={`${btn} ${theme === t ? on : ''}`} onClick={() => pickTheme(t)}>
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Text size" class="flex gap-1">
        {SIZES.map((s, i) => (
          <button type="button" aria-pressed={size === i} class={`${btn} ${size === i ? on : ''}`} onClick={() => pickSize(i)}>
            {s.label}<span class="sr-only"> ({s.name} text)</span>
          </button>
        ))}
      </div>
    </div>
  );
}
