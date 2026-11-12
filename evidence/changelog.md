# Changelog

Each change from version 1.0 (before user testing) to version 1.1 (after) is listed with the problem, the evidence for it, what we changed, and before and after screenshots.

## Version 1.0: before user testing

Tagged `v1.0-pre-testing` in git on 2026-11-13: all five guides published (tested by the student on 12 Nov 2026), checks passed (see `evidence/README.md`). Screenshots of key pages are in `evidence/screens/v1.0/`. Revisions R1–R3 below were made before the tag, from the student's own checks.

### Revision R1: mobile layout of tool cards, Compare cards and tool pages (12 Nov 2026)

| | |
|---|---|
| Problem | On a phone the site felt plain: one long column of label/value lines. The laptop version looked fine. |
| Found by | The student's own check on a Redmi Note 13 5G (Chrome), 12 Nov 2026 (screenshots of the Compare page) |
| Severity | Medium: nothing was broken or inaccessible, but key facts were hard to scan on the most common device |
| Change | Tool cards: name and cost badge on one line, one-line "Best for", platform chips and a strictness meter. Compare cards (phone): key facts as a 2-column grid of tiles. "How strict" is a 3-step meter (Remind · Pause · Block) instead of text like "Gentle reminder to Pause / friction". Tool pages: key facts as a tile grid; limitations, privacy, accessibility, our device notes and sources fold away into collapsible sections. Tools page: filters fold into one "Filter tools" button on phones. |
| Accessibility kept | The meter shows reached steps as a filled bar with a bold label and the rest as an outline with a muted label (not colour alone), and screen readers hear the full text ("How strict: Gentle reminder to Pause / friction"). Folds are native `<details>`, so they work with the keyboard and without JavaScript. Re-checked with axe (0 issues, light and dark, 390px and 1280px) and at 320px with the largest text size (no sideways scrolling). |
| Before | `evidence/screens/mobile-before/` (390px, light and dark) |
| After | `evidence/screens/mobile-after/` |

### Revision R2: theme and text-size controls unclear in TalkBack (2026-11-13)

| | |
|---|---|
| Problem | Tapping Light/Dark or A/A+ in TalkBack only said "back", not the control's name or whether it was selected. |
| Found by | The student's TalkBack check on a Redmi Note 13 5G (Android 15), 2026-11-13 |
| Severity | High for screen-reader users (WCAG 4.1.2 Name, role, value) |
| Change | The controls were toggle buttons with `aria-pressed`. They are now native radio buttons in two named groups ("Colour theme", "Text size"), with the invisible radio covering the whole visible option. Arrow keys move between options. |
| Check | axe: 0 issues. ⏳ TalkBack recheck by the student. |

### Revision R3: guide screenshots printed as grey boxes (2026-11-13)

| | |
|---|---|
| Problem | Printing a guide to PDF showed the text, but several screenshots came out as blank grey boxes. |
| Found by | The student, printing a guide to PDF in Chrome, 2026-11-13 |
| Cause | Screenshots are lazy-loaded, so ones you hadn't scrolled to weren't loaded when printing. Our test before the fix: 3 of 13 screenshots loaded on Guide 1. |
| Change | Guide pages now load every screenshot once the page is idle and again before printing; the Print button waits until all of them are ready. |
| Check | All 5 guides in print mode: every screenshot loaded (13/13, 6/6, 8/8, 6/6, 8/8), and PDFs saved from headless Chrome. |

## Version 1.1: after user testing

Not started. Filled in from the real test sessions.
