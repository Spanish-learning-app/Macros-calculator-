// Sprint 4: the backup reminder rule, the kitchen timer clock, cooked before raw in search.
import test from 'node:test';
import assert from 'node:assert/strict';
import { backupReminder } from '../../../app/core/backup.js';
import {
  buildSearchIndex,
  withSearchWords,
  isUncooked,
  searchClosest,
  typedAmount,
  searchFoods,
} from '../../../app/core/search.js';
import { targetMathLines } from '../../../app/ui/components/target-math.js';
import { computeTargets } from '../../../app/core/targets.js';
import { FOODS, RULES } from '../../../app/data/index.js';
import { createStore } from '../../../app/ui/store.js';
import { createPersistence, defaultData } from '../../../app/core/storage.js';
import { createRouter } from '../../../app/ui/router.js';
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

test('search: the typed amount is kept for the portion; an egg is a cooked egg first', () => {
  const amount = (q) => searchClosest(REAL_INDEX, q).amount ?? null;
  for (const q of ['2 roti', 'roti 2', 'roti x2', '2 x roti', '2 anday']) {
    assert.deepEqual(amount(q), { count: 2 }, q);
  }
  assert.deepEqual(amount('100 g chicken breast'), { grams: 100 });
  assert.deepEqual(amount('chicken breast 150g'), { grams: 150 });
  assert.deepEqual(typedAmount('2 kg chicken'), { grams: 2000 });
  for (const q of ['roti', '1000 roti', '2% milk', '250 ml milk', '0 roti', '7up', '']) {
    assert.equal(amount(q), null, q);
  }
  const hints = ['intl-egg-raw', 'pk-anda-curry']; // lunch's hints put these first (Nasreen 3)
  for (const q of ['egg', 'eggs', 'egs', 'huevo', 'anda', 'anday', '2 anday']) {
    const ids = searchClosest(REAL_INDEX, q, { hints, limit: 3 }).hits.map((x) => x.food.id);
    assert.deepEqual(ids.slice(0, 2), ['intl-egg-boiled', 'intl-egg-fried'], q);
    if (q !== 'egs') assert.equal(ids[2], 'intl-egg-raw', `${q}: raw is still easy to find`);
  }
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

/** A store on a shared pretend localStorage, saving at once: two of them are two tabs. */
function tabOn(box, now = '2026-12-23T13:00:00') {
  let n = 0;
  const tab = Math.random().toString(36).slice(2);
  return createStore({
    persistence: createPersistence({
      getItem: (k) => box[k] ?? null,
      setItem: (k, v) => {
        box[k] = v;
      },
      removeItem: (k) => {
        delete box[k];
      },
    }),
    rules: RULES,
    foods: FOODS,
    now: () => new Date(now),
    makeId: () => `${tab}-${(n += 1)}`,
    timers: { set: (fn) => (fn(), 1), clear: () => {} },
  });
}
const newBox = () => ({ 'mmc.v1': JSON.stringify(defaultData()) });
const names = (store) => store.day(today).entries.map((e) => e.foodId);

test('two tabs: a tab takes over what the other saved, and nothing is lost', () => {
  const box = newBox();
  const a = tabOn(box);
  const b = tabOn(box);
  b.addFood({ date: today, slot: 'dinner', foodId: 'intl-banana' });
  assert.equal(a.syncFromStorage(), true);
  assert.equal(a.syncFromStorage(), false, 'nothing new the second time');
  a.addFood({ date: today, slot: 'lunch', foodId: 'pk-roti' });
  b.syncFromStorage();
  assert.deepEqual(names(b), ['intl-banana', 'pk-roti']);
  assert.deepEqual(names(tabOn(box)), ['intl-banana', 'pk-roti']);
  delete box['mmc.v1'];
  assert.equal(b.syncFromStorage(), false, 'an emptied browser store never wipes an open tab');
  box['mmc.v1'] = '{broken';
  assert.equal(b.syncFromStorage(), false, 'nor does a damaged one');
  assert.equal(names(b).length, 2);
});

test('a changed recipe: past days are kept or changed, as the person says', () => {
  const oil = FOODS.find((f) => f.id === 'intl-cooking-oil');
  assert.ok(oil);
  const draft = (id, grams) => ({
    id,
    name: 'My karahi',
    boxes: 4,
    ingredients: [
      { foodId: 'intl-chicken-breast-raw', servingId: 'g', qty: 600 },
      { foodId: oil.id, servingId: 'g', qty: grams },
    ],
  });
  const make = () => {
    const store = tabOn(newBox());
    const id = store.saveRecipe(draft(undefined, 40));
    store.addFood({ date: '2026-12-22', slot: 'lunch', foodId: id, qty: 1.5 });
    store.addFood({ date: '2026-12-24', slot: 'lunch', foodId: id });
    return { store, id };
  };
  const kcal = (store, date) => store.totals(date).all.total.kcal;
  const kept = make();
  const before = kcal(kept.store, '2026-12-22');
  const planned = kcal(kept.store, '2026-12-24');
  assert.equal(kept.store.recipePastDays(draft(kept.id, 40)), 0, 'nothing changes, nothing asked');
  assert.equal(kept.store.recipePastDays(draft(kept.id, 80)), 1, 'the planned day does not count');
  kept.store.saveRecipe(draft(kept.id, 80), { keepPast: true });
  assert.equal(kcal(kept.store, '2026-12-22'), before);
  assert.ok(kcal(kept.store, '2026-12-24') > planned + 80, 'planned food follows the recipe');
  const [entry] = kept.store.day('2026-12-22').entries;
  kept.store.updateEntry('2026-12-22', entry.id, { servingId: entry.servingId, qty: 3 });
  assert.ok(
    Math.abs(kcal(kept.store, '2026-12-22') - before * 2) < 1e-6,
    'twice as much of the old',
  );
  assert.equal(kept.store.recipePastDays(draft(kept.id, 20)), 1);
  kept.store.updateEntry('2026-12-22', entry.id, { servingId: 'g', qty: 100 });
  assert.equal(kept.store.day('2026-12-22').entries[0].kept, undefined, 'grams start afresh');

  const changed = make();
  changed.store.saveRecipe(draft(changed.id, 80));
  assert.ok(kcal(changed.store, '2026-12-22') > before + 100);
});

test('Back closes the card on top and stays on the screen; the app itself still moves', () => {
  const on = {};
  const pushed = [];
  const win = {
    location: { hash: '#/day/2026-12-23/add/lunch' },
    history: {
      pushState: (_s, _t, hash) => {
        pushed.push(hash);
        win.location.hash = hash;
      },
      replaceState: () => {},
    },
    addEventListener: (type, fn) => {
      on[type] = fn;
    },
    removeEventListener: () => {},
  };
  let cards = 1;
  const seen = [];
  const router = createRouter(win, { closeTop: () => cards > 0 && Boolean(cards--) });
  router.subscribe((r) => seen.push(r.name));
  router.start();
  win.location.hash = '#/day';
  on.hashchange();
  assert.deepEqual([seen, pushed], [[], ['#/day/2026-12-23/add/lunch']]);
  win.location.hash = '#/day';
  on.hashchange();
  assert.deepEqual(seen, ['day'], 'no card left: Back leaves the sheet');
  cards = 1;
  router.go({ name: 'week', params: {} });
  on.hashchange();
  assert.deepEqual(seen, ['day', 'week']);
  assert.equal(cards, 1, 'a move by the app closes nothing');
});

test('search: a look-alike says so, a common word finds its own food first (755-word audit)', async () => {
  const { FOODS } = await import('../../../app/data/index.js');
  const index = buildSearchIndex(FOODS);
  const first = (q) => searchClosest(index, q).hits[0]?.food.id;
  // Only spelled like it: true. A real name, a start of one, or a word inside one: not.
  for (const q of ['poha', 'gazpaccho', 'idli'])
    assert.equal(searchClosest(index, q).alike, true, q);
  for (const q of ['roti', 'choc', 'melon']) assert.equal(searchClosest(index, q).alike, false, q);
  const want = {
    vegetables: 'pk-mix-sabzi',
    beans: 'intl-baked-beans',
    harina: 'intl-flour-white',
    flour: 'intl-flour-white',
    setas: 'intl-mushrooms-cooked',
    zumo: 'es-zumo-naranja-natural',
    crepes: 'intl-pancakes',
    semolina: 'pk-suji',
  };
  for (const [q, id] of Object.entries(want)) assert.equal(first(q), id, q);
});

test('salt and spices are not searched for: one line says they do not count', async () => {
  const { isNotCounted } = await import('../../../app/ui/components/search-notes.js');
  for (const q of ['salt', 'namak', 'haldi', 'canela', 'yeast'])
    assert.equal(isNotCounted(q), true, q);
  for (const q of ['salted butter', 'sal', 'masala dosa']) assert.equal(isNotCounted(q), false, q);
});

test('search: a "!" word marks the food people mean, below their own recipe and their habits', () => {
  const food = (id, name, more = {}) => ({
    id,
    name,
    group: 'daal-legume',
    aliases: ['daal'],
    ...more,
  });
  const foods = withSearchWords(
    [
      food('a', 'Daal mash'),
      food('b', 'Masoor daal, red lentils'),
      food('c', 'Mine', { userRecipe: true }),
    ],
    { b: '!daal, dhal' },
  );
  assert.deepEqual(foods[1].aliases, ['daal', 'dhal'], 'the mark is not part of the word');
  assert.deepEqual(foods[1].firstFor, ['daal']);
  const index = buildSearchIndex(foods);
  const ids = (options) => searchClosest(index, 'dal', options).hits.map((x) => x.food.id);
  assert.deepEqual(ids(), ['c', 'b', 'a']);
  assert.deepEqual(ids({ hints: ['a'] }), ['c', 'b', 'a'], 'a meal hint does not undo it');
  assert.deepEqual(ids({ boosts: { a: 1 } }), ['c', 'a', 'b'], 'what someone logs often does');
});

test('search: "X with Y" that is no dish shows X and Y, not one of them (Meeting 007)', async () => {
  const { FOODS } = await import('../../../app/data/index.js');
  const index = buildSearchIndex(FOODS);
  const want = {
    'pollo a la plancha con patatas': ['intl-chicken-breast-roasted', 'intl-potato-boiled'],
    'grilled salmon with green beans': ['intl-salmon-fillet-cooked', 'intl-green-beans-boiled'],
    'scrambled eggs and brown bread': ['intl-egg-scrambled', 'es-pan-integral'],
    'greek yogurt + honey, with walnuts': ['es-yogur-griego', 'intl-walnuts'],
  };
  for (const [q, expected] of Object.entries(want)) {
    const { hits, closest } = searchClosest(index, q);
    assert.ok(closest.length >= 2, q);
    for (const id of expected)
      assert.ok(
        hits.some((x) => x.food.id === id),
        `${q}: ${id}`,
      );
  }
  // A dish with "with" or "and" in its name is still one food.
  assert.equal(searchClosest(index, 'fish and chips').closest, null);
  assert.equal(searchClosest(index, 'roti with ghee').hits[0].food.id, 'pk-roti-ghee');
});

test('a prep people cooked shows what they say, and only that puts it under Popular (Sprint 5)', async () => {
  const { matchesEffort } = await import('../../../app/ui/components/prep-bits.js');
  const { triedOf } = await import('../../../app/ui/components/recipe-method.js');
  const tried = { text: 'Good on day 4.', title: 'A cook', url: 'https://example.org/r' };
  assert.deepEqual(triedOf({ tried }), tried);
  assert.equal(matchesEffort({ tried }, 'popular'), true);
  for (const bad of [
    {},
    { tried: { ...tried, url: 'http://example.org' } },
    { tried: { ...tried, text: ' ' } },
  ]) {
    assert.equal(triedOf(bad), null);
    assert.equal(matchesEffort(bad, 'popular'), false);
  }
});
