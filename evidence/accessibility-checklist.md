# Accessibility checklist (WCAG 2.2 AA)

What was checked, how, and the result. "Automated" rows come from `npm run check:a11y` (axe on all 30 pages, light and dark theme, 390px and 1280px wide, plus a 320px reflow test) and `npm run check:contrast`. "Manual" rows are done by hand on a real device; ⏳ means not done yet.

| WCAG criterion | How checked | Result | Page(s) | Fix | Date |
|---|---|---|---|---|---|
| 1.1.1 Non-text content | Automated (axe: image-alt, svg-img-alt, role-img-alt). Build fails if a guide screenshot has no alt text. | Pass | All | Decorative icons are hidden from screen readers; labelled icons have `aria-label`. | 2026-11-12 |
| 1.3.1 Info and relationships | Automated (axe: list, listitem, th-has-data-cells, label, heading-order) | Pass | All | Tables have `<th scope>` and a caption; quiz questions use fieldset and legend. | 2026-11-12 |
| 1.4.3 Contrast (minimum) | Automated: axe color-contrast + `check:contrast` on all 38 colour pairs in both themes | Pass (lowest text pair in the report 5.35:1; on the frosted panels, the worst spot where both background glows overlap was worked out by hand at 4.95:1 light, 5.27:1 dark, and axe found no contrast failures on any page) | All | — | 2026-11-12 |
| 1.4.4 Resize text | Automated: largest text size (A++) at 320px, no sideways scroll. Manual: Chrome zoom 200% and 400% on the HP Omen laptop. | Pass: nothing cut off at 200% or 400% | All | — | 2026-11-12 |
| 1.4.10 Reflow | Automated: every page at 320px, default and largest text size | Pass (after fix) | All | Fixed 3 overflows found by the check: long URLs in evidence reports, the home "It's late?" banner and the compare cards at large text. | 2026-11-12 |
| 1.4.11 Non-text contrast | Automated: `check:contrast` (borders, focus ring, cost badges at 3:1) | Pass | All | — | 2026-11-12 |
| 2.1.1 Keyboard | Manual: whole site with Tab, Shift+Tab, Enter and Space only (Finder, filters, compare picker, guide checkboxes, theme and text-size toggles), HP Omen, Chrome 157 | Pass: everything reachable and usable | All | — | 2026-11-12 |
| 2.4.1 Bypass blocks | Automated (axe: bypass, region) + skip link on every page. Manual: Tab once on a page and press Enter on "Skip to main content". | Pass: jumps to the main content | All | — | 2026-11-13 |
| 2.4.2 Page titled | Automated (axe: document-title); every page has its own title | Pass | All | — | 2026-11-12 |
| 2.4.4 Link purpose | Automated (axe: link-name). External links say "(opens official site)" to screen readers. Manual: Narrator link list (Caps Lock + F7). | Pass | All | — | 2026-11-13 |
| 2.4.7 Focus visible | Manual: tab through each page type; a 3px outline should show on every control | Pass: focus always visible | All | — | 2026-11-12 |
| 2.4.11 Focus not obscured | Manual: tab down long pages on a laptop; the sticky header must never cover the focused item | Pass: focused item always visible during the keyboard test | All | Scroll padding of 8rem keeps focused items below the sticky header. | 2026-11-12 |
| 2.5.8 Target size (minimum) | Automated (axe: target-size, 24×24px) | Pass | All | — | 2026-11-12 |
| 3.1.1 Language of page | Automated (axe: html-has-lang, html-lang-valid); `lang="en-IN"` | Pass | All | — | 2026-11-12 |
| 3.3.2 Labels or instructions | Automated (axe: label, select-name). Manual: every Finder question and option read and checked | Pass: all questions and options clear | /find, /tools, /compare | — | 2026-11-13 |
| 4.1.2 Name, role, value | Automated (axe: button-name, aria-* rules). Manual: theme and text-size controls in TalkBack | **Issue found:** TalkBack said only "back" for Light/Dark and A/A+, not the name or selected state. Fixed; ⏳ TalkBack recheck by the student | All (header) | Rebuilt as native radio buttons in named groups ("Colour theme", "Text size"), each covering its whole option, so TalkBack announces e.g. "Dark, radio button, checked". Was toggle buttons with aria-pressed. | 2026-11-13 |

## Screen reader tests (spec §8)

| Test | Device | Result | Date |
|---|---|---|---|
| TalkBack: Home → Tool Finder → guide | Redmi Note 13 5G (Android 15) | Pass: everything readable, buttons named, image descriptions read out | 2026-11-12 |
| Narrator (Windows) | HP Omen 16 (Windows 11), Chrome 157 | Pass: continuous reading (Caps Lock + Down arrow) reads the whole page. An earlier "stops after one line" was Narrator's one-item reading mode, not a site bug. | 2026-11-12 |

Automated checks find only some problems, so the manual rows matter. Fill in each ⏳ after doing it, with the date, and write down anything that went wrong as an issue.
