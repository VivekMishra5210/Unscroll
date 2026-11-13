# Graph Report - unscroll  (2026-11-13)

## Corpus Check
- 109 files · ~76,105 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: .csv 5, (none) 2, .css 1)

## Summary
- 578 nodes · 852 edges · 47 communities (33 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `52c20837`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scripts
- sources.astro
- Base.astro
- CLAUDE.md — Unscroll (Digital Wellness Resource Hub)
- check-links.mjs
- tsconfig.json
- survey.test.mjs
- spec.md — Digital Wellness Resource Hub ("Unscroll")
- Resource comparison
- todo.mjs
- guides/[id].astro
- All questions
- evidence/README.md
- Verification log: official product information
- labels.ts
- recommend.ts
- package.json
- tools/[id].astro
- Sources and dates checked
- astro
- Your guide inputs: what to put here
- dependencies
- README.md
- Test protocol
- Unscroll
- Version 1.0: before user testing
- check-contrast.mjs
- preact
- about.astro
- Evidence pack
- data.ts
- observations.md
- Unscroll: a digital wellness resource hub for Indian college students
- compare.astro
- DisplayControls.tsx
- form-responses.md
- sus-results.md

## God Nodes (most connected - your core abstractions)
1. `scripts` - 18 edges
2. `spec.md — Digital Wellness Resource Hub ("Unscroll")` - 18 edges
3. `Sources and dates checked` - 14 edges
4. `getTools()` - 13 edges
5. `Resource comparison` - 13 edges
6. `All questions` - 13 edges
7. `getGuides()` - 12 edges
8. `Unscroll: a digital wellness resource hub for Indian college students` - 12 edges
9. `CLAUDE.md — Unscroll (Digital Wellness Resource Hub)` - 10 edges
10. `recommend()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `8. Accessibility (WCAG 2.2 AA): requirements` --references--> `main()`  [INFERRED]
  spec.md → scripts/process-screenshots.mjs
- `15. Instructions for creating CLAUDE.md` --references--> `dev()`  [INFERRED]
  spec.md → src/components/ToolFinder.tsx
- `ids()` --calls--> `recommend()`  [EXTRACTED]
  tests/recommend.test.ts → src/lib/recommend.ts
- `getStaticPaths()` --calls--> `getTools()`  [EXTRACTED]
  src/pages/tools/[id].astro → src/lib/data.ts
- `getStaticPaths()` --calls--> `getGuides()`  [EXTRACTED]
  src/pages/guides/[id].astro → src/lib/data.ts

## Import Cycles
- None detected.

## Communities (47 total, 14 thin omitted)

### Community 0 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, check:a11y, check:contrast, check:links, dev, evidence, export:comparison (+10 more)

### Community 1 - "sources.astro"
Cohesion: 0.06
Nodes (34): all, groups, tools, TYPE, unverified, Props, categories, categoryIds (+26 more)

### Community 2 - "Base.astro"
Cohesion: 0.08
Nodes (16): csv, Props, Props, updated, EVIDENCE_FILES, evidenceHtml(), evidenceUrl(), linkVersions (+8 more)

### Community 3 - "CLAUDE.md — Unscroll (Digital Wellness Resource Hub)"
Cohesion: 0.18
Nodes (10): Ask the student, CLAUDE.md — Unscroll (Digital Wellness Resource Hub), Commands, Directory map, graphify, Non-negotiables, Phase checklist (spec §14), Stack (+2 more)

### Community 4 - "check-links.mjs"
Cohesion: 0.05
Nodes (32): @axe-core/playwright@^4.14.0, @axe-core/playwright, @playwright/test, bad, reflow, results, routes, rows (+24 more)

### Community 5 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): astro/tsconfigs/strict, compilerOptions, jsx, jsxImportSource, exclude, extends, include

### Community 6 - "survey.test.mjs"
Cohesion: 0.10
Nodes (16): csv, [head, ...rows], describe(), main(), processImage(), BLUR, rows, parseCsv() (+8 more)

### Community 7 - "spec.md — Digital Wellness Resource Hub ("Unscroll")"
Cohesion: 0.05
Nodes (42): 0. TL;DR, 10.1 Protocol (put on /evidence/testing and in `evidence/testing/protocol.md`), 10.2 Tester form, 10.3 Records (student supplies real data; Claude Code formats), 10. User testing (3–5 students), feedback and revisions, 11.1 Report (`report/REPORT.md` → export to .docx and .pdf with pandoc if available), 11.2 Presentation (8–10 slides + live demo), 11. Report and presentation (drafts generated from evidence; student edits) (+34 more)

### Community 8 - "Resource comparison"
Cohesion: 0.15
Nodes (13): Android Digital Wellbeing, Bitwarden, Cold Turkey Blocker, Forest, Freedom, Google Security Checkup & Privacy Checkup, Have I Been Pwned, Instagram's built-in time tools (+5 more)

### Community 10 - "guides/[id].astro"
Cohesion: 0.14
Nodes (6): images, Props, Props, Guide, getStaticPaths(), { guide: g }

### Community 11 - "All questions"
Cohesion: 0.12
Nodes (16): All questions, Data-collection worry (1 = not worried, 5 = very), Devices used regularly (multiple choice), Features used (multiple choice), Key figures, Main browser, Open answers (verbatim), Phone hours a day (not study) (+8 more)

### Community 12 - "evidence/README.md"
Cohesion: 0.13
Nodes (6): Automated accessibility report (axe), Contrast report, Link test record (v1.0), Link test record (v1.1), Anonymised tester feedback, Issues from user testing

### Community 13 - "Verification log: official product information"
Cohesion: 0.50
Nodes (3): Still to do (⏳), Verification log: official product information, What these checks changed in the hub

### Community 14 - "labels.ts"
Cohesion: 0.16
Nodes (17): Props, SHORT, guide, Props, criteria(), Criterion, ACCOUNT, GUIDES (+9 more)

### Community 15 - "recommend.ts"
Cohesion: 0.09
Nodes (38): ALL_STEPS, Draft, has(), icon(), ICONS, Props, Step, ToolFinder() (+30 more)

### Community 16 - "package.json"
Cohesion: 0.21
Nodes (11): devDependencies, @astrojs/check@^0.9.12, @playwright/test@^1.65.0, @types/node@^22.20.5, typescript@^5.9.3, name, private, type (+3 more)

### Community 17 - "tools/[id].astro"
Cohesion: 0.14
Nodes (11): Props, html, Props, Props, isUnverified(), deviceSources, getStaticPaths(), guideIndex (+3 more)

### Community 18 - "Sources and dates checked"
Cohesion: 0.14
Nodes (14): Android Digital Wellbeing (`/tools/digital-wellbeing`), Bitwarden (`/tools/bitwarden`), Cold Turkey Blocker (`/tools/cold-turkey`), Forest (`/tools/forest`), Freedom (`/tools/freedom`), Google Security Checkup & Privacy Checkup (`/tools/google-checkups`), Have I Been Pwned (`/tools/hibp`), Healthy habits page (`/habits`) (+6 more)

### Community 19 - "astro"
Cohesion: 0.22
Nodes (8): astro@^5.18.2, @astrojs/mdx@^4.3.14, @astrojs/preact@^4.1.3, @tailwindcss/vite@^4.3.5, astro, @astrojs/mdx, @astrojs/preact, @tailwindcss/vite

### Community 25 - "Your guide inputs: what to put here"
Cohesion: 0.50
Nodes (3): `blur.json` (Claude Code fills this in; shown so you know what it does), In each folder, Your guide inputs: what to put here

### Community 26 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, @fontsource-variable/atkinson-hyperlegible-next@^5.3.0, @fontsource-variable/bricolage-grotesque@^5.3.0, lucide-static@^1.72.0, tailwindcss@^4.3.5, @fontsource-variable/atkinson-hyperlegible-next, @fontsource-variable/bricolage-grotesque, lucide-static (+1 more)

### Community 27 - "README.md"
Cohesion: 0.25
Nodes (4): Accessibility checklist (WCAG 2.2 AA), Screen reader tests (spec §8), Screenshot privacy log, Verification screenshots (privacy-processed)

### Community 28 - "Test protocol"
Cohesion: 0.25
Nodes (7): After the tasks, Setup, Tasks, Test protocol, Testers, What happens to the results, What the observer writes down

### Community 29 - "Unscroll"
Cohesion: 0.25
Nodes (8): Accessibility and privacy, Evidence, How it's built, Run it locally, The 12 tools, The 5 guides, Unscroll, What's on the site

### Community 35 - "Version 1.0: before user testing"
Cohesion: 0.15
Nodes (12): Changelog, Revision R1: mobile layout of tool cards, Compare cards and tool pages (12 Nov 2026), Revision R2: theme and text-size controls unclear in TalkBack (2026-11-13), Revision R3: guide screenshots printed as grey boxes (2026-11-13), Revision R4: "Set up Bedtime mode" skipped how to open Digital Wellbeing (2026-11-13), Revision R5: Tool Finder: separate phone, laptop and browser questions, plus "When is it worst?" (2026-11-13), Revision R6: Habits: 13 habits in five groups, every one with a source (2026-11-13), Revision R7: Evidence page wording for guides (2026-11-13) (+4 more)

### Community 36 - "check-contrast.mjs"
Cohesion: 0.33
Nodes (6): css, lum(), pairs, ratio(), rows, tokens

### Community 37 - "preact"
Cohesion: 0.33
Nodes (4): preact@^10.29.8, preact, Props, Row

### Community 38 - "about.astro"
Cohesion: 0.17
Nodes (9): max, Props, Props, COST, formatDate(), charts, criteria, design (+1 more)

### Community 39 - "Evidence pack"
Cohesion: 0.67
Nodes (3): Evidence pack, Files, Last run

### Community 40 - "data.ts"
Cohesion: 0.29
Nodes (7): toCsv(), getCategories(), getGuides(), getTools(), SHOW_DRAFTS, GET(), stats

### Community 42 - "Unscroll: a digital wellness resource hub for Indian college students"
Cohesion: 0.08
Nodes (23): 10. References, 1. Introduction and aim, 2.1 Method, 2.2 Key findings, 2.3 How the findings shaped the hub, 2.4 Limitations, 2. Audience and needs, 3.1 Categories and criteria (+15 more)

### Community 43 - "compare.astro"
Cohesion: 0.18
Nodes (7): key, all, cols, paid, pickRows, setup(), tiles

### Community 44 - "DisplayControls.tsx"
Cohesion: 0.38
Nodes (6): DisplayControls(), load(), save(), SIZES, Theme, THEMES

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 346 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `spec.md — Digital Wellness Resource Hub ("Unscroll")` connect `spec.md — Digital Wellness Resource Hub ("Unscroll")` to `survey.test.mjs`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `dev()` connect `spec.md — Digital Wellness Resource Hub ("Unscroll")` to `recommend.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `sources.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.059800664451827246 - nodes in this community are weakly interconnected._
- **Should `Base.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.08403361344537816 - nodes in this community are weakly interconnected._
- **Should `check-links.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.053109713487071976 - nodes in this community are weakly interconnected._