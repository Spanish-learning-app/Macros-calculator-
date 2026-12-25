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

test('search words: "!" foods come first for their word, whatever the meal suggests', () => {
  const marked = new Map(); // word -> the foods that carry it with a "!" (chai: with and without water)
  for (const [id, text] of Object.entries(words))
    for (const word of text.split(',').map((w) => w.trim()))
      if (word.startsWith('!'))
        marked.set(word.slice(1), [...(marked.get(word.slice(1)) ?? []), id]);
  const bad = [];
  for (const [word, ids] of marked) {
    const hints = FOODS.map((f) => f.id).filter((id) => !ids.includes(id)); // the worst case
    for (const options of [{}, { hints }]) {
      const { hits } = searchClosest(index, word, { limit: ids.length, ...options });
      const got = hits.map((x) => x.food.id);
      if (!ids.every((id) => got.includes(id))) bad.push(`${word}: got ${got.join(', ')}`);
    }
  }
  assert.ok(marked.size >= 10);
  assert.deepEqual(bad, []);
});
