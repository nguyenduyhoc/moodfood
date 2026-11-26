import test from 'node:test';
import assert from 'node:assert/strict';
import { foods } from '../data/foods.js';
import { moods, hungerOptions, budgets, cuisines, categories } from '../data/options.js';
import { matchesBudget, recommendFoods } from './recommendation.js';

const preferences = { mood: 'happy', hunger: 'medium', budget: '30to50', cuisine: 'all' };
function seededRandom(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

test('catalogue has 180 distinct dishes with the required regional counts and valid metadata', () => {
  assert.equal(foods.length, 180);
  assert.equal(new Set(foods.map(({ id }) => id)).size, 180);
  assert.equal(new Set(foods.map(({ name }) => name.toLocaleLowerCase('vi'))).size, 180);
  for (const [key, count] of Object.entries({ north: 40, central: 35, south: 45, korean: 30, japanese: 30 })) {
    assert.equal(foods.filter((food) => food.region === key || food.cuisine === key).length, count, key);
  }
  for (const food of foods) {
    assert.ok(food.priceMin > 0 && food.priceMax >= food.priceMin, food.id);
    assert.ok(categories[food.category], food.id);
    assert.ok(hungerOptions.some(({ id }) => food.hungerLevel === id && id !== 'any'), food.id);
    assert.ok(food.moods.length && food.moods.every((mood) => moods.some(({ id }) => id === mood)), food.id);
    assert.equal(new Set(food.moods).size, food.moods.length, food.id);
    assert.ok(food.name && food.description, food.id);
    assert.ok(cuisines.some(({ id }) => id === food.cuisine && id !== 'all'), food.id);
    assert.ok(food.cuisine === 'vietnamese' ? ['north', 'central', 'south'].includes(food.region) : food.region === null, food.id);
  }
});

test('budget overlaps respect 30k, 50k and strictly over 100k boundaries', () => {
  const dish = (priceMin, priceMax) => ({ priceMin, priceMax });
  assert.equal(matchesBudget(dish(30000, 50000), 'under30'), false);
  assert.equal(matchesBudget(dish(20000, 30000), 'under30'), true);
  assert.equal(matchesBudget(dish(20000, 30000), '30to50'), true);
  assert.equal(matchesBudget(dish(50000, 70000), '30to50'), false);
  assert.equal(matchesBudget(dish(30000, 50000), '50to100'), true);
  assert.equal(matchesBudget(dish(100000, 100000), '50to100'), true);
  assert.equal(matchesBudget(dish(100000, 100000), 'over100'), false);
  assert.equal(matchesBudget(dish(90000, 110000), 'over100'), true);
  assert.equal(matchesBudget(dish(110000, 150000), '50to100'), false);
});

test('every preference combination returns exactly min(10, eligible count), with strict filters and no duplicates', () => {
  for (const mood of moods) for (const hunger of hungerOptions) for (const budget of budgets) for (const cuisine of cuisines) {
    const selected = { mood: mood.id, hunger: hunger.id, budget: budget.id, cuisine: cuisine.id };
    const expected = foods.filter((food) => (selected.cuisine === 'all' || food.cuisine === selected.cuisine) && matchesBudget(food, selected.budget));
    const result = recommendFoods(foods, selected, { random: seededRandom(42) });
    assert.equal(result.eligibleCount, expected.length);
    assert.equal(result.items.length, Math.min(10, expected.length));
    assert.equal(new Set(result.items.map(({ id }) => id)).size, result.items.length);
    assert.ok(result.items.every((food) => expected.includes(food)));
    assert.equal(result.moodMatches, result.items.filter((food) => food.moods.includes(selected.mood)).length);
    assert.equal(result.hungerMatches, result.items.filter((food) => selected.hunger === 'any' || food.hungerLevel === selected.hunger).length);
    if (expected.length > 10) {
      const refreshed = recommendFoods(foods, selected, { random: seededRandom(42), previousIds: result.items.map(({ id }) => id) });
      assert.equal(refreshed.items.length, 10);
      assert.ok(refreshed.items.some((food) => !result.items.includes(food)));
      assert.ok(refreshed.items.every((food) => expected.includes(food)));
    }
  }
});

test('any budget includes every price while preserving cuisine filtering', () => {
  assert.equal(matchesBudget({ priceMin: 1000, priceMax: 1000 }, 'any'), true);
  assert.equal(matchesBudget({ priceMin: 1000000, priceMax: 2000000 }, 'any'), true);
  const unrestricted = recommendFoods(foods, { ...preferences, budget: 'any' });
  assert.equal(unrestricted.eligibleCount, foods.length);
  assert.equal(unrestricted.items.length, 10);
  for (const cuisine of cuisines.filter(({ id }) => id !== 'all')) {
    const result = recommendFoods(foods, { ...preferences, budget: 'any', cuisine: cuisine.id });
    assert.equal(result.eligibleCount, foods.filter((food) => food.cuisine === cuisine.id).length);
    assert.equal(result.items.length, 10);
    assert.ok(result.items.every((food) => food.cuisine === cuisine.id));
  }
});

test('mood, hunger and category diversity affect ranking without relaxing hard filters', () => {
  const sample = Array.from({ length: 14 }, (_, index) => ({
    id: `dish-${index}`, cuisine: 'vietnamese', priceMin: 35000, priceMax: 45000,
    category: index === 0 ? 'rice' : 'noodles',
    hungerLevel: index < 5 ? 'light' : 'hearty',
    moods: index < 7 ? ['happy'] : ['sad'],
  }));
  const happy = recommendFoods(sample, { ...preferences, hunger: 'light' }, { random: () => 0 });
  const sad = recommendFoods(sample, { ...preferences, mood: 'sad', hunger: 'hearty' }, { random: () => 0 });
  assert.ok(happy.items.slice(0, 5).every((food) => food.hungerLevel === 'light' && food.moods.includes('happy')));
  assert.ok(sad.items.slice(0, 7).every((food) => food.hungerLevel === 'hearty' && food.moods.includes('sad')));
  assert.equal(happy.items[0].category, 'rice');
  const diverse = recommendFoods(sample.map((food, index) => ({ ...food, moods: ['happy'], hungerLevel: 'medium', category: index === 13 ? 'rice' : 'noodles' })), preferences, { random: () => 0 });
  assert.equal(diverse.items[1].category, 'rice');
});

test('sparse and empty results remain honest; invalid options fail explicitly', () => {
  const sparse = recommendFoods(foods, { ...preferences, cuisine: 'japanese', budget: 'under30' });
  assert.ok(sparse.items.length > 0 && sparse.items.length < 10);
  assert.equal(sparse.items.length, sparse.eligibleCount);
  assert.deepEqual(recommendFoods([], preferences).items, []);
  assert.equal(recommendFoods([{ ...foods[0], priceMin: 200000, priceMax: 300000 }], preferences).eligibleCount, 0);
  assert.throws(() => recommendFoods(foods, { ...preferences, budget: 'invalid' }), RangeError);
  assert.throws(() => matchesBudget(foods[0], 'invalid'), RangeError);
});

test('seeded results are repeatable, and duplicate source IDs never duplicate recommendations', () => {
  const first = recommendFoods(foods, preferences, { random: seededRandom(7) });
  assert.deepEqual(first, recommendFoods(foods, preferences, { random: seededRandom(7) }));
  assert.deepEqual(first, recommendFoods([...foods, ...foods], preferences, { random: seededRandom(7) }));
});
