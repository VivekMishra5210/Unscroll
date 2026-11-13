# Unscroll: a digital wellness resource hub for Indian college students

**Student:** Vivek Mishra · **Course:** Digital Wellness (HUL 307) · **Date:** 13 November 2026

**Website:** https://unscroll-pi.vercel.app · **Evidence pack:** https://unscroll-pi.vercel.app/evidence

*Tagline: "Pick the right tool. Set it up in 5 minutes. Make it stick."*

## 1. Introduction and aim

Most digital wellness websites are lists of links. They tell you that Forest, Freedom and Digital Wellbeing exist, but not which one fits *your* phone, *your* budget and *your* problem, or how to make it stick past the first week.

My aim was a website that helps Indian college students **choose** a tool and **set it up**, not just discover it. It covers five areas: phone screen time, focus, laptop and browser blockers, notifications and bedtime, and privacy. It does this with three features:

- a **Tool Finder** quiz that recommends three tools and explains why each one fits;
- an **honest comparison** of 12 tools, where every fact has a source and a date checked;
- **five step-by-step setup guides** with privacy-checked screenshots from my own phone and laptop.

The site is static, has no trackers or cookies, and was built to meet WCAG 2.2 AA.

![Figure 1: Unscroll home page (v1.1, laptop, light theme)](../evidence/screens/v1.1/home-1280-light.png)

## 2. Audience and needs

### 2.1 Method

I ran an anonymous Google Form (13 questions) in my class group on 11 November 2026. It collected no names or emails. I removed timestamps and labelled answers R01, R02, and so on. One open answer contained promotional text for a third-party survey site, which I removed; the rest of that answer was kept. All results are shown as percentages of respondents.

### 2.2 Key findings

| Finding | Result |
|---|---|
| Use Android | 88% |
| Main browser is Chromium-based (Chrome, Brave, Edge) | 94% |
| Phone 4 hours or more a day (not study) | 63% |
| Phone in bed every or most nights | 88% |
| Instagram is a top distraction | 88% |
| Most distracted before sleeping | 63% |
| Want free tools only | 56% |
| Have already used Digital Wellbeing or Screen Time | 69% |
| Use dark mode | 94% |

The most useful number was a cross-tab: **73% of students who already use Digital Wellbeing or Screen Time still spend 4 or more hours a day on their phone.** Knowing a tool exists is not the problem. Setting it up well, and keeping it on, is.

In their own words, students worried about "overuse", that technology was "draining my concentration energy and precious time", and that it "makes eyes weak".

### 2.3 How the findings shaped the hub

| Finding | Design decision |
|---|---|
| 88% Android, 94% Chromium | Android-first guides; browser guides in Chrome (they also work in Brave and Edge) |
| 88% Instagram, 44% YouTube | A dedicated Instagram guide; Unhook for YouTube Shorts |
| 63% distracted before sleep, 88% phone in bed | A bedtime section on the home page; Bedtime mode (Guide 1) and Instagram Sleep mode (Guide 2) |
| 56% free only | Honest cost labels; the free path is always shown first |
| 50% value privacy, 31% want no account | "Account needed?" and "Data collected" are main comparison columns and filters |
| 94% dark mode | The site follows the system theme, with a manual Light/Dark switch |
| 69% have tried built-in tools | "Make it stick" tips on every tool and guide |

### 2.4 Limitations

The survey covered one class at one university, so it is a convenience sample. Answers are self-reported; screen time in particular is usually underestimated. It describes my audience well, but it cannot be generalised to all Indian students.

## 3. Resource selection

### 3.1 Categories and criteria

The 12 tools are grouped into five categories: phone screen time and app timers, focus tools, laptop and browser blockers, notifications and bedtime, and privacy and digital safety. Every tool is described with the same criteria: purpose, platforms, cost (free and paid parts, official price), open source and licence, account needed, data collected and permissions, the developer's accessibility statement, strictness (1 = gentle reminder, 2 = a pause, 3 = a hard block), limitations, best for, skip if, and "make it stick".

### 3.2 Cost labels

Each tool has one of five labels: **Built-in**, **Free**, **Free and open source**, **Freemium** and **Paid**. Each label is shown as colour, text and an icon, never colour alone. My rule: *if a key feature a student would expect (scheduling, locking, blocking several apps) needs payment, the tool is Freemium, never Free.* That is why Cold Turkey and Freedom are labelled Freemium, even though both have a free version: their hard block is paid.

### 3.3 Why these 12

Within each category I preferred built-in, free and open-source options, because 56% of respondents only want free tools. I considered and left out StayFocusd and BlockSite (LeechBlock NG does the same job, is open source and collects no data), one sec (its free tier covers one app; ScreenZen covers this for free), f.lux (Windows Night light is built in), and paid-only blockers such as FocusMe (no respondent would pay a monthly subscription).

### 3.4 Verification

The 12 tools have **66 dated sources** in total. Each source is an official site, a store listing, or a check I did on my own device (Redmi Note 13 5G, HyperOS 3.0.4.0, Android 15; HP Omen 16, Windows 11, Chrome). Facts without a source are marked "Unverified" on the site, and none remain at v1.1. My own checks, with screenshots, are in `verification-log.md`.

## 4. Comparison summary

The full table is at `/compare`. Students can pick any three tools side by side and download a CSV. These insights are worked out from the tool data, not estimated:

1. **One third of the list is already on your phone.** 4 of the 12 tools are built in (Digital Wellbeing, iPhone Screen Time, Instagram's time tools, Google's Security and Privacy Checkup). With the 3 free tools and 1 free open-source tool, **8 of 12 cost nothing**. The other 4 are Freemium, and none is paid-only.
2. **A free hard block exists, but mostly on a laptop.** 4 tools can hard-block (strictness 3). For Freedom and Cold Turkey, the hard block is only in the paid version. The free hard blocks are LeechBlock NG (Chrome, Edge, Brave, Firefox) and iPhone Screen Time. Android users get a free timer and a pause, but not a lock they can't undo.
3. **Half the tools need no account.** 6 need none, 2 make it optional, and 4 require one (Freedom, Instagram, Bitwarden, Google).
4. **No paid upgrade is cheap.** The cheapest is Bitwarden Premium at $19.80 a year. Forest Plus is ₹1,299 a year, Cold Turkey Pro is ₹2,499 one-time, and Freedom is $39.99 a year. Since 31% would pay under ₹100 one-time, the Finder tells those students that its picks work for free.
5. **Open source is rare.** Only LeechBlock NG (MPL 2.0) and Bitwarden publish their code.

![Figure 2: The comparison page (v1.1)](../evidence/screens/v1.1/compare-1280-light.png)

## 5. Setup guides

There are five guides, which is more than the three required:

| Guide | Tool | Tested on |
|---|---|---|
| G1 | Android Digital Wellbeing: app timer, Bedtime mode, Focus | Redmi Note 13 5G, HyperOS 3.0.4.0, Android 15 |
| G2 | Instagram daily limit and Sleep mode | Same phone |
| G3 | LeechBlock NG | HP Omen 16, Windows, Chrome |
| G4 | Unhook (YouTube) | HP Omen 16, Windows, Chrome |
| G5 | Google Security Checkup and Have I Been Pwned | Same phone and laptop |

Each guide has: what you need, numbered steps of 12 words or fewer, screenshots with the relevant control highlighted, a "Done" checkbox saved only in your browser, troubleshooting, how to undo it, and "make it stick" tips. Guides print cleanly; PDF copies are in `evidence/guides/`. I wrote the steps myself while doing them, and the site keeps my wording.

**Screenshot privacy.** I viewed every screenshot before publishing it, and each one is recorded in `screenshot-privacy-log.md`. Status bars are cropped, because notification icons show which apps someone uses. All metadata (EXIF, GPS, device details) is removed. Personal details are blurred: my name on the account screen, my Instagram username, other installed apps (which included banking and Aadhaar apps), and a sponsored post showing another person. Screenshots that revealed too much were not published, such as the full app drawer and my personal screen-time chart. The build fails if a screenshot hasn't been reviewed.

## 6. Design and accessibility

**Look and voice.** The site follows the system's dark or light mode, because 94% of respondents use dark mode. The palette is a calm ink navy with warm off-white text and a sage/teal accent. The body font is Atkinson Hyperlegible, designed for readability; headings use Bricolage Grotesque. Both are self-hosted, so the site makes no calls to Google Fonts or other external services. Body text is at least 18px with a line height of 1.6. Copy is short and written student to student, without guilt or clichés. Prices are in ₹ where official.

**Accessibility (WCAG 2.2 AA).** Decisions included:

- **Colour is never the only signal:** cost badges have text and an icon, links are underlined, and the strictness meter uses fill plus a bold label.
- **Contrast:** all 38 colour pairs pass in both themes (lowest text pair 5.35:1).
- **Keyboard:** every feature works with the keyboard, with a visible focus ring and a skip link. Focus moves to each new Finder question and to the results.
- **Text size:** the A / A+ / A++ control enlarges text on every page, which matters on phones, where there is no Ctrl + "+". Native radio buttons were used after TalkBack read the earlier toggle buttons badly.
- **Motion:** animation is off under "reduce motion".
- **Without JavaScript:** a no-JavaScript fallback table of quick picks works on the Finder page.

**Automated checks (v1.1).** axe on all pages, in both themes and at 390px and 1280px: **0 serious or critical issues**. Link check: **180 links, 0 broken**. A 320px reflow test with the largest text size found no sideways scrolling. Automated tools catch only some problems, so the manual checklist (`accessibility-checklist.md`) records keyboard and TalkBack checks against 16 WCAG criteria.

## 7. User testing

### 7.1 Protocol

The planned protocol was: 3–5 classmates who didn't help build the site, verbal consent, about 10–12 minutes each, three tasks (find a tool, follow a guide, compare two tools), then the System Usability Scale (SUS) and two open questions. The protocol is published at `/evidence/testing`.

What actually happened was looser, and I report it that way. On 13 November 2026, **4 classmates (T1–T4)** looked through the live site and the guides while I watched and took notes. On the same day, **5 people** filled in the anonymous tester form: tasks, the SUS and open questions. The form's tester codes (T1–T5) were typed in by the people filling it in. They are **not matched** to my observation codes, so I treat the two as separate records.

### 7.2 Results

**Observation notes (T1–T4):**

| Tester | What they said |
|---|---|
| T1 | Fine overall; "UI could be a little more modern". |
| T2 | The Tool Finder needs more questions; question 2 mixed devices and browsers. |
| T3 | Only 4 habits felt thin; wanted more, grouped by category. |
| T4 | Why show "3 required, 5 planned" on the Evidence page? Why A/A+/A++ when Ctrl + "+" exists? The "Set up Bedtime mode" link jumps to step 7, skipping how to open Digital Wellbeing. |

**Tester form (5 responses):**

- **Task A (choose a tool):** 4 finished it; 1 partly finished it.
- **Task B (follow a guide):** all 5 finished their guide. Each guide was used once (G1–G5). Self-reported times ranged from 5 to 20 minutes.
- **Hardest guide:** G1 took longest (20 minutes). That tester didn't know the Digital Wellbeing app is hidden from the app list. They found the fix in Troubleshooting, after the steps: "Make that confusing part before the actual steps".
- **LeechBlock:** the G3 tester found its many block-set options confusing, although "the guide only fills enough to work".

### 7.3 SUS score

| Form tester | T1 | T2 | T3 | T4 | T5 | **Mean** |
|---|---|---|---|---|---|---|
| SUS score | 67.5 | 87.5 | 75.0 | 95.0 | 80.0 | **81.0** |

A mean SUS of **81.0** is well above the usual average of 68. Four of the five scores are above 68, and the lowest (67.5) is just below it. With five responses this is an indication, not a precise measure.

## 8. Revisions (v1.0 → v1.1)

Version 1.0 was tagged before testing (`v1.0-pre-testing`) and version 1.1 after (`v1.1-post-testing`). Each problem was given a severity and a fix decision, which I confirmed. Before and after screenshots of every change are in `evidence/screens/revisions-v1.1/`.

| # | Problem (tester) | Severity | Change in v1.1 |
|---|---|---|---|
| R4 | Bedtime link skips steps 1–6 (T4) | High | Kept the link to step 7; added "First, open Digital Wellbeing (steps 1–6)" above it, linking to step 1. The same note was added to every other step that can be linked to directly, and the build now fails if one is missing. |
| R5 | Finder mixes devices and browsers; too few questions (T2) | Medium / Low | Separate "Which phone?", "Which laptop?" and "Which browser?" questions, plus a new "When is it worst?" question (studying / at night / all day). It changes the ranking, and the reason is shown in "Why this fits you". Always 6 numbered questions, under a minute. Old shared links still work. |
| R6 | Habits feel thin (T3) | Medium | 13 habits in five groups (Focus and study, Sleep, Eye strain, Notifications, Social media), each with a numbered source and the date checked. Tips with no source were removed. |
| R7 | Internal wording on the Evidence page (T4) | Low | Now "Setup guides (5 published)". |
| R8 | Why A/A+/A++? (T4) | Low | Kept, because phones have no Ctrl + "+". A one-line explanation was tried in the header, but I removed it because it looked awkward. |
| R9 | "Could be more modern" (T1) | Low | Light polish: tighter headings and a small lift on buttons when you hover (off under reduced motion). No colours changed. |

![Figure 3: R4 in v1.1: Guide 1 step 7 now points back to step 1 (the v1.0 "before" is in the evidence pack)](../evidence/screens/revisions-v1.1/after/r1-guide1-bedtime-link-390.png)

After the changes, every check was re-run: 0 broken links, 0 serious or critical axe issues, contrast 38/38, and all unit and browser tests passing (25 unit tests, including the 6 Finder personas, and 4 Tool Finder browser tests). One mistake was caught in my own review: the first version of R5 counted the device questions separately, so the total jumped from "of 8" to "of 6". I fixed it before tagging.

**After v1.1 (v1.2):** two more problems came from the form, which I read after v1.1 was finished. **R10:** the Guide 1 tester struggled to find the hidden Digital Wellbeing app because the help was in Troubleshooting, after the steps. I moved my own Troubleshooting text to a note directly above step 1 (medium). The LeechBlock tester found its many block-set options confusing (low). I chose not to change that, because the guide deliberately fills only the options you need.

## 9. Reflection

**What worked.**
- Starting from the survey gave every design decision a reason I could point to.
- Writing the guides on my own devices made them accurate, and showed problems no desk research would find.
- Holding every tool fact to "source + date or it's marked Unverified" kept the comparison honest. So did the Freemium rule, which stops a tool looking free when its key feature is paid.

**Device fragmentation.** This was the biggest real-world lesson. On my Redmi, the Digital Wellbeing app is hidden by default (on OPPO too), so it looked broken until I found the "Show icon in the app list" setting. ScreenZen lagged on the same phone. Testing confirmed this: the slowest guide (20 minutes) was the one where the tester couldn't find the hidden app. So the hub shows where to find each tool, and gives a Plan B for every Finder pick.

**Limitations.**
- The survey is one class, and both the survey and the testing are self-reported.
- Testing was less structured than planned, and the two testing records can't be linked to each other.
- Five SUS responses is a small number.
- Tool features and prices change often. The dates checked show how fresh each fact is, but they will go out of date.
- I couldn't test the iPhone or Mac paths myself.

**Future work.**
- Run a structured second round of testing with the three planned tasks and timings.
- Re-check prices and features each term.
- Add guides for iPhone Screen Time and Firefox.

## 10. References

- Brooke, J. (1996). SUS: a "quick and dirty" usability scale. In P. W. Jordan et al. (Eds.), *Usability Evaluation in Industry* (pp. 189–194). Taylor & Francis.
- Sauro, J. (2011). *A Practical Guide to the System Usability Scale.* Measuring Usability LLC.
- W3C (2023). *Web Content Accessibility Guidelines (WCAG) 2.2.* https://www.w3.org/TR/WCAG22/
- American Academy of Ophthalmology. *Eye Strain* (5 May 2023), checked 12 Nov 2026; *Computers, Digital Devices, and Eye Strain* (27 Jun 2024), checked 13 Nov 2026.
- Fitz, N., Kushlev, K., Jagannathan, R., Lewis, T., Paliwal, D., & Ariely, D. (2019). Batching smartphone notifications can improve well-being. *Computers in Human Behavior, 101*, 84–94. Checked 13 Nov 2026.
- Ward, A. F., Duke, K., Gneezy, A., & Bos, M. W. (2017). Brain drain: the mere presence of one's own smartphone reduces available cognitive capacity. *Journal of the Association for Consumer Research, 2*(2). Via UT Austin News, checked 13 Nov 2026.
- NHS. *Insomnia* (reviewed 19 Mar 2024), checked 13 Nov 2026.
- Google Android Help: Digital Wellbeing; Control notifications on Android. Instagram Help Centre: Set a daily time limit; Turn sleep mode on or off. YouTube Help: Take a break reminder. Microsoft Support: Night light. Checked 11–13 Nov 2026.
- **Tool sources:** all 66 tool sources (official sites, store listings and my device checks), each with its date checked, are listed in `evidence/sources-and-dates.md` and at https://unscroll-pi.vercel.app/evidence/sources.

## Appendices

All appendices are in the evidence pack (https://unscroll-pi.vercel.app/evidence) and the `evidence/` folder of the project:

- **A. Survey:** questions and full results (`survey-summary.md`, percentages only).
- **B. Link test records:** `link-test-record-v1.0.md` and `link-test-record-v1.1.md`.
- **C. Accessibility:** `accessibility-checklist.md`, `accessibility-axe-report.md`, `contrast-report.md`.
- **D. Testing materials:** `testing/protocol.md`, `testing/feedback-anonymised.md`, `testing/form-responses.md`, `testing/sus-results.md`, `testing/issues.md`, and `tools/create_tester_form.gs`.
- **E. Revisions:** `changelog.md` and the before/after screenshots in `screens/`.
- **F. Resource comparison:** `resource-comparison.csv` and `.md`.
- **G. Guides as PDFs:** `guides/g1.pdf` to `guides/g5.pdf`.
- **H. Screenshot privacy log:** `screenshot-privacy-log.md`.
