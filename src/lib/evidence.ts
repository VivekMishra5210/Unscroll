// The generated evidence pack (evidence/*.md, *.csv), read at build time so /evidence pages always match the files.
// A file that hasn't been generated yet is simply absent; pages show "not generated yet" instead of failing.
const raw = import.meta.glob<string>(['/evidence/**/*.{md,csv}', '/inputs/evidence/verification-log.md'], { query: '?raw', import: 'default', eager: true });
const md = import.meta.glob<{ compiledContent: () => Promise<string> | string }>(['/evidence/**/*.md', '/inputs/evidence/verification-log.md'], { eager: true });

/** Files keyed by path under evidence/ ("testing/sus-results.md"); the student's verification log is "verification-log.md". */
export const EVIDENCE_FILES: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([p, text]) => [p.replace(/^\/(inputs\/)?evidence\//, ''), text]),
);

export const evidenceUrl = (file: string) => `/evidence/files/${file}`;

/** Rendered HTML of an evidence Markdown file, with wide tables made scrollable and keyboard-reachable. */
export async function evidenceHtml(file: string): Promise<string | null> {
  const mod = md[`/evidence/${file}`] ?? (file === 'verification-log.md' ? md['/inputs/evidence/verification-log.md'] : undefined);
  if (!mod) return null;
  // Name each scroll region after the heading above it, so several reports on one page stay distinct landmarks.
  let heading = file;
  const seen = new Map<string, number>();
  return (await mod.compiledContent())
    .replace(/<h\d[^>]*>([\s\S]*?)<\/h\d>|<table>/g, (m, h?: string) => {
      if (h !== undefined) { heading = h.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;').trim(); return m; }
      const n = (seen.get(heading) ?? 0) + 1;
      seen.set(heading, n);
      return `<div class="table-wrap" role="region" tabindex="0" aria-label="${heading}${n > 1 ? ` (${n})` : ''}: table"><table>`;
    })
    .replace(/<\/table>/g, '</table></div>')
    .replace(/<th>/g, '<th scope="col">');
}

/** Link record versions present (v1.0 before testing, v1.1 after revisions). */
export const linkVersions = ['v1.0', 'v1.1'].filter((v) => `link-test-record-${v}.md` in EVIDENCE_FILES);
