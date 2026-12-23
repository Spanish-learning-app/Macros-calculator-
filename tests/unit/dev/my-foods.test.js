// The person's own foods (ARCHITECTURE §15): label maths, typing slips, and the store actions.
import test from 'node:test';
import assert from 'node:assert/strict';
import { labelNumber, myFoodFrom, myFoodInput } from '../../../app/core/my-foods.js';
import { validateFood, nutrientsForPortion } from '../../../app/core/foods.js';
import { createStore } from '../../../app/ui/store.js';
import { RULES, FOODS } from '../../../app/data/index.js';

const ctx = { id: 'my-food-a', date: '2026-12-23' };
const bar = {
  name: ' Hacendado  protein bar ',
  per: 'serving',
  servingLabel: 'bar',
  servingGrams: '45',
  kcal: '170',
  protein: '15',
  carbs: '14,5',
  fat: '5.6',
  fiber: '3',
  halal: 'check',
};
const per100 = {
  name: 'Granola',
  per: '100g',
  servingLabel: '',
  servingGrams: '',
  kcal: '450',
  protein: '10',
  carbs: '60',
  fat: '17',
  fiber: '7',
  halal: 'halal',
};

test('numbers as people type them', () => {
  assert.equal(labelNumber('12,5'), 12.5);
  assert.equal(labelNumber(' 40 g'), 40);
  assert.equal(labelNumber(''), null);
  assert.equal(labelNumber(0), 0);
  for (const bad of ['abc', '-3', '1.2.3', '1e3', '½'])
    assert.ok(Number.isNaN(labelNumber(bad)), bad);
});

test('per serving: one serving gives back exactly the label', () => {
  const { food, problems, warnings } = myFoodFrom(bar, ctx);
  assert.deepEqual([problems, warnings], [{}, []]);
  assert.deepEqual(validateFood(food), []);
  assert.equal(food.name, 'Hacendado protein bar');
  assert.equal(food.servings[0].label, '1 bar');
  const n = nutrientsForPortion(food, 'serving', 1);
  assert.ok(Math.abs(n.kcal - 170) < 1e-9 && Math.abs(n.carbs - 14.5) < 1e-9);
});

test('per 100 g: a serving is optional; the form reopens as it was typed', () => {
  const { food } = myFoodFrom(per100, ctx);
  assert.deepEqual(food.servings, [{ id: '100g', label: '100 g', grams: 100, default: true }]);
  assert.deepEqual(food.halal, { status: 'halal' });
  assert.deepEqual(myFoodInput(food), per100);
  const again = myFoodInput(myFoodFrom(bar, ctx).food);
  assert.deepEqual(
    [again.per, again.servingGrams, again.kcal, again.carbs, again.servingLabel],
    ['serving', '45', '170', '14.5', '1 bar'],
  );
});

test('typing slips are caught before they reach the day', () => {
  const problem = (patch, field, re) => {
    const { food, problems } = myFoodFrom({ ...per100, ...patch }, ctx);
    assert.equal(food, null);
    assert.match(problems[field] ?? '', re, JSON.stringify(problems));
  };
  problem({ name: ' ' }, 'name', /name/);
  problem({ kcal: '' }, 'kcal', /Type the kcal/);
  problem({ kcal: 'lots' }, 'kcal', /number/);
  problem({ kcal: '1883' }, 'kcal', /kJ number.*about 450/);
  problem({ kcal: '950', fat: '' }, 'kcal', /900/);
  problem({ protein: '70' }, 'protein', /more than 100 g/);
  problem({ per: 'serving' }, 'servingGrams', /weighs/);
  problem({ servingLabel: 'pot' }, 'servingGrams', /pot/);
  problem({ servingGrams: '0' }, 'servingGrams', /number of grams/);
  problem({ ...bar, servingGrams: '10' }, 'kcal', /pure oil/);
  // a kJ slip in a small serving is still under 900 kcal per 100 g only after the macros are read
  problem({ ...bar, kcal: '711' }, 'kcal', /kJ number.*about 170/);
});

test('odd but possible labels warn once and can be accepted', () => {
  assert.match(myFoodFrom({ ...per100, kcal: '300' }, ctx).warnings[0], /about 447 kcal.*300/);
  assert.match(myFoodFrom({ ...per100, protein: '', fat: '' }, ctx).warnings[0], /protein and fat/);
  assert.deepEqual(
    myFoodFrom({ ...per100, kcal: '0', protein: '0', carbs: '0', fat: '0', fiber: '' }, ctx)
      .warnings,
    [],
  );
});

test('an unmarked food says Check, never halal', () => {
  const { food } = myFoodFrom({ ...per100, halal: undefined }, ctx);
  assert.equal(food.halal.status, 'check');
  assert.ok(food.halal.reason);
  assert.equal(myFoodFrom({ ...per100, halal: 'not-halal' }, ctx).food.halal.status, 'not-halal');
});

function makeStore(data = null) {
  let n = 0;
  return createStore({
    foods: FOODS,
    rules: RULES,
    now: () => new Date(2026, 11, 23, 12, 0),
    makeId: () => `x${(n += 1)}`,
    persistence: {
      load: () => ({ data, status: data ? 'ok' : 'empty' }),
      save: () => ({ ok: true }),
    },
  });
}

test('store: save, find, add, edit, and delete an own food', () => {
  const store = makeStore();
  const warned = store.saveMyFood({ ...per100, kcal: '300' });
  assert.equal(warned.ok, false);
  assert.equal(store.myFoods().length, 0, 'a warning does not save');
  const { ok, id } = store.saveMyFood(per100);
  assert.ok(ok);
  assert.equal(store.search('granola').hits[0].food.id, id, 'the own food comes first');
  assert.equal(
    store.saveMyFood({ ...per100, name: 'GRANOLA' }).problems.name.slice(0, 11),
    'You already',
  );

  const date = store.today();
  store.addFood({ date, slot: 'breakfast', foodId: id, servingId: '100g', qty: 0.5 });
  assert.equal(store.totals(date).eaten.total.kcal, 225);
  assert.ok(store.saveMyFood({ ...per100, kcal: '460' }, { id }).ok);
  assert.equal(store.totals(date).eaten.total.kcal, 230, 'days follow a corrected label');

  assert.equal(store.deleteMyFood(id), true);
  assert.equal(store.myFoods().length, 0);
  assert.equal(store.totals(date).eaten.total.kcal, 230, 'the day keeps the corrected numbers');
  assert.equal(
    store.search('granola').hits.some((x) => x.food.id === id),
    false,
  );
  store.undo();
  assert.equal(store.myFoods().length, 1);
});

test('store: an edit that drops the serving keeps it for the days that used it', () => {
  const store = makeStore();
  const { id } = store.saveMyFood(bar);
  const date = store.today();
  store.addFood({ date, slot: 'snacks', foodId: id });
  store.saveMyFood({ ...per100, name: 'Bar now per 100 g' }, { id });
  const before = store.totals(date).eaten.total.kcal;
  assert.ok(Math.abs(before - 202.5) < 1e-9, '45 g at 450 kcal per 100 g');
  assert.equal(store.portionFor(id).servingId, 'serving');
  assert.deepEqual(validateFood(store.food(id)), []);
  assert.equal(store.deleteMyFood(id), true);
  assert.ok(Math.abs(store.totals(date).eaten.total.kcal - before) < 1e-9);
});

test('store: a food used in a recipe or saved meal is not deleted', () => {
  const store = makeStore();
  const { id } = store.saveMyFood(per100);
  store.saveRecipe({
    name: 'Yogurt jar',
    ingredients: [{ foodId: id, servingId: 'g', qty: 40 }],
    boxes: 1,
  });
  assert.deepEqual(store.myFoodUses(id), ['Yogurt jar']);
  assert.equal(store.deleteMyFood(id), false);
  assert.equal(store.myFoods().length, 1);
});

test('backup: own foods travel with export and import; a broken one is left out, not fatal', () => {
  const a = makeStore();
  const { id } = a.saveMyFood(per100);
  const text = a.exportText();
  const b = makeStore();
  assert.ok(b.importText(text).ok);
  assert.equal(b.food(id).name, 'Granola');
  const doc = JSON.parse(text);
  doc.data.customFoods.push({ id: 'my-food-broken', name: 'No numbers' });
  const c = makeStore();
  assert.ok(c.importText(JSON.stringify(doc)).ok);
  assert.equal(c.myFoods().length, 1);
  assert.doesNotThrow(() => c.search('no numbers'));
});
