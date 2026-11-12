# Test protocol

How each test session runs (spec §10.1). Same steps for every tester.

## Testers

- 3 to 5 classmates who didn't help build the site.
- Before starting, the tester hears: "This is anonymous, for a class project, and you can stop any time." They agree out loud.
- Testers are labelled T1 to T5. No names, photos or contact details are recorded.

## Setup

- The tester's own phone (preferred) or laptop.
- About 10 to 12 minutes per session.
- The tester is asked to think aloud. The observer watches quietly and doesn't help unless the tester is stuck for more than 2 minutes.

## Tasks

| Task | What the tester is told | Counts as done when |
|---|---|---|
| A: Find | "You get distracted by Instagram at night and don't want to pay. Use the site to choose a tool." | They reach Digital Wellbeing, Instagram's own tools or ScreenZen, and the matching guide. |
| B: Follow a guide | "Follow Guide N on your own device." Guides are shared out so G1, G2 and G3 are each covered at least once, and all 5 if possible. | The setting is switched on on their device. |
| C: Compare (1 minute) | "Which of LeechBlock NG and Cold Turkey works on a Mac and is fully free?" | They answer LeechBlock NG, using the site. |

## What the observer writes down

For each task: done (yes / partly / no), time taken, mistakes, places they hesitated, and anything they said that shows what they were thinking (word for word).

## After the tasks

The tester fills in the anonymous form (made with `tools/create_tester_form.gs`):

- the 10 standard System Usability Scale (SUS) questions, scored 1 to 5;
- "What confused you?" and "What would you change?"

## What happens to the results

- Observer notes → `evidence/testing/feedback-anonymised.md` (tester, device, task, done, time, problems, quote). Feedback is never invented or reworded to sound better.
- Form answers → `npm run sus` → `evidence/testing/sus-results.md`.
- Each problem → `evidence/testing/issues.md` with a severity (high, medium, low) and what we decided to do about it.
- Fixes go into version 1.1 and are listed in the changelog with before and after screenshots.
