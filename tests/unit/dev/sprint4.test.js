// Sprint 4: the backup reminder rule, the kitchen timer clock, cooked before raw in search.
import test from 'node:test';
import assert from 'node:assert/strict';
import { backupReminder } from '../../../app/core/backup.js';
import { FOODS } from '../../../app/data/index.js';
import { buildSearchIndex, isUncooked, searchFoods } from '../../../app/core/search.js';
import { canTime, clockText } from '../../../app/ui/components/cook-timers.js';

const today = '2026-12-23';
const due = (loggedDays, backup) => backupReminder({ backup, loggedDays, today }).due;

test('backup: asks after 10 logged days, then monthly, and waits two weeks after "Not now"', () => {
  assert.equal(due(9, null), false);
  assert.equal(due(10, null), true);
  assert.equal(due(40, { last: '2026-11-24' }), false, '29 days ago');
  assert.equal(due(40, { last: '2026-11-23' }), true, '30 days ago');
  assert.equal(due(40, { later: '2026-12-10' }), false, '13 days ago');
  assert.equal(due(40, { later: '2026-12-09' }), true);
  assert.equal(due(40, { last: '2026-12-20', later: '2026-10-01' }), false);
});

test('backup: a damaged setting never throws', () => {
  for (const bad of [undefined, 'x', { last: 'yesterday' }, { last: 5, later: null }]) {
    assert.deepEqual(backupReminder({ backup: bad, loggedDays: 10, today }), {
      due: true,
      last: null,
    });
  }
});

test('timer: clock text and which steps can be timed', () => {
  assert.deepEqual([0, 0.4, 59.2, 65, 3725].map(clockText), [
    '0:00',
    '0:01',
    '1:00',
    '1:05',
    '1:02:05',
  ]);
  assert.deepEqual([null, 0, 0.5, 180, 480].map(canTime), [false, false, true, true, false]);
});

test('search: a cooked food comes before its raw or dry record', () => {
  const index = buildSearchIndex(FOODS);
  for (const q of [
    'quinoa',
    'chicken breast',
    'chicken thigh',
    'prawns',
    'squid',
    'noodles',
    'rice',
  ]) {
    const [first] = searchFoods(index, q).hits;
    assert.equal(isUncooked(first.food), false, `${q} -> ${first.food.id}`);
  }
  assert.equal(searchFoods(index, 'chicken breast raw').hits[0].food.id, 'intl-chicken-breast-raw');
  assert.equal(searchFoods(index, 'quinoa dry').hits[0].food.id, 'intl-quinoa-dry');
});

test('search: whole words come before the start of a longer word; a category word lists its kind', () => {
  const index = buildSearchIndex(FOODS);
  const ids = (q, limit = 20) => searchFoods(index, q, { limit }).hits.map((x) => x.food.id);
  assert.ok(!ids('pan', 5).includes('intl-water'), 'pan is bread before pani');
  assert.ok(!ids('pasta', 3).includes('intl-carrot'), 'pasta before pastanaga');
  for (const q of ['fish', 'pescado', 'machli', 'peix']) {
    const found = ids(q);
    for (const id of ['intl-salmon-fillet-cooked', 'es-merluza-cooked', 'intl-cod-cooked']) {
      assert.ok(found.includes(id), `${q} lists ${id}`);
    }
    assert.ok(!found.includes('intl-chicken-breast-roasted'), `${q} is not meat`);
  }
  assert.ok(ids('fruta', Infinity).includes('intl-strawberries'));
  assert.ok(ids('fruits', Infinity).includes('intl-peach'), 'plural');
  assert.ok(ids('meat', Infinity).includes('intl-lamb-chop'));
  assert.ok(!ids('meat', Infinity).includes('intl-cod-cooked'));
});
