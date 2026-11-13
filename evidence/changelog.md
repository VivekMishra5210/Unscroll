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

Made on 13 Nov 2026 from the 4 test sessions (see `evidence/testing/feedback-anonymised.md` and `issues.md`). Tagged `v1.1-post-testing`. Full-page screenshots of key pages: `evidence/screens/v1.0/` (before) and `evidence/screens/v1.1/` (after). Close-ups of each change: `evidence/screens/revisions-v1.1/` (light theme, made from the `v1.0-pre-testing` and v1.1 builds).

After all changes: 0 broken links (`link-test-record-v1.1.md`), 0 serious or critical axe issues, all 38 contrast pairs pass, 25 unit tests and 4 Tool Finder browser tests pass.

### Revision R4: "Set up Bedtime mode" skipped how to open Digital Wellbeing (2026-11-13)

| | |
|---|---|
| Problem | The Home button links to step 7 of Guide 1 (#bedtime). Someone who doesn't scroll up never sees steps 1–6, which show how to open Digital Wellbeing. |
| Found by | T4, user testing, 13 Nov 2026 (issue 1) |
| Severity | High: can stop the task |
| Change | Kept the link to step 7, and added a note above it: "First, open Digital Wellbeing (steps 1–6)", linking to step 1. Every other step that can be linked to directly got the same kind of note (Guide 1 steps 5 and 11, Guide 2 step 6, Guide 5 step 5). The build now fails if a linkable step has no note. |
| Check | Note is a normal underlined link with an arrow icon (not colour alone); hidden when printing. |
| Before / after | `evidence/screens/revisions-v1.1/before/r1-guide1-bedtime-link-390.png` → `evidence/screens/revisions-v1.1/after/r1-guide1-bedtime-link-390.png` |

### Revision R5: Tool Finder: separate phone, laptop and browser questions, plus "When is it worst?" (2026-11-13)

| | |
|---|---|
| Problem | Question 2 mixed phones, laptops and browsers in one list. The quiz also felt too general. |
| Found by | T2, user testing, 13 Nov 2026 (issues 2 and 3) |
| Severity | Medium (split) and Low (more questions) |
| Change | Question 2 is now three: "Which phone?", "Which laptop?" and "Which browser?". Only the ones that match "Where's the problem?" are asked. New question "When is it worst?" (while studying / at night / all day): at night lifts tools with a bedtime or sleep setting; while studying lifts tools that can limit any app or site. Each lift is shown in "Why this fits you". Always 6 numbered questions (the phone, laptop and browser parts are all "Question 2"), one tap each, so still under a minute. Links shared before v1.1 still work. A first version counted each part separately, so the total jumped from "of 8" to "of 6" after the first answer; the student spotted this and it was fixed before the tag. |
| Check | Unit tests for the new question and old links; browser test for the new question order; axe on the results page. |
| Before / after | `evidence/screens/revisions-v1.1/before/r2-finder-question-2-390.png` → `evidence/screens/revisions-v1.1/after/r2-finder-question-2-390.png` |

### Revision R6: Habits: 13 habits in five groups, every one with a source (2026-11-13)

| | |
|---|---|
| Problem | Only 4 habit groups felt thin next to the rest of the site. |
| Found by | T3, user testing, 13 Nov 2026 (issue 4) |
| Severity | Medium |
| Change | Rewrote /habits as 13 habits in five groups (Focus and study, Sleep, Eye strain, Notifications, Social media), with jump links to each group. Every habit has a numbered source with the date it was checked (14 sources). Tips with no source were removed (charging the phone out of reach, a separate alarm clock, bigger text instead of squinting). |
| Check | All 14 source links return 200 in the v1.1 link record. Sources also listed on /evidence/sources. |
| Before / after | `evidence/screens/revisions-v1.1/before/r4-habits-1280.png` → `evidence/screens/revisions-v1.1/after/r4-habits-1280.png` |

### Revision R7: Evidence page wording for guides (2026-11-13)

| | |
|---|---|
| Problem | "Setup guides (3 required, 5 planned)" is internal course wording on a public page. |
| Found by | T4, user testing, 13 Nov 2026 (issue 5) |
| Severity | Low |
| Change | Now reads "Setup guides (5 published)". |
| Check | Built page checked. |
| Before / after | `evidence/screens/revisions-v1.1/before/r5-evidence-guides-row-1280.png` → `evidence/screens/revisions-v1.1/after/r5-evidence-guides-row-1280.png` |

### Revision R8: Why A / A+ / A++? (2026-11-13)

| | |
|---|---|
| Problem | A tester asked why the text-size buttons exist when Ctrl + "+" does. |
| Found by | T4, user testing, 13 Nov 2026 (issue 6) |
| Severity | Low |
| Change | Kept the buttons: phones have no Ctrl + "+", and the choice is remembered on every page. A one-line help text next to them was tried, but the student found it awkward in the header, so it was removed. The reason is given here and in the report instead. |
| Check | Header unchanged from v1.0 apart from the polish in R9. |
| Before / after | `evidence/screens/revisions-v1.1/before/r6-header-1280.png` → `evidence/screens/revisions-v1.1/after/r6-header-1280.png` |

### Revision R9: Light visual polish (2026-11-13)

| | |
|---|---|
| Problem | "UI could be a little more modern." |
| Found by | T1, user testing, 13 Nov 2026 (issue 7) |
| Severity | Low |
| Change | Tighter heading letter-spacing, accent-coloured text selection, and a small lift with a soft shadow when you hover over buttons. No colours changed, so contrast is unchanged. The hover lift is off for people who turn on reduced motion. |
| Check | Contrast report: 38/38 pass. axe 0 serious/critical. |
| Before / after | `evidence/screens/revisions-v1.1/before/r7-home-1280.png` → `evidence/screens/revisions-v1.1/after/r7-home-1280.png` |

## Version 1.2: from the tester form

Made on 13 Nov 2026 after reading the tester form answers (`evidence/testing/form-responses.md`), which came in after v1.1.

### Revision R10: Guide 1, how to find the hidden Digital Wellbeing app now comes before the steps (2026-11-13)

| | |
|---|---|
| Problem | Digital Wellbeing is hidden from the app list on many phones. The fix was in "If something goes wrong", after all 13 steps, so a tester spent a long time looking for the app before starting. |
| Found by | Tester form, T2 (Guide 1, 20 minutes): "Make that confusing part before the actual steps" (issue 8) |
| Severity | Medium |
| Change | The student's own Troubleshooting text was moved (not copied) to a note directly above step 1: "Can't find the Digital Wellbeing app? That's normal…", pointing to steps 1 and 2. |
| Not changed | Issue 9 (LeechBlock's many block-set options): the student decided not to change it, because the guide deliberately fills only the options needed. |
| Check | Build, links and axe re-run after the change. |
| Before / after | `evidence/screens/v1.1/guide1-390-light.png` (help only at the end) → `evidence/screens/revisions-v1.2/after/r10-guide1-hidden-app-note-390.png` |
