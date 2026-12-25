// Extra search words (app/data/search-words.js): every id exists, and every word finds its food.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FOODS } from '../../app/data/index.js';
import words from '../../app/data/search-words.js';
import { buildSearchIndex, searchClosest } from '../../app/core/search.js';

const index = buildSearchIndex(FOODS);
const ids = new Set(FOODS.map((f) => f.id));

test('search words: every id is a food, and every word lists it in the top 6', () => {
  const bad = [];
  for (const [id, text] of Object.entries(words)) {
    if (!ids.has(id)) bad.push(`${id} does not exist`);
    for (const word of text.split(',').map((w) => w.trim().replace(/^!/, ''))) {
      const { hits, closest } = searchClosest(index, word, { limit: 6 });
      if (closest || !hits.some((x) => x.food.id === id))
        bad.push(`${word}: wanted ${id}, got ${hits.map((x) => x.food.id).join(', ')}`);
    }
  }
  assert.deepEqual(bad, []);
});

test('search words: a "!" word brings its food first, whatever the meal suggests', () => {
  const others = FOODS.map((f) => f.id);
  const bad = [];
  let count = 0;
  for (const [id, text] of Object.entries(words)) {
    for (const marked of text.split(',').map((w) => w.trim())) {
      if (!marked.startsWith('!')) continue;
      count += 1;
      const hints = others.filter((other) => other !== id); // the worst case: every rival is a hint
      for (const options of [{}, { hints }]) {
        const { hits } = searchClosest(index, marked.slice(1), { limit: 3, ...options });
        if (hits[0]?.food.id !== id) bad.push(`${marked}: got ${hits[0]?.food.id}`);
      }
    }
  }
  assert.ok(count >= 10);
  assert.deepEqual(bad, []);
});
