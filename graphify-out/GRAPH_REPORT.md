# Graph Report - unscroll  (2026-11-12)

## Corpus Check
- 65 files · ~41,861 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .csv 2, .css 1)

## Summary
- 380 nodes · 588 edges · 25 communities (16 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ae874d1c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- scripts
- Base.astro
- CLAUDE.md — Unscroll (Digital Wellness Resource Hub)
- compare.astro
- tsconfig.json
- survey.test.mjs
- spec.md — Digital Wellness Resource Hub ("Unscroll")
- contrast-report.md
- todo.mjs
- types.ts
- All questions
- 4. Resources (12) and comparison data
- Verification log: official product information
- labels.ts
- recommend.ts
- Resource comparison
- about.astro
- accessibility-axe-report.md
- screenshot-privacy-log.md

## God Nodes (most connected - your core abstractions)
1. `spec.md — Digital Wellness Resource Hub ("Unscroll")` - 18 edges
2. `scripts` - 16 edges
3. `getTools()` - 13 edges
4. `Resource comparison` - 13 edges
5. `All questions` - 13 edges
6. `getGuides()` - 11 edges
7. `CLAUDE.md — Unscroll (Digital Wellness Resource Hub)` - 10 edges
8. `recommend()` - 9 edges
9. `getCategories()` - 8 edges
10. `COST` - 8 edges

## Surprising Connections (you probably didn't know these)
- `8. Accessibility (WCAG 2.2 AA): requirements` --references--> `main()`  [INFERRED]
  spec.md → scripts/process-screenshots.mjs
- `ids()` --calls--> `recommend()`  [EXTRACTED]
  tests/recommend.test.ts → src/lib/recommend.ts
- `getStaticPaths()` --calls--> `getTools()`  [EXTRACTED]
  src/pages/tools/[id].astro → src/lib/data.ts
- `GET()` --calls--> `toCsv()`  [EXTRACTED]
  src/pages/downloads/comparison.csv.ts → src/lib/comparison.ts
- `getStaticPaths()` --calls--> `getGuides()`  [EXTRACTED]
  src/pages/guides/[id].astro → src/lib/data.ts

## Import Cycles
- None detected.

## Communities (25 total, 9 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (39): dependencies, astro@^5.18.2, @astrojs/mdx@^4.3.14, @astrojs/preact@^4.1.3, @fontsource-variable/atkinson-hyperlegible-next@^5.3.0, @fontsource-variable/bricolage-grotesque@^5.3.0, lucide-static@^1.72.0, preact@^10.29.8 (+31 more)

### Community 1 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:a11y, check:contrast, check:links, dev, evidence, export:comparison (+8 more)

### Community 2 - "Base.astro"
Cohesion: 0.13
Nodes (10): DisplayControls(), load(), save(), SIZES, Theme, THEMES, Props, updated (+2 more)

### Community 3 - "CLAUDE.md — Unscroll (Digital Wellness Resource Hub)"
Cohesion: 0.18
Nodes (10): Ask the student, CLAUDE.md — Unscroll (Digital Wellness Resource Hub), Commands, Directory map, graphify, Non-negotiables, Phase checklist (spec §14), Stack (+2 more)

### Community 4 - "compare.astro"
Cohesion: 0.07
Nodes (24): Props, Row, images, Props, Props, html, key, Props (+16 more)

### Community 5 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): astro/tsconfigs/strict, compilerOptions, jsx, jsxImportSource, exclude, extends, include

### Community 6 - "survey.test.mjs"
Cohesion: 0.09
Nodes (16): css, lum(), pairs, ratio(), rows, tokens, csv, [head, ...rows] (+8 more)

### Community 7 - "spec.md — Digital Wellness Resource Hub ("Unscroll")"
Cohesion: 0.07
Nodes (29): 0. TL;DR, 10.1 Protocol (put on /evidence/testing and in `evidence/testing/protocol.md`), 10.2 Tester form, 10.3 Records (student supplies real data; Claude Code formats), 10. User testing (3–5 students), feedback and revisions, 11.1 Report (`report/REPORT.md` → export to .docx and .pdf with pandoc if available), 11.2 Presentation (8–10 slides + live demo), 11. Report and presentation (drafts generated from evidence; student edits) (+21 more)

### Community 10 - "types.ts"
Cohesion: 0.12
Nodes (17): categories, categoryIds, collections, guides, toolIds, tools, Category, categorySchema (+9 more)

### Community 11 - "All questions"
Cohesion: 0.12
Nodes (16): All questions, Data-collection worry (1 = not worried, 5 = very), Devices used regularly (multiple choice), Features used (multiple choice), Key figures, Main browser, Open answers (verbatim), Phone hours a day (not study) (+8 more)

### Community 12 - "4. Resources (12) and comparison data"
Cohesion: 0.17
Nodes (12): 4.1 Comparison criteria (consistent for every tool), 4.2 Cost labels (strict, show the legend on /compare and /about), 4.3 The 12 resources (verified 11 Nov 2026; seed `data/tools.json` from this), 4.4 Considered but not included (show on /about, it proves the selection was deliberate), 4.5 Data files, 4.6 Price reality check (show on /compare and in the report; computed from §4.3), 4. Resources (12) and comparison data, Category A: Phone screen time and app timers (+4 more)

### Community 13 - "Verification log: official product information"
Cohesion: 0.50
Nodes (3): Still to do (⏳), Verification log: official product information, What these checks changed in the hub

### Community 14 - "labels.ts"
Cohesion: 0.09
Nodes (32): Props, Props, guide, Props, criteria(), Criterion, toCsv(), HABIT_SOURCES (+24 more)

### Community 15 - "recommend.ts"
Cohesion: 0.10
Nodes (32): Draft, icon(), ICONS, Props, STEPS, ToolFinder(), Answers, Budget (+24 more)

### Community 16 - "Resource comparison"
Cohesion: 0.14
Nodes (13): Android Digital Wellbeing, Bitwarden, Cold Turkey Blocker, Forest, Freedom, Google Security Checkup & Privacy Checkup, Have I Been Pwned, Instagram's built-in time tools (+5 more)

### Community 17 - "about.astro"
Cohesion: 0.20
Nodes (6): max, Props, charts, criteria, design, themes

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 221 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `spec.md — Digital Wellness Resource Hub ("Unscroll")` connect `spec.md — Digital Wellness Resource Hub ("Unscroll")` to `4. Resources (12) and comparison data`, `survey.test.mjs`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05851063829787234 - nodes in this community are weakly interconnected._
- **Why does `8. Accessibility (WCAG 2.2 AA): requirements` connect `survey.test.mjs` to `spec.md — Digital Wellness Resource Hub ("Unscroll")`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `Base.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.1286549707602339 - nodes in this community are weakly interconnected._
- **Should `compare.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.06648936170212766 - nodes in this community are weakly interconnected._