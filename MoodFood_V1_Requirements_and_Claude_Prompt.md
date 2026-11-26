# MoodFood V1.0 --- Product Requirements & Build Prompt

## 1. Project overview

**MoodFood** is a lightweight, modern web app that recommends food based
on the user's current mood.

**Tagline:** Your Mood, Your Food.

The user selects their mood and a few simple preferences. MoodFood
returns **10 suitable food suggestions** from a curated static
catalogue.

### Version 1.0 scope

-   Frontend-only application.
-   No backend.
-   No database.
-   No authentication or user accounts.
-   No AI API or external recommendation service.
-   No favourites, history, or persistent user data.
-   Food catalogue is stored locally in the source code (JavaScript or
    JSON).
-   The app should run locally and be deployable as a static website.

## 2. Technology

Preferred stack:

-   React
-   Vite
-   JavaScript
-   CSS (Tailwind CSS is optional; do not add it unless it improves
    implementation)
-   Local static data in `src/data/foods.js` or `foods.json`

Use `localStorage` only if absolutely necessary for a temporary UI
preference. V1.0 does not need to save anything.

## 3. Food catalogue

Create a curated catalogue of **at least 180 food items**:

  Cuisine / region                   Target count
  -------------------------------- --------------
  Vietnamese --- Northern region               40
  Vietnamese --- Central region                35
  Vietnamese --- Southern region               45
  Korean                                       30
  Japanese                                     30
  **Total**                               **180**

Western/European food is explicitly out of scope for V1.0.

Include a sensible variety of dishes: noodle soups, rice dishes,
noodles, snacks, street food, hotpot, grilled food, desserts, and drinks
where appropriate. Avoid duplicate dishes under slightly different
names.

Each food item should have structured fields such as:

-   `id`: unique stable identifier
-   `name`: dish name
-   `cuisine`: `vietnamese`, `korean`, or `japanese`
-   `region`: `north`, `central`, `south`, or `null` for Korean/Japanese
-   `category`: e.g. `noodles`, `rice`, `soup`, `grilled`, `snack`,
    `dessert`, `drink`
-   `priceMin` and `priceMax`: estimated VND price range
-   `hungerLevel`: `light`, `medium`, or `hearty`
-   `moods`: array of mood identifiers the dish can suit
-   `description`: short, friendly description
-   `image`: optional local image path; do not use broken or fabricated
    image URLs

Prices are indicative estimates, not live restaurant prices. Make them
easy to edit in the data file.

## 4. User experience and features

### Main flow

1.  User opens MoodFood.
2.  User selects one mood.
3.  User selects hunger level.
4.  User selects a budget.
5.  User selects cuisine (or all cuisines).
6.  User clicks **"Find food for me"**.
7.  The app displays **10 food recommendations**.
8.  User can click **"Try another selection"** / **"Refresh
    recommendations"** to get a different set.

### Mood options

Use these moods:

-   Happy (`happy`) --- 😄
-   Sad (`sad`) --- 😢
-   Angry / frustrated (`angry`) --- 😡
-   Tired (`tired`) --- 😴
-   Feeling good / loved (`content`) --- 🥰
-   Undecided (`undecided`) --- 🤔

Mood-to-food associations are editorial suggestions for entertainment
and convenience, not scientific or medical claims.

### Hunger options

-   A little hungry (`light`)
-   Moderately hungry (`medium`)
-   Very hungry (`hearty`)
-   No preference (`any`)

### Budget options

Use VND ranges:

-   Under 30,000 VND
-   30,000--50,000 VND
-   50,000--100,000 VND
-   Over 100,000 VND

Define clear filtering semantics. For a range budget, a dish is eligible
when its estimated price range reasonably overlaps the selected budget.
For "Over 100,000 VND", include dishes whose estimated price can exceed
100,000 VND. Avoid silently returning dishes outside the selected
budget.

### Cuisine options

-   All
-   Vietnamese
-   Korean
-   Japanese

For Vietnamese dishes, optionally show the region (North, Central,
South) on each card. Do not add a separate region filter unless it fits
cleanly into the interface without making the main flow crowded.

## 5. Recommendation logic

Implement the recommendation logic locally in JavaScript. Do not call an
API.

Recommended approach:

1.  Filter by selected cuisine.
2.  Filter by budget.
3.  Score remaining dishes:
    -   Mood match: 40 points
    -   Hunger match: 20 points
    -   Budget fit: 30 points (if using scoring rather than strict
        filtering)
    -   Category/diversity preference: 10 points, if applicable
4.  Sort by score, with randomized tie-breaking.
5.  Return up to 10 recommendations.
6.  Avoid duplicate results within one result set.
7.  When refreshing, shuffle or randomize among eligible dishes so the
    same 10 are not always returned.

Important: - Do not claim that a dish scientifically improves a mood. -
If fewer than 10 dishes match strict filters, explain this and offer the
closest alternatives. Do not pretend all 10 perfectly match. - If no
dishes match, show a helpful empty state and suggest relaxing one
filter. - Make the algorithm readable, deterministic enough to test, and
easy to tune.

## 6. Design direction

Create a polished, modern, responsive interface.

Visual direction:

-   Warm, welcoming, appetizing, and uncluttered.
-   Contemporary typography and generous spacing.
-   Soft neutral background with a restrained warm accent palette.
-   Rounded cards and subtle shadows/borders.
-   Clear visual hierarchy.
-   Friendly food and mood emoji used sparingly.
-   Smooth but restrained hover and selection states.
-   Responsive layout for mobile, tablet, and desktop.
-   Accessible color contrast, keyboard focus states, and semantic
    controls.

Suggested page structure:

1.  Header with MoodFood logo/name and tagline.
2.  Hero section: "What are you craving today?" / "How are you feeling?"
3.  Mood selection cards.
4.  Hunger, budget, and cuisine controls.
5.  Primary recommendation button.
6.  Results section with 10 food cards.
7.  Empty state / no-results guidance.

Each food card should show: - Dish name - Cuisine and Vietnamese region
when applicable - Short description - Estimated price range in VND -
Category and hunger level - Optional image or attractive food
illustration/emoji

Do not make the interface look like an admin dashboard. It should feel
like a consumer food-discovery product.

## 7. Suggested project structure

``` text
moodfood/
├── index.html
├── package.json
├── public/
│   └── images/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   └── foods.js
    ├── components/
    │   ├── Header.jsx
    │   ├── MoodSelector.jsx
    │   ├── PreferenceFilters.jsx
    │   ├── FoodCard.jsx
    │   └── RecommendationResults.jsx
    ├── utils/
    │   └── recommendation.js
    └── styles/
        └── main.css
```

You may adjust this structure if there is a clear reason, but keep the
project simple and maintainable.

## 8. Quality requirements

-   The app must start with `npm install` and `npm run dev`.
-   Include a working `npm run build` script.
-   No backend, database, API keys, or server-side services.
-   No dead buttons or decorative controls that appear interactive.
-   All filters must affect the recommendations.
-   The recommendation count should be 10 when at least 10 eligible
    dishes exist.
-   Include at least 180 distinct, culturally plausible dishes with
    sensible metadata.
-   Use Vietnamese as the default UI language.
-   Keep code clean, componentized, and easy to extend.
-   Add brief comments for the recommendation algorithm and any
    non-obvious logic.
-   Do not invent restaurant names, real-time availability, or exact
    restaurant prices.

## 9. Deliverables

Please create the complete runnable project, not just a mockup or code
snippets.

When finished:

1.  Show the project file tree.
2.  Provide the full source files.
3.  Explain how to install and run it.
4.  Explain how to build the static production version.
5.  Summarize the recommendation algorithm.
6.  Confirm explicitly that there is no backend, database, or external
    AI/API dependency.
7.  If you cannot create files directly in the current environment,
    provide each file in clearly labelled code blocks.

------------------------------------------------------------------------

# Prompt to give Claude

You are a senior frontend developer and product designer. Build
**MoodFood V1.0** according to the complete product requirements in this
document.

First inspect the requirements, then implement the complete React + Vite
application. Do not stop at a visual mockup. All controls and
recommendation flows must work.

Important constraints: - Frontend only. - No backend, database,
authentication, AI API, or external recommendation API. - Store the food
catalogue locally in `src/data/foods.js` (or JSON). - Include at least
180 distinct dishes: 120 Vietnamese (40 North, 35 Central, 45 South), 30
Korean, and 30 Japanese. - Do not include Western/European dishes in
V1.0. - Return 10 recommendations based on mood, hunger, budget, and
cuisine. - Use Vietnamese for the interface. - Make the design modern,
polished, responsive, and mobile-friendly. - Implement useful empty
states and avoid silently returning unsuitable dishes when filters are
too restrictive.

Create all project files and ensure `npm run dev` and `npm run build`
work. Do not ask me to add a backend or database. At the end, provide
setup/run instructions and a concise explanation of the project
structure and recommendation logic.
