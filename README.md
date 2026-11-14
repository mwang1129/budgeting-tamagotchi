# Bloom — Savings Sanctuary

A playful savings tracker built with HTML, CSS, and vanilla JavaScript. Open `index.html` in a modern browser or host the files directly on GitHub Pages. No install, libraries, or build step is required.

## GitHub Pages

Commit `index.html`, `styles.css`, `core.js`, and `app.js`. In **Settings → Pages**, select **Deploy from a branch**, your branch, and **/ (root)**. All asset links are relative. Google Fonts is optional and has system font fallbacks.

## Your little world

- First-time visitors can enter their own dream, actual starting savings, companion type, and name. A clearly labeled $350 demo is optional.
- Every goal has separate transactions, companion, habitat, weekly quests, reflections, and scrapbook. Use the dream tabs to choose where a deposit goes.
- Choose a sprout, dragon, cat, or cloud. Each has four forms at 0%, 25%, 50%, and 100% of the current target. Newly earned evolution stages create scrapbook memories and an animated celebration.
- Backgrounds, a plant, and a chair unlock at milestones. Earned unlocks and milestone memories remain after withdrawals; the current companion form follows the current savings balance. Target edits also recalculate evolution.
- Optional quests record the amount you actually saved and become available again seven days after completion for that goal. They never add money automatically.
- Withdrawals cannot exceed the saved balance. All accounting uses integer cents.
- Weekly check-ins appear when due while you visit the site. There are no push notifications. Reflections and personal notes join the goal’s scrapbook with a portrait and date.
- Export downloads all dreams as a JSON backup. Import validates the file and asks before replacing current browser data. Export your current data first if you need a copy; imports replace rather than merge.

## Storage and upgrades

Data stays in this browser in `bloom-savings-v2`. Existing `bloom-savings-v1` data is migrated on first use, preserving the original goal, name, and deposits. The old key is retained. Export before clearing browser data or moving devices. There is no bank connection or account synchronization. Storage failure messages tell you when an export is needed.

## Verification

Run `node --check app.js`, `node --check core.js`, and `node tests.cjs` with Node.js for development checks. Node is not needed to use or host the site. Tests cover savings rules, migration, backup validation, UI handlers, independent goals, quests, decor, reflections, and persistence. The handler tests use a minimal DOM; they do not replace visual browser checks.
