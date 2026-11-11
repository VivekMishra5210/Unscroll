# Graph Report - unscroll  (2026-11-12)

## Corpus Check
- 47 files · ~34,432 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .csv 2, .css 1)

## Summary
- 302 nodes · 436 edges · 19 communities (15 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4cdf066e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- scripts
- Base.astro
- CLAUDE.md — Unscroll (Digital Wellness Resource Hub)
- DisplayControls.tsx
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
- Icon.astro
- Resource comparison
- BarChart.astro
- accessibility-axe-report.md

## God Nodes (most connected - your core abstractions)
1. `spec.md — Digital Wellness Resource Hub ("Unscroll")` - 18 edges
2. `scripts` - 16 edges
3. `All questions` - 13 edges
4. `Resource comparison` - 13 edges
5. `getTools()` - 11 edges
6. `CLAUDE.md — Unscroll (Digital Wellness Resource Hub)` - 10 edges
7. `getCategories()` - 8 edges
8. `4. Resources (12) and comparison data` - 7 edges
9. `COST` - 7 edges
10. `Tool` - 6 edges

## Surprising Connections (you probably didn't know these)
- `getStaticPaths()` --calls--> `getTools()`  [EXTRACTED]
  src/pages/tools/[id].astro → src/lib/data.ts
- `criteria()` --calls--> `lastChecked()`  [EXTRACTED]
  src/lib/comparison.ts → src/lib/labels.ts
- `criteria()` --calls--> `platformsText()`  [EXTRACTED]
  src/lib/comparison.ts → src/lib/labels.ts
- `criteria()` --calls--> `strictnessText()`  [EXTRACTED]
  src/lib/comparison.ts → src/lib/labels.ts
- `GET()` --calls--> `toCsv()`  [EXTRACTED]
  src/pages/downloads/comparison.csv.ts → src/lib/comparison.ts

## Import Cycles
- None detected.

## Communities (19 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (37): dependencies, astro@^5.18.2, @astrojs/mdx@^4.3.14, @astrojs/preact@^4.1.3, @fontsource-variable/atkinson-hyperlegible-next@^5.3.0, @fontsource-variable/bricolage-grotesque@^5.3.0, lucide-static@^1.72.0, tailwindcss@^4.3.5 (+29 more)

### Community 1 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:a11y, check:contrast, check:links, dev, evidence, export:comparison (+8 more)

### Community 2 - "Base.astro"
Cohesion: 0.20
Nodes (4): Props, updated, NAV, SITE

### Community 3 - "CLAUDE.md — Unscroll (Digital Wellness Resource Hub)"
Cohesion: 0.18
Nodes (10): Ask the student, CLAUDE.md — Unscroll (Digital Wellness Resource Hub), Commands, Directory map, graphify, Non-negotiables, Phase checklist (spec §14), Stack (+2 more)

### Community 4 - "DisplayControls.tsx"
Cohesion: 0.18
Nodes (10): preact@^10.29.8, preact, Props, Row, DisplayControls(), load(), save(), SIZES (+2 more)

### Community 5 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): astro/tsconfigs/strict, compilerOptions, jsx, jsxImportSource, exclude, extends, include

### Community 6 - "survey.test.mjs"
Cohesion: 0.11
Nodes (12): css, lum(), pairs, ratio(), rows, tokens, csv, [head, ...rows] (+4 more)

### Community 7 - "spec.md — Digital Wellness Resource Hub ("Unscroll")"
Cohesion: 0.06
Nodes (30): 0. TL;DR, 10.1 Protocol (put on /evidence/testing and in `evidence/testing/protocol.md`), 10.2 Tester form, 10.3 Records (student supplies real data; Claude Code formats), 10. User testing (3–5 students), feedback and revisions, 11.1 Report (`report/REPORT.md` → export to .docx and .pdf with pandoc if available), 11.2 Presentation (8–10 slides + live demo), 11. Report and presentation (drafts generated from evidence; student edits) (+22 more)

### Community 10 - "types.ts"
Cohesion: 0.14
Nodes (13): categories, categoryIds, collections, tools, Category, categorySchema, COST_TYPES, GUIDE_IDS (+5 more)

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
Cohesion: 0.08
Nodes (36): Props, guide, Props, criteria(), Criterion, toCsv(), getCategories(), getTools() (+28 more)

### Community 15 - "Icon.astro"
Cohesion: 0.13
Nodes (12): Props, html, key, Props, Props, HABIT_SOURCES, SOURCE_TYPE, Source (+4 more)

### Community 16 - "Resource comparison"
Cohesion: 0.14
Nodes (13): Android Digital Wellbeing, Bitwarden, Cold Turkey Blocker, Forest, Freedom, Google Security Checkup & Privacy Checkup, Have I Been Pwned, Instagram's built-in time tools (+5 more)

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 186 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `astro` connect `package.json` to `types.ts`, `labels.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06736353077816493 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `preact` connect `DisplayControls.tsx` to `package.json`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `survey.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.11067193675889328 - nodes in this community are weakly interconnected._