# MoodFood

A static React + Vite app that suggests 10 dishes from a local catalogue, based on mood, hunger, budget and cuisine. The UI is in Vietnamese. `README.md` describes the behaviour in detail, and `MoodFood_V1_Requirements_and_Claude_Prompt.md` holds the V1 requirements.

## Commands

- `npm ci`: install dependencies (Node 20.19+ or 22.12+).
- `npm test`: unit tests with `node --test` (`src/utils/recommendation.test.js`).
- `npm run build`: production build into `dist/`.
- `npm run dev`: local dev server.

A push to `main` runs `.github/workflows/deploy-pages.yml`, which tests, builds and deploys to GitHub Pages. Every merge goes live.

## Rules

- The app runs entirely in the browser. Do not add a backend, a database, login, `localStorage`, an external API, AI calls, or remote images and fonts. After the page loads, choosing and refreshing dishes needs no network.
- Assets are local files bundled by Vite. `base: './'` in `vite.config.js` keeps paths relative, because the app is served from the `/moodfood/` subpath.
- All user-facing text is Vietnamese. Mood suggestions are editorial, never scientific or medical claims.
- Text and primary buttons keep a contrast ratio of at least 4.5:1 on their backgrounds. Controls stay keyboard accessible, with visible focus states.
- Catalogue rows in `src/data/foods.js` give prices in thousands of VND; `toFoods` converts them to VND. IDs are stable and unique, and names are not duplicated.
- The tests pin the catalogue at 180 dishes (40 North, 35 Central, 45 South, 30 Korean, 30 Japanese). A change to the catalogue size updates those counts in the test and in `README.md`.
- Budget filtering is a price-range overlap, and the scoring weights are listed in `README.md`. A change to filtering or scoring updates `README.md` and the tests in the same change.
- Logic in `src/utils/` comes with tests. Use the seeded random helper in the test file, so results are repeatable.
