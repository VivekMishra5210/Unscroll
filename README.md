# Unscroll

**Pick the right tool. Set it up in 5 minutes. Make it stick.**

A digital wellness resource hub for Indian college students. It helps you choose and set up screen-time controls, focus apps, browser blockers, bedtime routines and privacy tools, with a Tool Finder quiz, an honest comparison of 12 tools and step-by-step guides with screenshots.

- Live site: https://unscroll-pi.vercel.app
- Evidence for assessors: https://unscroll-pi.vercel.app/evidence (files in [`evidence/`](evidence/README.md))

## Run it

Needs Node 22.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # checks types and data, builds to dist/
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
| `npm run sus` | SUS scores from the tester form export |

Tool data lives in `data/tools.json` and is checked against a schema at build time. Every fact has a source, a source type and the date it was checked. The site uses no cookies, analytics, trackers or third-party fonts.
