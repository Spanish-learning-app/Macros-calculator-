// Sprint 4: the backup reminder rule, the kitchen timer clock, cooked before raw in search.
import test from 'node:test';
import assert from 'node:assert/strict';
import { backupReminder } from '../../../app/core/backup.js';
import {
  buildSearchIndex,
  isUncooked,
  searchClosest,
  searchFoods,
} from '../../../app/core/search.js';
import { targetMathLines } from '../../../app/ui/components/target-math.js';
import { computeTargets } from '../../../app/core/targets.js';
import { FOODS, RULES } from '../../../app/data/index.js';
import { canTime, clockText } from '../../../app/ui/components/cook-timers.js';

const REAL_INDEX = buildSearchIndex(FOODS);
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

test('search: an amount typed with the food is ignored, a number in a name is not', () => {
  const top = (q) => searchClosest(REAL_INDEX, q, { limit: 3 });
  for (const q of ['2 roti', 'roti 2', '2 rotis']) {
    const { hits, closest } = top(q);
    assert.equal(hits[0].food.id, 'pk-roti', q);
    assert.equal(closest, null, 'roti is what was asked for, so nothing is called "closest"');
  }
  assert.equal(top('3 eggs').hits[0].food.id, 'intl-egg-boiled');
  assert.match(top('100 g chicken breast').hits[0].food.id, /^intl-chicken-breast/);
  assert.match(top('0% yogurt').hits[0].food.name, /0|nonfat/i);
  assert.equal(top('7up').hits[0].food.id, 'intl-soda-lemon-lime');
  assert.equal(top('raw onion').hits[0].food.id, 'intl-onion');
  assert.equal(top('onion raw').hits[0].food.id, 'intl-onion');
});

test('search: with no match, the closest foods come with the words that were used', () => {
  const run = (q, options) => searchClosest(REAL_INDEX, q, options);
  const shop = run('Skyr Hacendado');
  assert.deepEqual(shop.closest, ['Skyr']);
  assert.equal(shop.hits[0].food.id, 'intl-skyr');
  const purple = run('purple cream cheese');
  assert.deepEqual(purple.closest, ['cream cheese'], 'said back as typed, not folded');
  assert.equal(purple.hits[0].food.id, 'intl-cream-cheese');
  const two = run('banana salmon');
  assert.deepEqual(two.closest, ['banana', 'salmon'], 'two foods: both are shown');
  assert.deepEqual(run('qwxz vbnk'), { hits: [], hidden: [], closest: null });
  assert.equal(run('').closest, null);
  const pork = run('chorizo pizza', { fuzzy: false });
  assert.equal(pork.closest, null, 'a pork word is never relaxed into another food');
});

test('targets: the explanation uses the numbers of the calculation', () => {
  const me = {
    sex: 'male',
    ageYears: 31,
    heightCm: 178,
    weightKg: 84,
    activity: 'moderate',
    lifts: true,
    goal: 'lose',
    rateKgPerWeek: 0.5,
    healthFlags: [],
  };
  const explain = (profile, more = {}) =>
    targetMathLines({ result: computeTargets(profile, RULES), profile, rules: RULES, ...more });
  const lose = explain(me);
  assert.match(lose[0], /1,?800 kcal a day \(Mifflin/); // 1802.5 by hand
  assert.match(lose[1], /1\.55: you burn about 2,?790 kcal/); // 2794 by hand
  assert.match(lose[2], /lose about 0\.5 kg a week you eat 550 kcal less: 2,?240 kcal/);
  assert.match(lose[3], /Protein: 2 g .*because you lift weights and you want to lose weight/);
  assert.match(lose[4], /Fat: 30 % .*Carbs: the rest/);
  assert.equal(lose.length, 5);
  assert.match(explain({ ...me, goal: 'maintain' })[2], /eat what you burn/);
  assert.match(explain({ ...me, goal: 'gain', rateKgPerWeek: 0.25 })[2], /gain .* more/);
  assert.match(explain({ ...me, bodyFatPct: 18 })[0], /Katch-McArdle/);
  assert.match(explain(me, { overrides: { kcal: 2000 } }).at(-1), /you typed yourself/);
  assert.deepEqual(targetMathLines({ result: null, profile: null, rules: RULES }), []);
});
