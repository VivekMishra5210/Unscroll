# Graph Report - unscroll  (2026-11-12)

## Corpus Check
- 88 files · ~52,293 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .csv 3, (none) 2, .css 1)

## Summary
- 487 nodes · 744 edges · 31 communities (23 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6fe00297`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- scripts
- Base.astro
- CLAUDE.md — Unscroll (Digital Wellness Resource Hub)
- check-links.mjs
- tsconfig.json
- survey.test.mjs
- spec.md — Digital Wellness Resource Hub ("Unscroll")
- evidence/README.md
- todo.mjs
- types.ts
- All questions
- sources.astro
- Verification log: official product information
- labels.ts
- recommend.ts
- Resource comparison
- DisplayControls.tsx
- Sources and dates checked
- about.astro
- Your guide inputs: what to put here
- Test protocol
- check-contrast.mjs
- Changelog
- accessibility-checklist.md
- README.md

## God Nodes (most connected - your core abstractions)
1. `spec.md — Digital Wellness Resource Hub ("Unscroll")` - 18 edges
2. `scripts` - 16 edges
3. `Sources and dates checked` - 14 edges
4. `getTools()` - 13 edges
5. `Resource comparison` - 13 edges
6. `All questions` - 13 edges
7. `getGuides()` - 12 edges
8. `CLAUDE.md — Unscroll (Digital Wellness Resource Hub)` - 10 edges
9. `recommend()` - 9 edges
10. `astro` - 8 edges

## Surprising Connections (you probably didn't know these)
- `8. Accessibility (WCAG 2.2 AA): requirements` --references--> `main()`  [INFERRED]
  spec.md → scripts/process-screenshots.mjs
- `ids()` --calls--> `recommend()`  [EXTRACTED]
  tests/recommend.test.ts → src/lib/recommend.ts
- `getStaticPaths()` --calls--> `getGuides()`  [EXTRACTED]
  src/pages/guides/[id].astro → src/lib/data.ts
- `getStaticPaths()` --calls--> `getTools()`  [EXTRACTED]
  src/pages/tools/[id].astro → src/lib/data.ts
- `pick()` --calls--> `recommend()`  [EXTRACTED]
  src/pages/find.astro → src/lib/recommend.ts

## Import Cycles
- None detected.

## Communities (31 total, 8 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.10
Nodes (27): dependencies, astro@^5.18.2, @astrojs/mdx@^4.3.14, @astrojs/preact@^4.1.3, @fontsource-variable/atkinson-hyperlegible-next@^5.3.0, @fontsource-variable/bricolage-grotesque@^5.3.0, lucide-static@^1.72.0, tailwindcss@^4.3.5 (+19 more)

### Community 1 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:a11y, check:contrast, check:links, dev, evidence, export:comparison (+8 more)

### Community 2 - "Base.astro"
Cohesion: 0.08
Nodes (16): csv, Props, Props, updated, EVIDENCE_FILES, evidenceHtml(), evidenceUrl(), linkVersions (+8 more)

### Community 3 - "CLAUDE.md — Unscroll (Digital Wellness Resource Hub)"
Cohesion: 0.18
Nodes (10): Ask the student, CLAUDE.md — Unscroll (Digital Wellness Resource Hub), Commands, Directory map, graphify, Non-negotiables, Phase checklist (spec §14), Stack (+2 more)

### Community 4 - "check-links.mjs"
Cohesion: 0.06
Nodes (30): @axe-core/playwright@^4.14.0, @axe-core/playwright, @playwright/test, bad, reflow, results, routes, rows (+22 more)

### Community 5 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): astro/tsconfigs/strict, compilerOptions, jsx, jsxImportSource, exclude, extends, include

### Community 6 - "survey.test.mjs"
Cohesion: 0.12
Nodes (12): csv, [head, ...rows], describe(), main(), processImage(), parseCsv(), QUESTIONS, summarise() (+4 more)

### Community 7 - "spec.md — Digital Wellness Resource Hub ("Unscroll")"
Cohesion: 0.05
Nodes (41): 0. TL;DR, 10.1 Protocol (put on /evidence/testing and in `evidence/testing/protocol.md`), 10.2 Tester form, 10.3 Records (student supplies real data; Claude Code formats), 10. User testing (3–5 students), feedback and revisions, 11.1 Report (`report/REPORT.md` → export to .docx and .pdf with pandoc if available), 11.2 Presentation (8–10 slides + live demo), 11. Report and presentation (drafts generated from evidence; student edits) (+33 more)

### Community 8 - "evidence/README.md"
Cohesion: 0.14
Nodes (7): Automated accessibility report (axe), Contrast report, Link test record (v1.0), Evidence pack, Files, Last run, Screenshot privacy log

### Community 10 - "types.ts"
Cohesion: 0.07
Nodes (23): astro, images, Props, Props, categories, categoryIds, collections, guides (+15 more)

### Community 11 - "All questions"
Cohesion: 0.12
Nodes (16): All questions, Data-collection worry (1 = not worried, 5 = very), Devices used regularly (multiple choice), Features used (multiple choice), Key figures, Main browser, Open answers (verbatim), Phone hours a day (not study) (+8 more)

### Community 12 - "sources.astro"
Cohesion: 0.14
Nodes (13): all, groups, tools, TYPE, unverified, Props, HABIT_SOURCES, formatDate() (+5 more)

### Community 13 - "Verification log: official product information"
Cohesion: 0.50
Nodes (3): Still to do (⏳), Verification log: official product information, What these checks changed in the hub

### Community 14 - "labels.ts"
Cohesion: 0.07
Nodes (41): Props, html, key, Props, guide, Props, Props, criteria() (+33 more)

### Community 15 - "recommend.ts"
Cohesion: 0.10
Nodes (32): Draft, icon(), ICONS, Props, STEPS, ToolFinder(), Answers, Budget (+24 more)

### Community 16 - "Resource comparison"
Cohesion: 0.15
Nodes (13): Android Digital Wellbeing, Bitwarden, Cold Turkey Blocker, Forest, Freedom, Google Security Checkup & Privacy Checkup, Have I Been Pwned, Instagram's built-in time tools (+5 more)

### Community 17 - "DisplayControls.tsx"
Cohesion: 0.18
Nodes (10): preact@^10.29.8, preact, Props, Row, DisplayControls(), load(), save(), SIZES (+2 more)

### Community 18 - "Sources and dates checked"
Cohesion: 0.14
Nodes (14): Android Digital Wellbeing (`/tools/digital-wellbeing`), Bitwarden (`/tools/bitwarden`), Cold Turkey Blocker (`/tools/cold-turkey`), Forest (`/tools/forest`), Freedom (`/tools/freedom`), Google Security Checkup & Privacy Checkup (`/tools/google-checkups`), Have I Been Pwned (`/tools/hibp`), Healthy habits page (`/habits`) (+6 more)

### Community 19 - "about.astro"
Cohesion: 0.20
Nodes (6): max, Props, charts, criteria, design, themes

### Community 25 - "Your guide inputs: what to put here"
Cohesion: 0.50
Nodes (3): `blur.json` (Claude Code fills this in; shown so you know what it does), In each folder, Your guide inputs: what to put here

### Community 26 - "Test protocol"
Cohesion: 0.25
Nodes (7): After the tasks, Setup, Tasks, Test protocol, Testers, What happens to the results, What the observer writes down

### Community 27 - "check-contrast.mjs"
Cohesion: 0.33
Nodes (6): css, lum(), pairs, ratio(), rows, tokens

### Community 28 - "Changelog"
Cohesion: 0.50
Nodes (3): Changelog, Version 1.0: before user testing, Version 1.1: after user testing

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 280 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `spec.md — Digital Wellness Resource Hub ("Unscroll")` connect `spec.md — Digital Wellness Resource Hub ("Unscroll")` to `survey.test.mjs`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09852216748768473 - nodes in this community are weakly interconnected._
- **Why does `8. Accessibility (WCAG 2.2 AA): requirements` connect `survey.test.mjs` to `spec.md — Digital Wellness Resource Hub ("Unscroll")`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `Base.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.08403361344537816 - nodes in this community are weakly interconnected._
- **Should `check-links.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.058279370952821465 - nodes in this community are weakly interconnected._