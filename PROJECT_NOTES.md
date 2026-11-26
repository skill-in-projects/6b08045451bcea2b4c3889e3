# Pip's English Den: project notes

## What the app is for
A simple web game that helps kids aged 6 to 9 who speak Hebrew learn English words by playing with Pip, a cartoon fox. The English is beginner level. Hebrew appears only in short hints. No login and no personal data.

## Main screens
- **Home (`/`)**: Pip, the greeting, the theme Pip picked (Animals), star count, "Let's play!" and "My sticker book" buttons.
- **Play (`/#/play`)**: one session of 3 mini-games with 3 questions each (about 3 to 5 minutes):
  1. Find the picture: Pip says a word, the kid taps the matching picture.
  2. Finish the sentence: "The ___ says moo." with word buttons.
  3. Pip's question: "What animal is this?" typed or said out loud.
  At the end: stars earned, a new sticker, and "Great job! See you tomorrow!".
- **Sticker book (`/#/stickers`)**: 10 animal stickers, collected one per session.

## How it plays
- Pip speaks each prompt and repeats the right answer after a miss. Pip never says "wrong".
- Hebrew hint button on every question (also shown after the first miss).
- Difficulty: 2 misses in a row = easier (fewer choices). 3 first-try answers in a row = harder (more choices). Levels 1 to 3 are saved.
- Stars: one per question answered right on the first try.
- Pip's outfit changes at 10 stars (red scarf) and 25 stars (party hat).
- No timers, no penalties for missed days.

## Data and storage
- Progress (stars, stickers, level, sessions) is kept in this browser only (localStorage key `pips-english-den-progress`).
- Word lists are in `src/data/themes.js`. Only the Animals theme is built. Food, colors and family are next.
- The backend is not used.

## Decisions made
- First version: one theme (Animals), 10 animals, built end to end.
- Voice uses the browser's built-in speech. Spoken answers use the browser's speech recognition when it is available; typing always works.
- Pip is an SVG drawing in `src/components/Pip.jsx`.
