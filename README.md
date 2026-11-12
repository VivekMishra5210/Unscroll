# Unscroll

**Pick the right tool. Set it up in 5 minutes. Make it stick.**

**Live site: https://unscroll-pi.vercel.app**

Unscroll is a digital wellness resource hub for Indian college students, most of whom use an Android phone, a Windows laptop and Chrome. Instead of a list of links, it helps you **choose** a tool that fits your problem and **set it up** step by step, with honest notes on cost, privacy and limits.

It was built as a university project from a real student survey, official product information checked by hand, and setup guides tested on our own phone and laptop.

## What's on the site

| Page | What it does |
|---|---|
| [Home](https://unscroll-pi.vercel.app/) | The three ways in: find a tool, compare tools, set one up |
| [Find a tool](https://unscroll-pi.vercel.app/find) | A short quiz that recommends a tool, says why it fits and gives a Plan B. Works without JavaScript too |
| [Tools](https://unscroll-pi.vercel.app/tools) | 12 tools with filters; each has a page with key facts, a strictness meter, privacy, limitations, accessibility, what we saw on our devices, and sources with dates checked |
| [Compare](https://unscroll-pi.vercel.app/compare) | Side-by-side comparison of all tools, pick any 3, download as CSV |
| [Guides](https://unscroll-pi.vercel.app/guides) | 5 step-by-step setup guides with blurred, highlighted screenshots, tick-off steps, troubleshooting, undo steps and a print-friendly layout |
| [Habits](https://unscroll-pi.vercel.app/habits) | Habit tips that help a tool stick |
| [About](https://unscroll-pi.vercel.app/about) | Survey results (as percentages) and how the hub was made |
| [Privacy](https://unscroll-pi.vercel.app/privacy) | No cookies, no analytics, no trackers, no third-party fonts |
| [Evidence](https://unscroll-pi.vercel.app/evidence) | Everything an assessor needs: comparison, sources, link checks, accessibility, user testing and revisions |

### The 12 tools

Android Digital Wellbeing · iPhone Screen Time · Instagram's built-in time tools · Google Security & Privacy Checkup · ScreenZen · Unhook · LeechBlock NG · Have I Been Pwned · Forest · Freedom · Cold Turkey Blocker · Bitwarden

Cost labels are strict: if a key feature (scheduling, locking, blocking several apps) costs money, the tool is **Freemium**, never "Free".

### The 5 guides

1. Put a daily timer on any app, and calm your nights with Digital Wellbeing (Android)
2. Get Instagram to remind you, and go quiet at night (Instagram app)
3. Block distracting sites while you study (LeechBlock NG, laptop)
4. Watch the lecture, skip the Shorts (Unhook, laptop)
5. Check if your email was in a data breach (Have I Been Pwned)

## Accessibility and privacy

- Built to **WCAG 2.2 AA**: keyboard, skip link, visible focus, 320px reflow, 200% and 400% zoom, contrast-checked colours, and tested with TalkBack (Android) and Narrator (Windows). Results: [accessibility checklist](evidence/accessibility-checklist.md).
- Light and dark themes, plus three text sizes. Colour is never the only signal; cost badges use colour, text and an icon.
- Motion is small and switches off under "reduce motion".
- No cookies, analytics, trackers or external CDNs. Fonts are self-hosted. Your theme, text size and ticked guide steps are saved only in your own browser.
- Every screenshot was viewed and privacy-checked before publishing, with status bars cropped and personal details blurred. Logs: [guide screenshots](evidence/screenshot-privacy-log.md) and [tool-check screenshots](evidence/verification/README.md).

## Evidence

All evidence is on the [live evidence page](https://unscroll-pi.vercel.app/evidence) and in [`evidence/`](evidence/README.md):

- Resource comparison (CSV and Markdown) and sources with dates checked
- The student's own verification log, with blurred screenshots
- Link test records (before and after user testing)
- Accessibility checklist, axe report and contrast report
- User-testing protocol, anonymised feedback and SUS scores
- Changelog of revisions, with before and after screenshots
- Survey summary, as percentages only

## Run it locally

Needs Node 22.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # checks types, data and screenshots, builds to dist/
npm run evidence   # every check and export, then evidence/README.md
```

| Command | What it does |
|---|---|
| `npm test` / `npm run test:unit` | Browser tests / unit tests (survey numbers, Tool Finder, screenshots, SUS) |
| `npm run check:links [v1.0\|v1.1]` | Link test record → `evidence/link-test-record-<version>.md/.csv` |
| `npm run check:a11y` | axe on every page, both themes, phone and desktop, plus 320px reflow |
| `npm run check:contrast` | WCAG contrast of every colour pair |
| `npm run snap [v1.0\|v1.1]` | Page screenshots → `evidence/screens/<version>/` |
| `npm run screenshots` | Guide screenshots → privacy-safe copies + privacy log |
| `npm run screenshots:verification` | Tool-check screenshots → blurred copies in `evidence/verification/` |
| `npm run sus` | SUS scores from the tester form export |
| `npx vercel --prod` | Deploy |

Raw screenshots (`inputs/guides/*/*.jpeg`, `inputs/verification/`, `inputs/feedback/`) are not in the repo because they show personal details. Only the processed copies are committed.

## How it's built

Astro 5 (static) · TypeScript · Tailwind CSS v4 · MDX content collections with Zod schemas · Preact islands for the quiz, filters, compare picker and display controls · Playwright + axe-core · sharp · Vercel.

```
data/        tools.json (12 tools, schema-checked), categories, survey summary
src/         pages, components, guides (MDX), processed guide screenshots
scripts/     survey, exports, link/a11y/contrast checks, screenshots, SUS
tests/       Playwright and unit tests
evidence/    generated evidence pack
tools/       create_tester_form.gs (Google Form for user testing)
```

Every tool fact in `data/tools.json` has a source, a source type and the date it was checked; the build fails if one is missing.
