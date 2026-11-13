import { useEffect, useState } from 'preact/hooks';

// Theme and text size are one-of-three choices, so they're native radio buttons in a named fieldset.
// TalkBack and Narrator then announce e.g. "Dark, radio button, checked, 3 of 3, Colour theme",
// and arrow keys move between options. (Toggle buttons with aria-pressed were announced unclearly by TalkBack.)
type Theme = 'system' | 'light' | 'dark';
const THEMES: { value: Theme; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];
const SIZES = [
  { label: 'A', name: 'normal text' },
  { label: 'A+', name: 'large text' },
  { label: 'A++', name: 'larger text' },
];

function load(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* storage blocked: setting lasts for this page only */ }
}

const option = 'relative flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-border px-2 text-sm sm:min-h-8 sm:min-w-8 '
  + 'has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-on-accent has-[:checked]:font-bold '
  + 'has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)]';

// The real radio covers the whole option (invisible), so touch exploration in TalkBack lands on it.
const radio = 'absolute inset-0 m-0 cursor-pointer appearance-none opacity-0';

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

  return (
    <div class="flex flex-wrap items-center gap-3">
      <fieldset class="flex gap-1">
        <legend class="sr-only">Colour theme</legend>
        {THEMES.map((t) => (
          <label class={option}>
            <input type="radio" name="theme" value={t.value} class={radio} checked={theme === t.value} onChange={() => pickTheme(t.value)} />
            {t.label}<span class="sr-only"> theme</span>
          </label>
        ))}
      </fieldset>
      <fieldset class="flex gap-1" aria-describedby="size-help">
        <legend class="sr-only">Text size</legend>
        {SIZES.map((s, i) => (
          <label class={option}>
            <input type="radio" name="text-size" value={String(i)} class={radio} checked={size === i} onChange={() => pickSize(i)} />
            {s.label}<span class="sr-only"> ({s.name})</span>
          </label>
        ))}
      </fieldset>
      {/* Testers asked why these exist when Ctrl + "+" does: phones have no Ctrl key, and the choice sticks on every page. */}
      <p id="size-help" class="w-full text-sm text-muted sm:w-auto">A+ and A++ enlarge text on every page, even on phones with no Ctrl + "+".</p>
    </div>
  );
}
