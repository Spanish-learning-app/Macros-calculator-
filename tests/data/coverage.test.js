// Coverage gate (MISTAKES M-18): everyday searches must find the everyday food.
// The list and its owners: research/everyday/coverage.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FOODS } from '../../app/data/index.js';
import { buildSearchIndex, searchFoods } from '../../app/core/search.js';
import { JAVIER, OMAR, YUSUF, ZAINAB } from '../../research/everyday/coverage.mjs';

const index = buildSearchIndex(FOODS);
const ids = new Set(FOODS.map((f) => f.id));

for (const [who, list] of Object.entries({ JAVIER, YUSUF, ZAINAB, OMAR })) {
  test(`coverage: every everyday search has a decision and finds its food (${who})`, () => {
    const bad = [];
    for (const [query, id, reason] of list) {
      if (id === undefined) bad.push(`${query}: no decision yet`);
      else if (id === null) {
        if (!reason) bad.push(`${query}: left out without a reason`);
      } else if (!ids.has(id)) bad.push(`${query}: ${id} does not exist`);
      else {
        // halalOnly off: a not-halal food (a lard polvorón) is still a right answer, shown as such.
        const { hits } = searchFoods(index, query, { limit: 3, halalOnly: false });
        if (!hits.some((h) => h.food.id === id))
          bad.push(
            `${query}: wanted ${id}, got ${hits.map((h) => h.food.id).join(', ') || 'nothing'}`,
          );
      }
    }
    assert.deepEqual(bad, []);
  });
}
