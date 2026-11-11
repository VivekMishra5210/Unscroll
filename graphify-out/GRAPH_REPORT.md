# Graph Report - unscroll  (2026-11-12)

## Corpus Check
- 23 files · ~21,722 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .csv 1, .css 1)

## Summary
- 188 nodes · 207 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `54072dc3`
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

## God Nodes (most connected - your core abstractions)
1. `spec.md — Digital Wellness Resource Hub ("Unscroll")` - 18 edges
2. `scripts` - 16 edges
3. `All questions` - 13 edges
4. `CLAUDE.md — Unscroll (Digital Wellness Resource Hub)` - 10 edges
5. `4. Resources (12) and comparison data` - 7 edges
6. `4.3 The 12 resources (verified 11 Nov 2026; seed `data/tools.json` from this)` - 6 edges
7. `astro` - 5 edges
8. `6. Setup guides (5): student-written, screenshot-based` - 5 edges
9. `Survey summary` - 4 edges
10. `10. User testing (3–5 students), feedback and revisions` - 4 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.10
Nodes (27): dependencies, astro@^5.18.2, @astrojs/mdx@^4.3.14, @astrojs/preact@^4.1.3, @fontsource-variable/atkinson-hyperlegible-next@^5.3.0, @fontsource-variable/bricolage-grotesque@^5.3.0, preact@^10.29.8, tailwindcss@^4.3.5 (+19 more)

### Community 1 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:a11y, check:contrast, check:links, dev, evidence, export:comparison (+8 more)

### Community 2 - "Base.astro"
Cohesion: 0.23
Nodes (4): Props, updated, NAV, SITE

### Community 3 - "CLAUDE.md — Unscroll (Digital Wellness Resource Hub)"
Cohesion: 0.18
Nodes (10): Ask the student, CLAUDE.md — Unscroll (Digital Wellness Resource Hub), Commands, Directory map, graphify, Non-negotiables, Phase checklist (spec §14), Stack (+2 more)

### Community 4 - "DisplayControls.tsx"
Cohesion: 0.38
Nodes (6): DisplayControls(), load(), save(), SIZES, Theme, THEMES

### Community 5 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): astro/tsconfigs/strict, compilerOptions, jsx, jsxImportSource, exclude, extends, include

### Community 6 - "survey.test.mjs"
Cohesion: 0.13
Nodes (10): css, lum(), pairs, ratio(), rows, tokens, parseCsv(), QUESTIONS (+2 more)

### Community 7 - "spec.md — Digital Wellness Resource Hub ("Unscroll")"
Cohesion: 0.06
Nodes (30): 0. TL;DR, 10.1 Protocol (put on /evidence/testing and in `evidence/testing/protocol.md`), 10.2 Tester form, 10.3 Records (student supplies real data; Claude Code formats), 10. User testing (3–5 students), feedback and revisions, 11.1 Report (`report/REPORT.md` → export to .docx and .pdf with pandoc if available), 11.2 Presentation (8–10 slides + live demo), 11. Report and presentation (drafts generated from evidence; student edits) (+22 more)

### Community 10 - "types.ts"
Cohesion: 0.12
Nodes (15): categories, categoryIds, collections, tools, Category, categorySchema, COST_TYPES, GUIDE_IDS (+7 more)

### Community 11 - "All questions"
Cohesion: 0.12
Nodes (16): All questions, Data-collection worry (1 = not worried, 5 = very), Devices used regularly (multiple choice), Features used (multiple choice), Key figures, Main browser, Open answers (verbatim), Phone hours a day (not study) (+8 more)

### Community 12 - "4. Resources (12) and comparison data"
Cohesion: 0.17
Nodes (12): 4.1 Comparison criteria (consistent for every tool), 4.2 Cost labels (strict, show the legend on /compare and /about), 4.3 The 12 resources (verified 11 Nov 2026; seed `data/tools.json` from this), 4.4 Considered but not included (show on /about, it proves the selection was deliberate), 4.5 Data files, 4.6 Price reality check (show on /compare and in the report; computed from §4.3), 4. Resources (12) and comparison data, Category A: Phone screen time and app timers (+4 more)

### Community 13 - "Verification log: official product information"
Cohesion: 0.50
Nodes (3): Still to do (⏳), Verification log: official product information, What these checks changed in the hub

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 126 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `astro` connect `package.json` to `types.ts`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10344827586206896 - nodes in this community are weakly interconnected._
- **Why does `preact` connect `package.json` to `DisplayControls.tsx`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `survey.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1286549707602339 - nodes in this community are weakly interconnected._