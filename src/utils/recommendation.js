import { budgets, cuisines, moods, hungerOptions } from '../data/options.js';

export function matchesBudget(food, budgetId) {
  const budget = budgets.find(({ id }) => id === budgetId);
  if (!budget) throw new RangeError(`Unknown budget: ${budgetId}`);
  if (budgetId === 'any') return true;
  // Upper boundaries are exclusive except 100k. "Over 100k" is strictly >100k.
  if (budgetId === 'over100') return food.priceMax > budget.min;
  const belowUpper = budgetId === '50to100'
    ? food.priceMin <= budget.max
    : food.priceMin < budget.max;
  return food.priceMax >= budget.min && belowUpper;
}

export function recommendFoods(catalogue, preferences, { random = Math.random, previousIds = [] } = {}) {
  const options = { mood: moods, hunger: hungerOptions, cuisine: cuisines, budget: budgets };
  for (const [key, values] of Object.entries(options)) {
    if (!values.some(({ id }) => id === preferences[key])) {
      throw new RangeError(`Unknown ${key}: ${preferences[key]}`);
    }
  }

  const previous = new Set(previousIds);
  const unique = [...new Map(catalogue.map((food) => [food.id, food])).values()];
  const eligible = unique.filter((food) =>
    (preferences.cuisine === 'all' || food.cuisine === preferences.cuisine)
    && matchesBudget(food, preferences.budget),
  );
  const ranked = eligible.map((food) => ({
    food,
    score: (food.moods.includes(preferences.mood) ? 40 : 0)
      + (preferences.hunger === 'any' || food.hungerLevel === preferences.hunger ? 20 : 0)
      + (previous.has(food.id) ? 0 : 4)
      + random(),
  }));

  const items = [];
  const usedCategories = new Set();
  // Greedy diversity bonus never outweighs a mood or hunger match.
  while (items.length < 10 && ranked.length) {
    ranked.sort((a, b) =>
      (b.score + (usedCategories.has(b.food.category) ? 0 : 10))
      - (a.score + (usedCategories.has(a.food.category) ? 0 : 10)),
    );
    const { food } = ranked.shift();
    items.push(food);
    usedCategories.add(food.category);
  }

  // Guarantee a new selection when alternatives exist, even if the top scores tie poorly.
  if (ranked.length && items.length && items.every((food) => previous.has(food.id))) {
    const alternative = ranked.find(({ food }) => !previous.has(food.id));
    if (alternative) items[items.length - 1] = alternative.food;
  }

  return {
    items,
    eligibleCount: eligible.length,
    moodMatches: items.filter((food) => food.moods.includes(preferences.mood)).length,
    hungerMatches: items.filter((food) => preferences.hunger === 'any' || food.hungerLevel === preferences.hunger).length,
  };
}
