# Your guide inputs: what to put here

One folder per guide: `g1/` … `g5/`. Raw files here are **never published as-is**. `npm run screenshots` makes privacy-safe copies for the site.

| Guide | Topic | Device |
|---|---|---|
| g1 | Digital Wellbeing: app timer + Bedtime mode | your Redmi |
| g2 | Instagram: daily limit, Sleep mode, notifications | your Redmi |
| g3 | LeechBlock NG in Chrome/Brave | your Windows laptop |
| g4 | Unhook on YouTube | your Windows laptop |
| g5 | Google Security/Privacy Checkup + Have I Been Pwned | phone or laptop |

## In each folder

1. **Screenshots** named `01.png`, `02.png`, … in step order. One per key step is enough.
   - Phone: the status bar (time, battery, notification icons) is cropped automatically.
   - Laptop: crop out the browser's bookmarks bar and other tabs if you can.
   - G5: avoid showing your email, name, photo, device names or locations, or use a fresh test Google account. Anything still visible gets blurred.
2. **`notes.md`** in your own words:
   - Each step you actually did: what you tapped, what you saw.
   - What confused you or went wrong (brand quirks, missing menus).
   - How to undo it.
   - How long it took, start to finish (minutes).
   - Quick accessibility check: does the app/extension follow dark mode? Does bigger system text work?
   - The exact device, OS/browser version and the date you did it.

That's it. Claude Code views every screenshot, writes the blur boxes and privacy notes into `blur.json`, highlights the button to tap, turns your notes into the guide page (keeping your wording), and shows you the result to confirm.

## `blur.json` (Claude Code fills this in; shown so you know what it does)

```json
{
  "03.png": {
    "blur": [{ "x": 5, "y": 12, "w": 60, "h": 4, "why": "email address" }],
    "seen": "Email address under the account name",
    "reviewed": "2026-11-13"
  }
}
```
Boxes are percentages of the image. The site build refuses to publish any screenshot without `seen` and `reviewed`.
