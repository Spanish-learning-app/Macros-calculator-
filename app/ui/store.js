// Katori app state: the persisted UserData document, derived selectors and actions.
// Owner: Lena. Contract: docs/ARCHITECTURE.md §7.3.
// No DOM access: persistence, clock, ids and timers are injected, so it runs in Node tests.
// Every action builds a new document with the pure core functions and then notifies subscribers.
import {
  todayISO,
  minutesOfDay,
  weekDates,
  localDateTime,
  addDays,
  isISODate,
} from '../core/dates.js';
import { fmtDateShort } from './components/format.js';
import {
  buildFoodIndex,
  defaultServing,
  findServing,
  validateFood,
  variantsOf,
} from '../core/foods.js';
import { MY_FOOD_PREFIX, myFoodFrom } from '../core/my-foods.js';
import { backupReminder } from '../core/backup.js';
import {
  RECIPE_PREFIX,
  foodFromRecipe,
  recipeTotals,
  worstHalal,
  storagePlan,
  boxUseBy,
  useByStatus,
  boxesLeft,
  placeBox,
  syncBatches,
  shoppingList,
  shoppingForShop,
  spareBoxes,
  MY_METHOD_MAX,
} from '../core/mealprep.js';
import {
  setWeight,
  removeWeight,
  weightEntries,
  weightTrend,
  suggestRails,
} from '../core/weight.js';
import {
  SLOT_IDS,
  ENTRY_SLOT_IDS,
  DEFAULT_SLOT_LABELS,
  emptyDay,
  createEntry,
  createQuickEntry,
  addEntry,
  updateEntry,
  removeEntry,
  switchEntryFood,
  setSlotStatus,
  copySlot,
  copyDay,
  dayTotals,
  keepEntryNumbers,
  progress,
  weekSummary,
  averageTotals,
  slotForTime,
} from '../core/days.js';
import { computeTargets, resolveTargets } from '../core/targets.js';
import {
  buildSearchIndex,
  searchClosest,
  recordUse,
  recencyBoosts,
  recentForSlot,
} from '../core/search.js';
import { defaultData, serializeExport, parseImport, mergeImport } from '../core/storage.js';
import {
  loggingDate,
  isRamadanDay,
  ramadanRange,
  ramadanTimes,
  ramadanDayStart,
  ramadanSlots,
  sehriProteinGoal,
  ramadanFlagNotes,
  ramadanEditRules,
  ramadanOffset,
  parseTime,
  defaultStartDate,
} from '../core/ramadan.js';
import { proteinTip, sehriTip, tipIdeas, tipsOn } from '../core/nudges.js';
import { excludedTopic } from './components/search-notes.js';

/** Slot presets whose names can be chosen on their own (Sprint 3, meeting 005). */
const MEAL_NAME_SETS = ['default', 'spain'];

/** Settings a document may lack (older or partial data); merged under data.settings on read. */
const SETTINGS_FALLBACK = Object.freeze({
  slotPreset: 'default',
  slotLabels: {},
  halalOnly: true,
  seafood: 'all',
  dayStartMinutes: 240, // team/DECISIONS.md: the logging day starts at 04:00
  units: { weight: 'kg', height: 'cm' },
  weekStartsOn: 1,
  theme: 'system',
  hideCalories: false,
});

/**
 * @param {object} options
 * @param {{ load(): { data: object, status: string }, save(data: object): { ok: boolean, error?: string } } | null} options.persistence
 *   from core/storage.createPersistence; null = memory only
 * @param {object} options.rules RULES from app/data/index.js
 * @param {object[]} [options.foods] FOODS from app/data/index.js
 * @param {object[]} [options.library] Lab library recipes (app/data/recipes-mealprep.js, §13.1)
 * @param {'ok'|'missing'} [options.foodsStatus]
 * @param {() => Date} [options.now]
 * @param {() => string} options.makeId unique ids for entries
 * @param {string|null} [options.timeZone] device time zone, for the default slot preset
 * @param {number} [options.debounceMs] save delay; flush() saves at once
 * @param {{ set: Function, clear: Function }} [options.timers] injectable for tests
 */
export function createStore({
  persistence,
  rules,
  foods = [],
  library = [],
  plans = null,
  foodsStatus = 'ok',
  now = () => new Date(),
  makeId,
  timeZone = null,
  debounceMs = 300,
  timers = { set: (fn, ms) => setTimeout(fn, ms), clear: (t) => clearTimeout(t) },
}) {
  if (typeof makeId !== 'function') throw new TypeError('createStore: makeId is required');

  // ------------------------------------------------------------------ state
  const loaded = loadSafely(persistence);
  const fresh = () => defaultData({ timeZone, rules });
  let state = Object.freeze({
    data: loaded.status === 'ok' ? loaded.data : fresh(),
    storageStatus: loaded.status,
    saveError: null,
    undo: null,
    foodsStatus,
  });
  let undoSnapshot = null;
  const listeners = new Set();

  function setState(patch) {
    state = Object.freeze({ ...state, ...patch });
    for (const fn of [...listeners]) {
      try {
        fn(state);
      } catch (error) {
        console.error('Katori: a store listener failed.', error);
      }
    }
  }

  /** Replace the document. Undoable actions pass a label; every other change ends the undo window. */
  function commit(nextData, undoLabel = null, { stamp = true } = {}) {
    if (stamp) nextData = stampPresets(nextData);
    // Box statuses follow the entries that point at them (§13.2 syncBatches).
    if (Array.isArray(nextData.batches) && nextData.batches.length) {
      const synced = syncBatches(nextData.batches, nextData.days ?? {});
      if (synced !== nextData.batches) nextData = { ...nextData, batches: synced };
    }
    undoSnapshot = undoLabel ? state.data : null;
    setState({ data: nextData, undo: undoLabel ? { label: undoLabel } : null });
    scheduleSave();
  }

  /**
   * Each changed day records the slot preset it was logged with (DECISIONS 2026-10-15), so past
   * days keep their own meals when Ramadan mode or the meal times change. Today and later days
   * follow the current preset; a past day keeps the one it has.
   */
  function stampPresets(nextData) {
    const before = state.data.days ?? {};
    const days = nextData.days ?? {};
    const t = today();
    let out = null;
    for (const [date, d] of Object.entries(days)) {
      if (d === before[date] || !d?.entries?.length) continue;
      const want = d.slotPreset && date < t ? d.slotPreset : presetFor(date);
      if (d.slotPreset === want) continue;
      out ??= { ...days };
      out[date] = { ...d, slotPreset: want };
    }
    return out ? { ...nextData, days: out } : nextData;
  }

  /** A settings change that is no action of the person's (a tip was shown): keeps the undo window. */
  function commitQuiet(nextData) {
    setState({ data: nextData });
    scheduleSave();
  }

  /** Goal, pace and kcal target of a document: what a target change means (§14.3 cooldown). */
  function targetKey(d) {
    const result = targetResultOf(d.profile, d.targetPrefs);
    const kcal = targetsOf(result, d.profile, d.targetOverrides)?.kcal ?? null;
    return [d.profile?.goal, d.profile?.rateKgPerWeek, kcal].join('|');
  }

  /** commit() that stamps settings.targetsChangedOn when the goal or the kcal target changed. */
  function commitTargets(nextData, undoLabel = null) {
    if (targetKey(nextData) !== targetKey(state.data)) {
      nextData = {
        ...nextData,
        settings: { ...(nextData.settings ?? {}), targetsChangedOn: today() },
      };
    }
    commit(nextData, undoLabel);
  }

  // ------------------------------------------------------------------ persistence
  let timer = null;
  let dirty = false;

  function scheduleSave() {
    dirty = true;
    if (timer !== null) timers.clear(timer);
    timer = timers.set(flush, debounceMs);
  }

  function flush() {
    if (timer !== null) {
      timers.clear(timer);
      timer = null;
    }
    if (!dirty) return;
    dirty = false;
    if (!persistence) return;
    let result;
    try {
      result = persistence.save(state.data);
    } catch (error) {
      result = { ok: false, error: String(error?.message ?? error) };
    }
    if (result.ok) {
      if (state.saveError !== null || state.storageStatus === 'empty') {
        setState({
          saveError: null,
          storageStatus: state.storageStatus === 'empty' ? 'ok' : state.storageStatus,
        });
      }
    } else {
      setState({
        saveError: result.error ?? 'unknown',
        storageStatus: result.error === 'unavailable' ? 'unavailable' : state.storageStatus,
      });
    }
  }

  /**
   * Take over what another tab saved, so this one never writes an older diary over it (Bilal,
   * Sprint 4). Called when the browser reports the other tab's save and when this tab comes back to
   * the front. A change of this tab still waiting to be saved is written first and wins.
   * @returns {boolean} true when the document was replaced
   */
  function syncFromStorage() {
    if (dirty) flush();
    if (!persistence?.changedElsewhere?.()) return false;
    const next = loadSafely(persistence);
    if (next.status === 'future') {
      setState({ storageStatus: 'future' }); // a newer Katori runs in the other tab: do not save here
      return false;
    }
    if (next.status !== 'ok') return false;
    undoSnapshot = null;
    setState({ data: next.data, storageStatus: 'ok', undo: null });
    return true;
  }

  // ------------------------------------------------------------------ memoized derivations
  // Food index = Lab foods (seafood setting applied) + user foods + foods derived from recipes.
  const seafoodFoodsOf = memoLast((seafood) => applySeafood(foods, seafood, rules));
  const baseIndexOf = memoLast((labFoods, customFoods) => buildIndexSafely(labFoods, customFoods));
  const indexOf = memoLast((base, recipes) => {
    if (!recipes.length) return base;
    const out = new Map(base);
    for (const recipe of recipes) {
      if (!recipe?.id || out.has(recipe.id)) continue;
      try {
        out.set(recipe.id, foodFromRecipe(recipe, base, rules));
      } catch (error) {
        console.warn(`Katori: recipe ${recipe.id} has no usable ingredients.`, error);
      }
    }
    return out;
  });
  // The Lab's library recipes and weekly plans can arrive after start (STATUS O16: main.js loads
  // them when Prep opens or a batch exists); setLabData swaps them in and re-renders.
  const byFoodId = (list) => new Map((Array.isArray(list) ? list : []).map((r) => [r.foodId, r]));
  let libraryById = byFoodId(library);
  const searchIndexOf = memoLast((index) => buildSearchIndex([...index.values()]));
  const slotHintsOf = memoLast((index, slot) => {
    const ids = [];
    for (const food of index.values()) if (food.slots?.includes(slot)) ids.push(food.id);
    return ids;
  });
  const targetResultOf = memoLast((profile, prefs) => {
    const personal = personalProfile(profile, rules);
    if (!personal) return null; // NUTRITION.md §2.1a: reference values, computeTargets not called
    try {
      return computeTargets(personal, rules, prefs ?? {});
    } catch (error) {
      console.error('Katori: targets could not be computed for this profile.', error);
      return null;
    }
  });
  const targetsOf = memoLast((result, profile, overrides) => {
    if (result) return result.ok ? resolveTargets(result, overrides ?? {}) : null;
    if (personalProfile(profile, rules)) return null; // computeTargets failed: show none
    const reference = rules?.skipDefaults?.targets;
    if (!reference) return null;
    const out = { ...reference };
    for (const [key, value] of Object.entries(overrides ?? {})) if (value != null) out[key] = value;
    return out;
  });

  const data = () => state.data;
  const baseIndex = () =>
    baseIndexOf(seafoodFoodsOf(settings().seafood ?? 'all'), data().customFoods ?? []);
  const index = () => indexOf(baseIndex(), data().recipes ?? []);
  const settings = () => ({ ...SETTINGS_FALLBACK, ...(data().settings ?? {}) });
  const preset = () => {
    const p = settings().slotPreset;
    return rules?.mealSlots?.[p] ? p : 'default';
  };

  // ------------------------------------------------------------------ selectors
  // The logging day: the DECISIONS 04:00 rule, or the Ramadan boundary on a Ramadan day (§12.2).
  const today = () => loggingDate(now(), settings(), rules);
  const day = (date) => data().days?.[date] ?? emptyDay(date);
  const food = (id) => index().get(id);

  // ------------------------------------------------------------------ Ramadan mode (§12)
  const ramadanMode = () => settings().ramadanMode ?? null;
  /** Every Ramadan day with its times (STATUS O12 table): [] while the mode is off. */
  function ramadanDays(mode) {
    const range = ramadanRange(mode);
    if (!range) return [];
    const out = [];
    for (let date = range.start, n = 1; date <= range.end; date = addDays(date, 1), n += 1) {
      out.push({ date, n, ...ramadanTimes(date, mode, rules) });
    }
    return out;
  }
  /** The preset a date uses now: 'ramadan' on a Ramadan day, else the person's meal times. */
  const presetFor = (date) =>
    rules?.mealSlots?.ramadan && isRamadanDay(date, ramadanMode()) ? 'ramadan' : preset();
  /** A past day keeps the preset it was logged with; today and later follow the current one. */
  function dayPreset(date) {
    const recorded = data().days?.[date]?.slotPreset;
    if (recorded && rules?.mealSlots?.[recorded] && date < today()) return recorded;
    return presetFor(date);
  }
  function timesFor(date) {
    return ramadanTimes(date, ramadanMode(), rules);
  }
  /** Minute the logging day `date` began at (the Ramadan boundary on a Ramadan day). */
  function dayStartOf(date) {
    const plain = settings().dayStartMinutes;
    return isRamadanDay(date, ramadanMode())
      ? ramadanDayStart(timesFor(date).fajr, plain, rules)
      : plain;
  }
  /** The day's slot windows, RULES.mealSlots shape (Ramadan: from that day's maghrib, §12.1). */
  function slotDefs(date) {
    const p = dayPreset(date);
    if (p !== 'ramadan') return rules?.mealSlots?.[p] ?? [];
    return ramadanSlots(rules, { maghrib: timesFor(date).maghrib, dayStart: dayStartOf(date) });
  }
  function slotAt(minutes, date) {
    return slotForTime(minutes, { mealSlots: { day: slotDefs(date) } }, 'day');
  }
  function activeFlags() {
    return [...(data().profile?.healthFlags ?? []), ...(targetResult()?.warnings ?? [])];
  }

  function slotLabel(slot) {
    const own = settings().slotLabels?.[slot];
    if (own) return own;
    const fromRules =
      rules?.mealSlots?.[preset()]?.find((s) => s.id === slot)?.label ??
      rules?.mealSlots?.ramadan?.find((s) => s.id === slot)?.label;
    return fromRules ?? DEFAULT_SLOT_LABELS[slot] ?? slot;
  }

  /**
   * The slots shown for a date: its preset's, then any other slot that holds food (a day never
   * hides an entry). Without a date: the everyday meal times (Profile names, meal prep).
   */
  function slotsFor(date) {
    if (!date) return SLOT_IDS.map((id) => ({ id, label: slotLabel(id) }));
    const ids = slotDefs(date).map((s) => s.id);
    const used = new Set(day(date).entries.map((e) => e.slot));
    const extra = ENTRY_SLOT_IDS.filter((id) => used.has(id) && !ids.includes(id));
    return [...ids, ...extra].map((id) => ({ id, label: slotLabel(id) }));
  }

  // ------------------------------------------------------------------ protein tips (§13, §12.4)
  function recentFoodIds(t) {
    const days = rules?.proteinNudges?.recentDays ?? 14;
    const from = addDays(t, -days);
    return new Set(
      Object.entries(data().recents ?? {})
        .filter(([, r]) => (r?.lastUsed ?? '') >= from)
        .map(([id]) => id),
    );
  }

  /** Today's tip (or the sehri line), with its ideas; null on any other date or when on track. */
  function tipFor(date) {
    const t = today();
    if (date !== t || !rules?.proteinNudges) return null;
    const s = settings();
    const target = targets()?.protein ?? null;
    const p = dayPreset(t);
    const slots = slotDefs(t);
    const minutes = minutesOfDay(now());
    const d = day(t);
    // Only what was eaten counts (R3-A, Mariam #6): a weekly plan's planned rows are not food yet.
    const all = dayTotals(d, index(), { include: 'eaten' });
    const common = {
      rules,
      target,
      flags: activeFlags(),
      nudges: s.nudges,
      isToday: true,
      today: t,
    };
    let tip = null;
    if (p === 'ramadan') {
      const goal = sehriProteinGoal(targetResult()?.prw ?? null, target, rules);
      const sehri = sehriTip({
        ...common,
        currentSlot: slotAt(minutes, t),
        minutes,
        fajr: timesFor(t).fajr,
        sehriEaten: all.bySlot.sehri?.protein ?? 0,
        goal,
      });
      if (sehri) tip = { kind: 'sehri', ...sehri };
    }
    if (!tip) {
      const found = proteinTip({
        ...common,
        preset: p,
        slots,
        minutes,
        dayStart: dayStartOf(t),
        eaten: all.total.protein,
        entries: d.entries.filter((e) => e.status === 'eaten').length,
      });
      if (found) tip = { kind: 'checkpoint', ...found };
    }
    if (!tip) return null;
    const ideas = tipIdeas(tip.suggestFor, rules, {
      foodIndex: index(),
      recentIds: recentFoodIds(t),
      showCheck: !s.halalOnly,
      // Bilal R3: an idea already in that meal today (eaten, or planned there) is not offered.
      skipIds: new Set(
        d.entries.filter((e) => e.slot === tip.suggestFor && e.foodId).map((e) => e.foodId),
      ),
    });
    return {
      ...tip,
      slotLabel: slotLabel(tip.suggestFor),
      afterLabel: tip.afterSlot ? slotLabel(tip.afterSlot) : null,
      ideas,
    };
  }

  function nudgesPatch(patch) {
    return {
      ...data(),
      settings: { ...(data().settings ?? {}), nudges: { ...(settings().nudges ?? {}), ...patch } },
    };
  }

  function targetResult() {
    return targetResultOf(data().profile, data().targetPrefs);
  }

  function targets() {
    return targetsOf(targetResult(), data().profile, data().targetOverrides);
  }

  /** 'personal' (computed), 'reference' (RULES.skipDefaults; NUTRITION.md §2.1a) or 'none'. */
  function targetKind() {
    const result = targetResult();
    if (result) return result.ok ? 'personal' : 'none';
    return targets() ? 'reference' : 'none';
  }

  function totals(date) {
    const d = day(date);
    const idx = index();
    return {
      eaten: dayTotals(d, idx, { include: 'eaten' }),
      planned: dayTotals(d, idx, { include: 'planned' }),
      all: dayTotals(d, idx, { include: 'all' }),
    };
  }

  /** The "+" portion: the last-used serving and quantity, or the default serving × 1. */
  function portionFor(foodId) {
    const f = requireFood(foodId);
    const recent = data().recents?.[foodId];
    if (recent && findServing(f, recent.servingId)) {
      return { servingId: recent.servingId, qty: recent.qty };
    }
    return { servingId: defaultServing(f).id, qty: 1 };
  }

  function onboardingState() {
    return settings().onboarding ?? (data().profile ? 'done' : 'pending');
  }

  function hideCaloriesOffered() {
    const flagIds = [...(rules?.healthFlags ?? []), ...(rules?.derivedFlags ?? [])]
      .filter((f) => f.effect?.offerHideCalories)
      .map((f) => f.id);
    const active = new Set([
      ...(data().profile?.healthFlags ?? []),
      ...(targetResult()?.warnings ?? []),
    ]);
    return flagIds.some((id) => active.has(id));
  }

  // ------------------------------------------------------------------ helpers for actions
  function requireFood(foodId) {
    const f = index().get(foodId);
    if (!f) throw new Error(`Unknown food: ${foodId}`);
    return f;
  }

  function requireEntry(date, entryId) {
    const entry = day(date).entries.find((e) => e.id === entryId);
    if (!entry) throw new Error(`No entry ${entryId} on ${date}`);
    return entry;
  }

  /** Planned for a future date, eaten otherwise (A12). */
  /** Portions of a recipe that are cooked: eaten ones, and boxes of a batch. */
  const isPast = (recipeId) => (e) =>
    e.foodId === recipeId && (e.status === 'eaten' || Boolean(e.boxRef));
  const kcalOf = (f, serving) => (f.per100g.kcal * serving.grams) / 100;

  const statusForAdd = (date) => (date > today() ? 'planned' : 'eaten');
  /** Copies: eaten into the past, planned into today or the future (the user ticks as they eat). */
  const statusForCopy = (date) => (date < today() ? 'eaten' : 'planned');

  function withDays(changes) {
    const days = { ...(data().days ?? {}) };
    for (const [date, d] of Object.entries(changes)) {
      if (d.entries.length === 0) delete days[date];
      else days[date] = d;
    }
    return { ...data(), days };
  }

  // ------------------------------------------------------------------ meal prep (§13)
  const recipesList = () => data().recipes ?? [];
  const batchesList = () => data().batches ?? [];
  const findRecipe = (id) => recipesList().find((r) => r.id === id) ?? null;
  const findBatch = (id) => batchesList().find((b) => b.id === id) ?? null;

  /** The recipe behind a batch: the user's, else the Lab's library recipe, else a bare stub. */
  function recipeFor(recipeId) {
    return (
      findRecipe(recipeId) ??
      libraryById.get(recipeId) ?? { foodId: recipeId, boxes: 4, storage: null, ingredients: [] }
    );
  }

  function requireBatch(batchId) {
    const b = findBatch(batchId);
    if (!b) throw new Error(`No batch ${batchId}`);
    return b;
  }

  function withBatch(next) {
    return batchesList().map((b) => (b.id === next.id ? next : b));
  }

  function useByOf(batch, box) {
    try {
      return boxUseBy(batch, box, recipeFor(batch.recipeId), index(), rules);
    } catch {
      return null;
    }
  }

  /** The box to use on `date`: a fridge box still good that day, else a frozen one, else any. */
  function pickBox(batch, date) {
    const free = batch.boxes.filter((b) => b.status === 'available');
    const rank = (box) => {
      if (box.storage === 'freezer') return [1, ''];
      const useBy = useByOf(batch, box);
      return useBy && useBy >= date ? [0, useBy] : [2, useBy ?? ''];
    };
    return (
      free
        .map((box, i) => ({ box, i, r: rank(box) }))
        .sort((a, b) => a.r[0] - b.r[0] || a.r[1].localeCompare(b.r[1]) || a.i - b.i)[0]?.box ??
      null
    );
  }

  /**
   * Adds one box entry to `next` (a working copy of the document). `status` defaults to the usual
   * add rule (eaten today, planned later); "Plan it" passes 'planned' so a box planned for today
   * waits for its tick, like a copied or Fill-ed meal on a later day.
   */
  function placeInto(next, batchId, date, slot, status = statusForAdd(date)) {
    let batch = next.batches.find((b) => b.id === batchId);
    const f = requireFood(batch.recipeId);
    const box = pickBox(batch, date);
    const current = next.days?.[date] ?? emptyDay(date);
    // R3-A (Mariam #1): the same dish already planned in that meal with no box behind it (a weekly
    // plan's row) takes the box; the meal is never doubled.
    const waiting = current.entries.find(
      (e) => e.slot === slot && e.foodId === f.id && !e.boxRef && e.status === 'planned',
    );
    if (box && waiting) {
      const linked = { ...waiting, boxRef: { batchId, boxId: box.id }, status };
      batch = placeBox(batch, box.id, { date, entryId: waiting.id });
      next.batches = next.batches.map((b) => (b.id === batchId ? batch : b));
      next.days = {
        ...next.days,
        [date]: {
          ...current,
          entries: current.entries.map((e) => (e.id === waiting.id ? linked : e)),
        },
      };
      const useBy = useByOf(batch, box);
      const warning = box.storage === 'fridge' && useBy && useBy < date ? 'past-use-by' : null;
      return { entryId: waiting.id, boxId: box.id, noneLeft: false, warning, linked: true };
    }
    const serving = boxServingOf(f, batch.recipeId);
    const entry = createEntry({
      id: makeId(),
      slot,
      food: f,
      servingId: serving,
      qty: 1,
      status,
    });
    let warning = null;
    if (box) {
      entry.boxRef = { batchId, boxId: box.id };
      batch = placeBox(batch, box.id, { date, entryId: entry.id });
      next.batches = next.batches.map((b) => (b.id === batchId ? batch : b));
      const useBy = useByOf(batch, box);
      if (box.storage === 'fridge' && useBy && useBy < date) warning = 'past-use-by';
    }
    next.days = { ...next.days, [date]: addEntry(current, entry) };
    next.recents = recordUse(next.recents ?? {}, {
      foodId: f.id,
      servingId: serving,
      qty: 1,
      slot,
      date,
    });
    return { entryId: entry.id, boxId: box?.id ?? null, noneLeft: !box, warning };
  }

  /**
   * What a weekly plan needs bought: its batches merged by food (boxes added up; a batch that comes
   * from the freezer is not bought) and every day item that no batch makes (ready food).
   */
  function planNeeds(plan) {
    const batches = [];
    const made = new Set();
    for (const b of plan.batches ?? []) {
      made.add(b.foodId);
      if (b.from || !food(b.foodId)) continue;
      const n = Math.max(1, Math.round(Number(b.boxes) || 1));
      const prev = batches.find((x) => x.foodId === b.foodId);
      if (prev) prev.boxes += n;
      else
        batches.push({
          foodId: b.foodId,
          name: food(b.foodId).name,
          boxes: n,
          when: b.when ?? null,
          sunday: b.when === 'Sunday',
        });
    }
    const ready = [];
    for (const d of plan.days ?? []) {
      for (const item of d.items ?? []) {
        if (made.has(item.foodId) || libraryById.has(item.foodId)) continue;
        const f = food(item.foodId);
        if (!f) continue;
        const servingId = findServing(f, item.servingId) ? item.servingId : defaultServing(f).id;
        ready.push({ foodId: f.id, servingId, qty: item.qty ?? 1 });
      }
    }
    return { batches, ready };
  }

  /** Ready food as one pseudo-recipe for shoppingList (one "box" = everything listed). */
  function readyRecipe(items) {
    return {
      recipe: {
        boxes: 1,
        ingredients: items.map((i) => ({ foodId: i.foodId, servingId: i.servingId, qty: i.qty })),
      },
      boxes: 1,
    };
  }

  /** The ready foods' names, once each, for the list's lead line. */
  function readyNames(items) {
    return [...new Set(items.map((i) => food(i.foodId)?.shortName ?? food(i.foodId)?.name))].filter(
      Boolean,
    );
  }

  /**
   * Storage entries of a part cooked the night before (`{ id, later: true, job? }`, ARCHITECTURE
   * §13.1); core mealprep leaves them out of the fridge life the same way.
   */
  function laterParts(recipe) {
    return (Array.isArray(recipe?.storage) ? recipe.storage : [])
      .filter((s) => s && typeof s === 'object' && s.later === true)
      .map((s) => ({ job: typeof s.job === 'string' && s.job.trim() ? s.job.trim() : null }));
  }

  /** The Lab's `keep.later[].job` (or `.text`; R3-B shape): what to cook the night before, or null. */
  function keepLaterText(recipe) {
    const list = Array.isArray(recipe?.keep?.later) ? recipe.keep.later : [];
    const pick = (x) => [x?.job, x?.text].find((v) => typeof v === 'string' && v.trim());
    const t = list.map(pick).find(Boolean);
    return t ? t.trim() : null;
  }

  /**
   * Evening jobs of the weekly plans in use on `date` (a batch stamped `plan: { id, monday }` from
   * the last week): PLANS[].evenings = [{ weekday, time?, text, recipeId? }], today's weekday.
   * @returns {{ text: string, recipeId: string|null, time: string|null }[]}
   */
  /**
   * How many boxes the plan's batch for an evening job makes (PLANS[].batches[].boxes: the batch
   * whose `when` is "<Day> <time>", or "<Day>" for an evening job), else null.
   */
  function planBoxesFor(plan, e) {
    if (!e.recipeId || !e.day) return null;
    const when = e.time && e.time !== 'evening' ? `${e.day} ${e.time}` : e.day;
    const b = (plan.batches ?? []).find(
      (x) => x.foodId === e.recipeId && !x.from && x.when === when,
    );
    return Number.isInteger(b?.boxes) && b.boxes > 0 ? b.boxes : null;
  }

  /** The evening jobs of a plan in use around `date` (that evening's; with `wholeWeek`, all). */
  function planEvenings(date, wholeWeek = false) {
    const out = [];
    const seen = new Set();
    for (const b of batchesList()) {
      const use = b.plan;
      if (!use?.id || !isISODate(use.monday) || seen.has(`${use.id}|${use.monday}`)) continue;
      seen.add(`${use.id}|${use.monday}`);
      const offset = Math.round((Date.parse(date) - Date.parse(use.monday)) / 86400000);
      if (offset < -1 || offset > 6) continue;
      const weekday = ((offset + 7) % 7) + 1; // the Sunday before is weekday 7
      const plan = api.weeklyPlans().find((p) => p.id === use.id);
      for (const e of Array.isArray(plan?.evenings) ? plan.evenings : []) {
        if (typeof e?.text !== 'string' || !e.text.trim()) continue;
        if (!wholeWeek && e.weekday !== weekday) continue;
        if (e.time === 'morning') continue; // "Tonight" is the evening's list
        out.push({
          text: e.text.trim(),
          recipeId: typeof e.recipeId === 'string' && food(e.recipeId) ? e.recipeId : null,
          time: e.time ?? null,
          kind: typeof e.kind === 'string' ? e.kind : null,
          minutes: Number.isFinite(e.minutes) && e.minutes > 0 ? e.minutes : null,
          boxes: planBoxesFor(plan, e),
        });
      }
    }
    return out;
  }

  /** The method step that starts "The night before…" (what to do then), or null. */
  function nightBeforeStep(recipe) {
    const steps = Array.isArray(recipe?.method?.steps) ? recipe.method.steps : [];
    for (const raw of steps) {
      const t = typeof raw === 'string' ? raw : raw?.text;
      const m = typeof t === 'string' ? /^\s*the night before[^:]*:\s*(.+)$/i.exec(t) : null;
      if (m) return m[1].charAt(0).toUpperCase() + m[1].slice(1);
    }
    return null;
  }

  /** The serving one box logs: a family pot's box is one katori (Nasreen R3 #7), else 'box'. */
  function boxServingOf(f, recipeId) {
    const pot = findRecipe(recipeId)?.potKatori;
    if (Number.isFinite(pot) && pot > 0 && findServing(f, 'katori')) return 'katori';
    return findServing(f, 'box') ? 'box' : defaultServing(f).id;
  }

  /**
   * R3-A (Mariam #1): a batch cooked now takes over the planned rows of the same dish with no box
   * behind them (a weekly plan's weekday jobs), from its cooking day for a week, earliest first,
   * while a box keeps (fridge box still good that day, or a frozen one). Mutates `next`.
   * @returns {number} rows linked
   */
  function linkPlanned(next, batchId) {
    const batch = next.batches.find((b) => b.id === batchId);
    const from = batch.cookedOn > today() ? batch.cookedOn : today();
    let linked = 0;
    for (let i = 0; i < 8; i += 1) {
      const date = addDays(from, i);
      const rows = (next.days?.[date]?.entries ?? [])
        .filter((e) => e.foodId === batch.recipeId && !e.boxRef && e.status === 'planned')
        .sort((a, b) => ENTRY_SLOT_IDS.indexOf(a.slot) - ENTRY_SLOT_IDS.indexOf(b.slot));
      for (const row of rows) {
        const b = next.batches.find((x) => x.id === batchId);
        const box = pickBox(b, date);
        if (!box) return linked;
        const useBy = box.storage === 'fridge' ? useByOf(b, box) : null;
        if (box.storage === 'fridge' && useBy && useBy < date) continue;
        placeInto(next, batchId, date, row.slot, 'planned');
        linked += 1;
      }
    }
    return linked;
  }

  /**
   * Fridge or freezer for a plan's batch (R3-A, Mariam #2): a box eaten within the recipe's fridge
   * life stays in the fridge; a later or unplaced box goes in the freezer (if the food freezes).
   * The recipe record's storage is the one truth; a part cooked later (penne) does not count.
   */
  function planStorage(batch, cap = null) {
    const pl = storagePlan(recipeFor(batch.recipeId), batch.boxes.length, index(), rules);
    const last = addDays(batch.cookedOn, pl.fridgeDays);
    // The plan may say how many stay in the fridge (Lab R3-B: batches[].fridge); the earliest
    // eaten get the fridge, and never a box eaten after its fridge life.
    const order = batch.boxes
      .map((box, i) => ({ i, date: box.placed?.date ?? '9999' }))
      .sort((a, b) => a.date.localeCompare(b.date) || a.i - b.i)
      .map((x) => x.i);
    const limit = Number.isInteger(cap) && cap >= 0 ? cap : Infinity;
    return {
      ...batch,
      boxes: batch.boxes.map((box, i) => {
        const date = box.placed?.date ?? null;
        const inLife = date !== null && date <= last;
        const fridge = !pl.freezable || (inLife && order.indexOf(i) < limit);
        return { ...box, storage: fridge ? 'fridge' : 'freezer' };
      }),
    };
  }

  /** Plan and ready-pick rows in 'snacks' are the merienda (Mariam #5): 'evening' when the day has it. */
  function planSlot(slot, date) {
    if (slot !== 'snacks') return slot;
    return slotDefs(date).some((s) => s.id === 'evening') ? 'evening' : slot;
  }

  function boxNumber(batch, boxId) {
    return batch.boxes.findIndex((b) => b.id === boxId) + 1;
  }

  const CHAI_FOODS = { sugar: 'intl-sugar' };

  // ------------------------------------------------------------------ public API
  const api = {
    // state
    getState: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    flush,
    syncFromStorage,

    // selectors
    today,
    /** The meal the clock is in, on `date`'s slots (Ramadan windows on a Ramadan day). */
    defaultSlot: (date = null) => slotAt(minutesOfDay(now()), date ?? today()),
    clockDate: () => todayISO(now(), 0), // the wall-clock date; differs from today() after midnight
    settings,
    slots: (date = null) => slotsFor(date),
    dayPreset,
    slotLabel,
    onboardingState,
    needsOnboarding: () => onboardingState() === 'pending',
    targetResult,
    targets,
    targetKind,
    /** Texts for the targets badge: 'Estimate' (personal) or RULES.skipDefaults chip/label/prompt. */
    targetInfo() {
      const kind = targetKind();
      const skip = rules?.skipDefaults ?? {};
      if (kind === 'reference') {
        return { kind, chip: skip.chip, label: skip.label, prompt: skip.prompt };
      }
      return { kind, chip: kind === 'personal' ? 'Estimate' : null, label: null, prompt: null };
    },
    hideCaloriesOffered,
    day,
    loggedDates: () => Object.keys(data().days ?? {}).sort(),
    totals,
    left: (date) => progress(totals(date).eaten.total, targets() ?? {}),
    week(date) {
      const dates = weekDates(date, settings().weekStartsOn);
      // `planned`: entries still to eat that day (Bilal R3: a plan's week is not "logged").
      const rows = weekSummary(data().days ?? {}, dates, index(), targets()).map((r) => ({
        ...r,
        planned: day(r.date).entries.filter((e) => e.status === 'planned').length,
      }));
      // The average is of food eaten (Mariam, Sprint 4): a planned box for Friday is not in it. A week
      // with nothing eaten yet shows what its plan would average.
      const eatenRows = dates
        .map((iso) => {
          const d = day(iso);
          return {
            entries: d.entries.filter((e) => e.status === 'eaten').length,
            total: dayTotals(d, index(), { include: 'eaten' }).total,
          };
        })
        .filter((r) => r.entries > 0);
      const eatenDays = eatenRows.length;
      return { dates, rows, average: averageTotals(eatenDays ? eatenRows : rows), eatenDays };
    },
    food,
    variants: (foodId) => variantsOf(requireFood(foodId), index()),
    portionFor,
    search(query, { slot = null, limit = 20 } = {}) {
      const idx = index();
      // Recency is the user's own signal and lifts a food within its tier. The slot's meal hints
      // only break ties, after style, so a hint never puts dhaba chai above home chai (Review 1).
      const found = searchClosest(searchIndexOf(idx), query, {
        limit,
        boosts: recencyBoosts(data().recents ?? {}, today()),
        hints: slot ? slotHintsOf(idx, slot) : [],
        halalOnly: settings().halalOnly,
        // "cerveza" is not a typo of "cereza": a pork or alcohol word never lists a look-alike.
        fuzzy: !['pork', 'alcohol'].includes(excludedTopic(query)?.topic),
      });
      // "Set my chai once": the person's own chai leads its tier (Sprint 2).
      const chaiId = recipesList().find((r) => r.kind === 'chai')?.id;
      const at = chaiId ? found.hits.findIndex((h) => h.food.id === chaiId) : -1;
      if (at > 0 && found.hits[at].tier === found.hits[0].tier) {
        const hits = [...found.hits];
        hits.unshift(...hits.splice(at, 1));
        return { ...found, hits };
      }
      return found;
    },
    recents(slot, { limit = 12 } = {}) {
      const out = [];
      for (const id of recentForSlot(data().recents ?? {}, slot, { limit: limit * 2 })) {
        const f = food(id);
        if (!f || f.halal?.status === 'not-halal') continue; // never suggested (meeting 002)
        out.push({ food: f, ...portionFor(id) });
        if (out.length === limit) break;
      }
      // "Set my chai once": the person's chai comes first wherever chai belongs.
      const chaiId = recipesList().find((r) => r.kind === 'chai')?.id;
      const chai = chaiId ? food(chaiId) : null;
      if (chai) {
        const isChai = (f) => f.group === 'drink-tea-coffee' && f.aliases?.includes('chai');
        const rest = out.filter((r) => r.food.id !== chaiId);
        if (
          rest.length < out.length ||
          chai.slots?.includes(slot) ||
          rest.some((r) => isChai(r.food))
        ) {
          return [{ food: chai, ...portionFor(chaiId) }, ...rest].slice(0, limit);
        }
      }
      return out;
    },
    // meal prep: selectors (§13)
    recipes: () => recipesList().filter((r) => r.kind !== 'chai'),
    recipe: findRecipe,
    recipeTotals(recipe) {
      return recipeTotals(recipe, baseIndex());
    },
    /** Live preview of an unsaved recipe: { food|null, totals, halal } (A16 builder). */
    previewRecipe(recipe) {
      const base = baseIndex();
      const totals = recipeTotals(recipe, base);
      let f = null;
      try {
        f = foodFromRecipe({ ...recipe, id: recipe.id ?? `${RECIPE_PREFIX}preview` }, base, rules);
      } catch {
        f = null;
      }
      const halal = worstHalal(
        totals.lines.map((l) => base.get(l.foodId)),
        rules,
      );
      return { food: f, totals, halal };
    },
    /** Lab library boxes: [{ food, recipe|null, slot }] by first slot hint. */
    library() {
      const out = [];
      for (const f of baseIndex().values()) {
        if (f.group !== 'lunchbox' || f.userRecipe) continue;
        out.push({ food: f, recipe: libraryById.get(f.id) ?? null, slot: f.slots?.[0] ?? 'lunch' });
      }
      return out;
    },
    batches: () => batchesList(),
    batch: findBatch,
    batchName: (batch) => food(batch.recipeId)?.name ?? batch.name ?? 'Batch',
    planFor(recipeId, boxes) {
      return storagePlan(recipeFor(recipeId), boxes, index(), rules);
    },
    boxesLeft: (batchId) => boxesLeft(requireBatch(batchId)),
    /** Per box: { box, number, useBy, status } with status on `date` (default today). */
    boxRows(batchId, date = null) {
      const batch = requireBatch(batchId);
      const on = date ?? today();
      return batch.boxes.map((box, i) => {
        const useBy = useByOf(batch, box);
        const when = box.placed?.date ?? on;
        return {
          box,
          number: i + 1,
          useBy,
          status: useByStatus(useBy, box.status === 'available' ? on : when < on ? on : when),
          today: useByStatus(useBy, on),
        };
      });
    },
    /** For an entry placed from a batch: { batch, box, number, useBy, status } on that date. */
    boxInfo(entry, date) {
      if (!entry?.boxRef) return null;
      const batch = findBatch(entry.boxRef.batchId);
      const box = batch?.boxes.find((b) => b.id === entry.boxRef.boxId);
      if (!box) return null;
      const useBy = useByOf(batch, box);
      return {
        batch,
        box,
        number: boxNumber(batch, box.id),
        useBy,
        status: useByStatus(useBy, date),
      };
    },
    /** Day view notes: frozen boxes placed for the next day ("move to the fridge tonight"). */
    prepNotices(date) {
      const tomorrow = addDays(date, 1);
      const moveTonight = [];
      for (const batch of batchesList()) {
        batch.boxes.forEach((box, i) => {
          if (box.storage !== 'freezer' || box.status !== 'placed') return;
          if (box.placed?.date !== tomorrow) return;
          const entry = day(tomorrow).entries.find((e) => e.id === box.placed.entryId);
          moveTonight.push({
            batchId: batch.id,
            boxId: box.id,
            number: i + 1,
            name: food(batch.recipeId)?.name ?? batch.name ?? 'Box',
            slot: entry?.slot ?? null,
          });
        });
      }
      // R3-A (Mariam #3): tonight's jobs. A box placed tomorrow whose recipe has a part cooked the
      // night before (the bolognese penne), and planned prep rows with no box behind them yet
      // (a plan's weekday jobs: tomorrow's, and today's meals still to come).
      const later = [];
      for (const batch of batchesList()) {
        const recipe = recipeFor(batch.recipeId);
        const parts = laterParts(recipe);
        const step = nightBeforeStep(recipe);
        if (!parts.length && !step && !keepLaterText(recipe)) continue;
        batch.boxes.forEach((box, i) => {
          if (box.status !== 'placed' || box.placed?.date !== tomorrow) return;
          const entry = day(tomorrow).entries.find((e) => e.id === box.placed.entryId);
          later.push({
            batchId: batch.id,
            boxId: box.id,
            number: i + 1,
            name: food(batch.recipeId)?.name ?? batch.name ?? 'Box',
            slot: entry?.slot ?? null,
            job: parts.find((p) => p.job)?.job ?? keepLaterText(recipe) ?? step,
          });
        });
      }
      const make = [];
      const order = slotDefs(date).map((s) => s.id);
      const nowAt = order.indexOf(slotAt(minutesOfDay(now()), date));
      for (const d of [date, tomorrow]) {
        for (const e of day(d).entries) {
          if (e.boxRef || e.status !== 'planned' || !e.foodId) continue;
          if (!libraryById.has(e.foodId) && !findRecipe(e.foodId)) continue;
          if (d === date && nowAt >= 0 && order.indexOf(e.slot) < nowAt) continue;
          if (make.some((m) => m.date === d && m.slot === e.slot && m.foodId === e.foodId))
            continue;
          make.push({
            date: d,
            when: d === date ? 'today' : 'tomorrow',
            slot: e.slot,
            foodId: e.foodId,
            name: food(e.foodId)?.name ?? e.snapshot?.name ?? 'Prep',
          });
        }
      }
      // The plan's own evening jobs (Lab: PLANS[].evenings), for the week a plan is in use. They
      // replace the rows worked out above for the same recipe.
      // A plan's 'move' job (take a frozen box down) is dropped when the app has that batch: the
      // app's own moveTonight row says it, with its button, and goes quiet once the box is moved.
      const tracked = new Set(batchesList().map((b) => b.recipeId));
      const jobs = planEvenings(date).filter(
        (j) => !(j.kind === 'move' && tracked.has(j.recipeId)),
      );
      // A recipe the plan schedules on some evening of the week is the plan's to announce (not a
      // derived row a day early); a 'make' job whose box is already made is done and drops out.
      const covered = new Set(
        planEvenings(date, true)
          .map((j) => j.recipeId)
          .filter(Boolean),
      );
      return {
        moveTonight,
        later: later.filter((l) => !covered.has(findBatch(l.batchId)?.recipeId)),
        make: make.filter((m) => !covered.has(m.foodId)),
        jobs: jobs
          .map((j) => ({
            ...j,
            make: Boolean(j.recipeId && make.some((m) => m.foodId === j.recipeId)),
          }))
          .filter((j) => !(j.kind === 'make' && j.recipeId && !j.make)),
      };
    },
    /**
     * Shopping list for `boxes` of a batch's (or recipe's) recipe, as you buy it (shoppingForShop:
     * packs or counts, a "Check you have" section); null without ingredients.
     */
    shopping(recipeId, boxes) {
      const recipe = recipeFor(recipeId);
      if (!recipe.ingredients?.length) return null;
      return shoppingForShop(shoppingList([{ recipe, boxes }], index(), rules), index(), rules);
    },
    /**
     * One list for this week's batches (Review 2): every batch cooked in the last 7 days or
     * planned later, with all its boxes, merged by food. `batches` names what is in it; `list` is
     * null when none of them has ingredients.
     * @returns {{ batches: { id, name, boxes, listed: boolean }[], list: object|null }}
     */
    weekShopping() {
      const from = addDays(today(), -6);
      const batches = batchesList()
        .filter((b) => b.cookedOn >= from)
        .sort((a, b) => a.cookedOn.localeCompare(b.cookedOn));
      const plans = [];
      const named = batches.map((b) => {
        const recipe = recipeFor(b.recipeId);
        const listed = Boolean(recipe.ingredients?.length) && b.boxes.length > 0;
        if (listed) plans.push({ recipe, boxes: b.boxes.length });
        return {
          id: b.id,
          name: food(b.recipeId)?.name ?? b.name ?? 'Batch',
          boxes: b.boxes.length,
          listed,
        };
      });
      // R3-A (Mariam #4): a weekly plan in use brings the rest of its week: the weekday batches
      // not cooked yet and the ready food (merienda, fruit, nuts) its days plan.
      const used = new Map();
      for (const b of batches) {
        if (b.plan?.id && !used.has(`${b.plan.id}|${b.plan.monday}`)) {
          used.set(`${b.plan.id}|${b.plan.monday}`, b.plan);
        }
      }
      const weekdayJobs = [];
      const ready = [];
      for (const use of used.values()) {
        const plan = api.weeklyPlans().find((p) => p.id === use.id);
        if (!plan) continue;
        const needs = planNeeds(plan);
        const sunday = addDays(use.monday, -1);
        for (const job of needs.batches.filter((x) => !x.sunday)) {
          // A weekday batch already cooked (and not by the plan) is in the list above.
          const done = batches
            .filter((b) => !b.plan && b.recipeId === job.foodId && b.cookedOn >= sunday)
            .reduce((n, b) => n + b.boxes.length, 0);
          const boxes = job.boxes - done;
          if (boxes <= 0) continue;
          const recipe = recipeFor(job.foodId);
          const listed = Boolean(recipe.ingredients?.length);
          if (listed) plans.push({ recipe, boxes });
          weekdayJobs.push({ foodId: job.foodId, name: job.name, boxes, listed });
        }
        ready.push(...needs.ready);
      }
      if (ready.length) plans.push(readyRecipe(ready));
      const list = plans.length
        ? shoppingForShop(shoppingList(plans, index(), rules), index(), rules)
        : null;
      return { batches: named, weekdayJobs, ready: readyNames(ready), list };
    },
    /**
     * The whole shopping list for a weekly plan (R3-A, Mariam #4): every batch it makes (Sunday and
     * weekday nights; not what comes from the freezer) and its ready food, merged by food.
     * @returns {{ batches: { foodId, name, boxes, when, listed }[], ready: string[], list: object|null }|null}
     */
    planShopping(planId) {
      const plan = api.weeklyPlans().find((p) => p.id === planId);
      if (!plan) return null;
      const needs = planNeeds(plan);
      const plans = [];
      const batches = needs.batches.map((b) => {
        const recipe = recipeFor(b.foodId);
        const listed = Boolean(recipe.ingredients?.length);
        if (listed) plans.push({ recipe, boxes: b.boxes });
        return { ...b, listed };
      });
      if (needs.ready.length) plans.push(readyRecipe(needs.ready));
      const list = plans.length
        ? shoppingForShop(shoppingList(plans, index(), rules), index(), rules)
        : null;
      return { batches, ready: readyNames(needs.ready), list };
    },
    /** Boxes of a batch by state (Review 2: "3 to eat · 1 eaten"). */
    boxCounts(batchId) {
      const batch = requireBatch(batchId);
      const n = (s) => batch.boxes.filter((b) => b.status === s).length;
      const available = n('available');
      const placed = n('placed');
      return {
        available,
        placed,
        toEat: available + placed,
        eaten: n('eaten'),
        discarded: n('discarded'),
      };
    },
    /**
     * Spare or old boxes for the Day view line (Sprint 3): core spareBoxes plus the dish name and
     * the batch's box word. Most urgent first.
     */
    spareBoxes(date = null) {
      const on = date ?? today();
      return spareBoxes(batchesList(), on, useByOf).map((item) => {
        const batch = findBatch(item.batchId);
        return {
          ...item,
          recipeId: batch.recipeId,
          name: food(batch.recipeId)?.name ?? batch.name ?? 'Box',
        };
      });
    },
    chai: () => recipesList().find((r) => r.kind === 'chai') ?? null,
    savedMeals: () => data().savedMeals ?? [],
    /** The person's own foods, typed in from labels (§16). */
    myFoods: () => (data().customFoods ?? []).filter((f) => index().get(f?.id) === f),
    /** Where an own food is an ingredient or part of a saved meal: names, for the delete dialog. */
    myFoodUses(id) {
      return [
        ...recipesList().filter((r) => r.ingredients?.some((i) => i.foodId === id)),
        ...(data().savedMeals ?? []).filter((m) => m.items?.some((i) => i.foodId === id)),
      ].map((x) => x.name);
    },
    /**
     * Swap in the Lab's library recipes and weekly plans once they have loaded (STATUS O16), and
     * tell the views. @param {{ library?: object[], plans?: object|null }} lab
     */
    setLabData({ library: nextLibrary = [], plans: nextPlans = null } = {}) {
      libraryById = byFoodId(nextLibrary);
      plans = nextPlans;
      setState({ labData: 'ok' });
    },
    /** Lab weekly plans (STATUS O7, §13.1 "Weekly plans"); [] when the file is missing. */
    weeklyPlans: () => (Array.isArray(plans?.plans) ? plans.plans : []),
    /** Lab ready-to-eat picks for a slot, keeping only picks whose foods all exist. */
    readyPicks(slot) {
      const list = plans?.readyPicks?.[slot];
      if (!Array.isArray(list)) return [];
      return list.filter(
        (p) =>
          Array.isArray(p.items) &&
          p.items.length &&
          p.items.every((i) => food(i.foodId) && findServing(food(i.foodId), i.servingId)),
      );
    },

    // weight log (Sprint 3, §14): { date, kg }[] oldest first; the trend reads RULES.weightTrend
    weights: () => weightEntries(data().weightLog),
    weightOn: (date) => data().weightLog?.[date]?.kg ?? null,
    /**
     * core weightTrend with the person's goal, target and rails (NUTRITION.md §14). A suggestion
     * is never applied: only acceptWeightSuggestion (the person's tap) changes the target.
     */
    weightTrend() {
      const result = targetResult();
      const personal = targetKind() === 'personal';
      const kcal = personal ? (targets()?.kcal ?? null) : null;
      const profile = data().profile ?? {};
      const entries = weightEntries(data().weightLog);
      const bodyKg = entries.at(-1)?.kg ?? profile.weightKg ?? null;
      const s = settings();
      return weightTrend(entries, rules, {
        goal: result?.effectiveGoal ?? 'maintain',
        rateKgPerWeek: Math.abs(result?.effectiveRateKgPerWeek ?? 0),
        kcal,
        ...suggestRails(rules, { tdee: result?.tdee ?? null, sex: profile.sex, bodyKg }),
        allowSuggest: personal && Boolean(result?.ok) && !hideCaloriesOffered(),
        flags: [...(profile.healthFlags ?? []), ...(result?.warnings ?? [])],
        ramadanMode: Boolean(s.ramadanMode?.on), // §14.4: no suggestion while the mode is on
        today: today(),
        changedOn: s.targetsChangedOn ?? null,
        dismissedOn: s.weightSuggestDismissedOn ?? null,
      });
    },

    // meal names (Sprint 3): Pakistani or Spanish names, whatever the meal times
    /** [{ id: 'default'|'spain', labels: { [slot]: label } }] from RULES.mealSlots. */
    mealNameSets() {
      return MEAL_NAME_SETS.filter((id) => rules?.mealSlots?.[id]).map((id) => ({
        id,
        labels: Object.fromEntries(rules.mealSlots[id].map((x) => [x.id, x.label])),
      }));
    },
    /** The set the five shown names match, or null when the person renamed a meal. */
    mealNameSet() {
      const shown = SLOT_IDS.map((id) => slotLabel(id));
      return (
        api.mealNameSets().find((set) => SLOT_IDS.every((id, i) => set.labels[id] === shown[i]))
          ?.id ?? null
      );
    },

    // Ramadan mode (§12): the switch, the times and the day's calm lines
    /**
     * @param {string} [date] default today
     * @returns {{ on: boolean, startDate: string|null, defaultStart: string|null,
     *   range: { start: string, end: string }|null, isDay: boolean, times: object,
     *   dayStart: number, notes: { id: string, text: string }[], fluids: string|null,
     *   fluidsHidden: boolean, notRulings: string, timesNote: string }}
     */
    ramadan(date = null) {
      const d = date ?? today();
      const mode = ramadanMode();
      const text = rules?.ramadan?.text ?? {};
      const f = rules?.ramadan?.fluids ?? {};
      const isDay = isRamadanDay(d, mode);
      return {
        on: Boolean(mode?.on),
        startDate: mode?.startDate ?? null,
        defaultStart: defaultStartDate(rules),
        range: ramadanRange(mode),
        isDay,
        typed: { fajr: mode?.fajr ?? null, maghrib: mode?.maghrib ?? null },
        times: timesFor(d),
        // STATUS O12: what RULES lets the person edit, their offsets, and the day-by-day list.
        edit: ramadanEditRules(rules),
        offsets: {
          fajr: ramadanOffset(mode, 'fajr', rules),
          maghrib: ramadanOffset(mode, 'maghrib', rules),
        },
        days: ramadanDays(mode),
        dayStart: dayStartOf(d),
        notes: ramadanFlagNotes(activeFlags(), rules),
        fluids:
          rules?.ramadan?.fluidsReminder === false || !text.fluids
            ? null
            : text.fluids.replace('{min}', f.glassesMin ?? 6).replace('{max}', f.glassesMax ?? 8),
        fluidsSlots: f.showInSlots ?? ['iftar', 'after_taraweeh'],
        fluidsHidden: mode?.fluidsHiddenOn === d,
        notRulings: text.notRulings ?? '',
        timesNote: text.timesNote ?? '',
      };
    },
    // Protein tips (§13)
    proteinTip: tipFor,
    tipsOn: () => tipsOn(settings().nudges, activeFlags(), rules),

    exportText: () => serializeExport(data(), localDateTime(now())),
    /** { due, last }: whether to remind the person to save a backup, and the last one's date. */
    backup: () =>
      backupReminder({
        backup: settings().backup,
        loggedDays: Object.values(data().days ?? {}).filter((d) => d.entries.length).length,
        today: today(),
      }),
    previewImport: (text) => parseImport(text),

    // actions: profile, targets, settings
    completeOnboarding(profile, prefs = null) {
      // Not a target change for the cooldown: the trend needs 3 weeks of weigh-ins anyway.
      commit({
        ...data(),
        profile,
        targetPrefs: prefs ?? data().targetPrefs ?? {},
        settings: { ...(data().settings ?? {}), onboarding: 'done' },
      });
    },
    skipOnboarding() {
      // A1 + NUTRITION.md §2.1a: no profile, reference targets from RULES.skipDefaults.
      commit({
        ...data(),
        profile: null,
        settings: { ...(data().settings ?? {}), onboarding: 'skipped' },
      });
    },
    setProfile(profile) {
      commitTargets({
        ...data(),
        profile,
        settings: { ...(data().settings ?? {}), onboarding: 'done' },
      });
    },
    setTargetPrefs(prefs) {
      commitTargets({ ...data(), targetPrefs: { ...(data().targetPrefs ?? {}), ...prefs } });
    },
    setTargetOverride(key, value) {
      const overrides = { ...(data().targetOverrides ?? {}) };
      if (value === null || value === undefined) delete overrides[key];
      else overrides[key] = value;
      commitTargets({ ...data(), targetOverrides: overrides });
    },
    updateSettings(patch) {
      commit({ ...data(), settings: { ...(data().settings ?? {}), ...patch } });
    },
    /** A backup was copied or saved today ('last'), or "Not now" was tapped ('later'). */
    markBackup(what) {
      commitQuiet({
        ...data(),
        settings: {
          ...(data().settings ?? {}),
          backup: { ...(settings().backup ?? {}), [what]: today() },
        },
      });
    },
    /**
     * settings.ramadanMode = { on, startDate, fajr?, maghrib? } (DECISIONS 2026-10-15). The start
     * date defaults to the built-in table's first day. fajr/maghrib null = use the table.
     */
    setRamadanMode(patch) {
      const current = ramadanMode() ?? {};
      const next = {
        on: false,
        startDate: current.startDate ?? defaultStartDate(rules) ?? today(),
        ...current,
        ...patch,
      };
      for (const key of ['fajr', 'maghrib']) if (next[key] == null) delete next[key];
      // Offsets (RULES.ramadan.userEdit.offsetMinRange): whole minutes, clamped; 0 or null = none.
      const range = ramadanEditRules(rules).offset;
      for (const key of ['fajrOffsetMin', 'maghribOffsetMin']) {
        const v = next[key];
        if (v == null || !range || !Number.isFinite(v) || Math.round(v) === 0) delete next[key];
        else next[key] = Math.min(range.max, Math.max(range.min, Math.round(v)));
      }
      commit({ ...data(), settings: { ...(data().settings ?? {}), ramadanMode: next } });
    },
    /**
     * One day's own fajr/maghrib (RULES.ramadan.userEdit.perDayOverride). `patch` values are
     * 'HH:MM', or null to go back to the every-day time or the table. A no-op when RULES has no
     * per-day edit or the mode was never set.
     */
    setRamadanDay(date, patch) {
      const current = ramadanMode();
      if (!current || !ramadanEditRules(rules).perDay || !isISODate(date)) return;
      const days = { ...(current.days ?? {}) };
      const day = { ...(days[date] ?? {}) };
      for (const key of ['fajr', 'maghrib']) {
        if (!(key in patch)) continue;
        if (patch[key] == null || parseTime(patch[key]) === null) delete day[key];
        else day[key] = patch[key];
      }
      if (Object.keys(day).length) days[date] = day;
      else delete days[date];
      const next = { ...current, days };
      if (!Object.keys(days).length) delete next.days;
      commit({ ...data(), settings: { ...(data().settings ?? {}), ramadanMode: next } });
    },
    /** The fluids line, hidden for the rest of the day (nothing is tracked). */
    hideFluidsToday() {
      const current = ramadanMode();
      if (!current) return;
      commit({
        ...data(),
        settings: {
          ...(data().settings ?? {}),
          ramadanMode: { ...current, fluidsHiddenOn: today() },
        },
      });
    },
    /** Records that today's tip showed (the one-a-day rule). Idempotent; keeps the undo window. */
    markTipShown(key) {
      const n = settings().nudges ?? {};
      const t = today();
      if (n.shownOn === t && n.shownKey === key) return;
      commitQuiet(nudgesPatch({ shownOn: t, shownKey: key }));
    },
    tipNotToday() {
      commit(nudgesPatch({ notTodayDate: today() }));
    },
    setTipsOn(on) {
      commit(nudgesPatch({ off: !on }));
    },

    // actions: entries
    addFood({ date, slot, foodId, servingId = null, qty = null, status = null, undo = null }) {
      const f = requireFood(foodId);
      const portion = servingId ? { servingId, qty: qty ?? 1 } : portionFor(foodId);
      if (!servingId && qty !== null) portion.qty = qty;
      const entry = createEntry({
        id: makeId(),
        slot,
        food: f,
        servingId: portion.servingId,
        qty: portion.qty,
        status: status ?? statusForAdd(date),
      });
      const next = withDays({ [date]: addEntry(day(date), entry) });
      next.recents = recordUse(data().recents ?? {}, {
        foodId,
        servingId: entry.servingId,
        qty: entry.qty,
        slot,
        date,
      });
      commit(next, undo); // `undo`: a label offers Undo (the protein tip's one-tap Add)
      return entry.id;
    },
    quickAdd({ date, slot, name, nutrients, status = null }) {
      const entry = createQuickEntry({
        id: makeId(),
        slot,
        name,
        nutrients,
        status: status ?? statusForAdd(date),
      });
      commit(withDays({ [date]: addEntry(day(date), entry) }));
      return entry.id;
    },
    updateEntry(date, entryId, patch) {
      requireEntry(date, entryId);
      commit(withDays({ [date]: updateEntry(day(date), entryId, patch, index()) }));
    },
    setEntryStatus(date, entryId, status) {
      requireEntry(date, entryId);
      commit(withDays({ [date]: updateEntry(day(date), entryId, { status }, index()) }));
    },
    switchVariant(date, entryId, foodId) {
      const entry = requireEntry(date, entryId);
      const switched = switchEntryFood(entry, requireFood(foodId), index());
      const d = day(date);
      commit(
        withDays({
          [date]: { ...d, entries: d.entries.map((e) => (e.id === entryId ? switched : e)) },
        }),
      );
    },
    removeEntry(date, entryId) {
      const entry = requireEntry(date, entryId);
      commit(
        withDays({ [date]: removeEntry(day(date), entryId) }),
        `Deleted ${entry.snapshot.name}`,
      );
    },
    moveEntry(date, entryId, toDate) {
      const entry = requireEntry(date, entryId);
      if (toDate === date) return;
      commit(
        withDays({
          [date]: removeEntry(day(date), entryId),
          [toDate]: addEntry(day(toDate), entry),
        }),
        `Moved ${entry.snapshot.name} to ${toDate}`,
      );
    },
    setSlotStatus(date, slot, status) {
      commit(withDays({ [date]: setSlotStatus(day(date), slot, status) }));
    },
    copySlot({ fromDate, fromSlot, toDate, toSlot, status = null }) {
      const copied = copySlot(day(fromDate), fromSlot, day(toDate), toSlot, makeId, {
        status: status ?? statusForCopy(toDate),
      });
      commit(withDays({ [toDate]: copied }), `Copied ${slotLabel(fromSlot)}`);
    },
    copyDay({ fromDate, toDate, status = null }) {
      const copied = copyDay(day(fromDate), day(toDate), makeId, {
        status: status ?? statusForCopy(toDate),
      });
      commit(withDays({ [toDate]: copied }), `Copied ${fromDate}`);
    },

    // actions: own foods (§16)
    /**
     * Saves a new own food, or an edited one when `id` is given. Problems stop it; warnings stop it
     * until the person accepts them (`accept: true`). Days that use an edited food change with it.
     * @returns {{ ok: boolean, id: string|null, problems: object, warnings: string[] }}
     */
    saveMyFood(input, { id = null, accept = false } = {}) {
      const list = data().customFoods ?? [];
      const foodId = id ?? `${MY_FOOD_PREFIX}${makeId()}`;
      const built = myFoodFrom(input, { id: foodId, date: today(), others: list });
      const { problems, warnings } = built;
      if (!built.food || (warnings.length && !accept)) {
        return { ok: false, id: null, problems, warnings };
      }
      commit({
        ...data(),
        customFoods: list.some((f) => f.id === foodId)
          ? list.map((f) => (f.id === foodId ? built.food : f))
          : [...list, built.food],
      });
      return { ok: true, id: foodId, problems, warnings };
    },
    /** Deletes an own food; days keep its numbers. False when a recipe or saved meal still uses it. */
    deleteMyFood(id) {
      const f = (data().customFoods ?? []).find((x) => x.id === id);
      if (!f || api.myFoodUses(id).length) return false;
      const idx = index();
      const days = { ...(data().days ?? {}) };
      for (const [date, d] of Object.entries(days)) {
        for (const e of d.entries) {
          // The entry's stored numbers may be older than the last edit: refresh them first.
          if (e.foodId === id) days[date] = updateEntry(days[date], e.id, { qty: e.qty }, idx);
        }
      }
      const recents = { ...(data().recents ?? {}) };
      delete recents[id];
      commit(
        { ...data(), days, recents, customFoods: data().customFoods.filter((x) => x.id !== id) },
        `Deleted ${f.name}`,
      );
      return true;
    },

    // actions: recipes and meal prep (§13)
    /**
     * How many days hold an eaten portion of this recipe whose numbers would change if `draft` were
     * saved now (Bilal, Sprint 4: editing the oil changed last week). 0 for a new recipe.
     */
    recipePastDays(draft) {
      const old = draft.id ? index().get(draft.id) : null;
      if (!old) return 0;
      const next = api.previewRecipe(draft).food;
      const same =
        next &&
        old.servings.every((s) => {
          const t = next.servings.find((x) => x.id === s.id);
          return t && Math.abs(kcalOf(old, s) - kcalOf(next, t)) < 0.5;
        });
      if (same) return 0;
      return Object.values(data().days ?? {}).filter((d) => d.entries.some(isPast(draft.id)))
        .length;
    },
    /** `keepPast`: portions already eaten, and boxes already cooked, keep the old numbers. */
    saveRecipe(recipe, { keepPast = false } = {}) {
      const id = recipe.id ?? `${RECIPE_PREFIX}${makeId()}`;
      const clean = {
        id,
        name: String(recipe.name ?? '').trim() || 'My recipe',
        createdAt: recipe.createdAt ?? today(),
        updatedAt: today(),
        ingredients: (recipe.ingredients ?? []).map(({ foodId, servingId, qty }) => ({
          foodId,
          servingId,
          qty,
        })),
        cookedWeightG:
          Number.isFinite(recipe.cookedWeightG) && recipe.cookedWeightG > 0
            ? recipe.cookedWeightG
            : null,
        boxes: Math.max(1, Math.round(recipe.boxes ?? 1)),
        // A family pot measured in katori (Review 2, Nasreen): boxes 1, cookedWeightG = katori × ml.
        ...(Number.isFinite(recipe.potKatori) && recipe.potKatori > 0
          ? { potKatori: recipe.potKatori }
          : {}),
        ...(recipe.kind ? { kind: recipe.kind } : {}),
        ...(recipe.chai ? { chai: { ...recipe.chai } } : {}),
        ...(Array.isArray(recipe.storage) && recipe.storage.length
          ? { storage: [...recipe.storage] }
          : {}),
        // "My method" (s3-method, §13.1): optional free text, kept up to MY_METHOD_MAX characters.
        ...(typeof recipe.method === 'string' && recipe.method.trim()
          ? { method: recipe.method.replace(/\r\n/g, '\n').trim().slice(0, MY_METHOD_MAX) }
          : {}),
      };
      const list = recipesList();
      const exists = list.some((r) => r.id === id);
      let days = data().days ?? {};
      if (exists && keepPast) {
        const idx = index();
        const past = isPast(id);
        days = Object.fromEntries(
          Object.entries(days).map(([date, d]) => [
            date,
            d.entries.some(past)
              ? { ...d, entries: d.entries.map((e) => (past(e) ? keepEntryNumbers(e, idx) : e)) }
              : d,
          ]),
        );
      }
      commit({
        ...data(),
        days,
        recipes: exists ? list.map((r) => (r.id === id ? clean : r)) : [...list, clean],
      });
      return id;
    },
    deleteRecipe(id) {
      const r = findRecipe(id);
      if (!r) return;
      commit({ ...data(), recipes: recipesList().filter((x) => x.id !== id) }, `Deleted ${r.name}`);
    },
    cookBatch({ recipeId, boxes, cookedOn = null, storage = null }) {
      const f = requireFood(recipeId);
      const n = Math.max(1, Math.round(boxes));
      const plan = storagePlan(recipeFor(recipeId), n, index(), rules);
      const id = makeId();
      const batch = {
        id,
        recipeId,
        name: f.name,
        cookedOn: cookedOn ?? today(),
        boxes: Array.from({ length: n }, (_, i) => ({
          id: `${id}-${i + 1}`,
          storage: boxStorage(storage?.[i], plan, i),
          movedToFridgeOn: null,
          placed: null,
          status: 'available',
        })),
      };
      const next = {
        ...data(),
        days: { ...(data().days ?? {}) },
        batches: [...batchesList(), batch],
      };
      linkPlanned(next, id);
      commit(next);
      return id;
    },
    setBoxStorage(batchId, boxId, storage) {
      const batch = requireBatch(batchId);
      const box = batch.boxes.find((b) => b.id === boxId);
      if (!box || box.storage === storage) return;
      const next = {
        ...batch,
        boxes: batch.boxes.map((b) =>
          b.id === boxId
            ? { ...b, storage, movedToFridgeOn: storage === 'fridge' ? today() : null }
            : b,
        ),
      };
      const n = boxNumber(batch, boxId);
      commit(
        { ...data(), batches: withBatch(next) },
        storage === 'fridge' ? `Box ${n} moved to the fridge` : `Box ${n} moved to the freezer`,
      );
    },
    discardBox(batchId, boxId) {
      const batch = requireBatch(batchId);
      const box = batch.boxes.find((b) => b.id === boxId);
      if (!box) return;
      let next = { ...data() };
      if (box.placed) {
        const d = day(box.placed.date);
        next = withDays({ [box.placed.date]: removeEntry(d, box.placed.entryId) });
      }
      next.batches = (next.batches ?? []).map((b) =>
        b.id === batchId
          ? {
              ...b,
              boxes: b.boxes.map((x) =>
                x.id === boxId ? { ...x, status: 'discarded', placed: null } : x,
              ),
            }
          : b,
      );
      commit(next, `Box ${boxNumber(batch, boxId)} thrown away`);
    },
    deleteBatch(batchId) {
      const batch = requireBatch(batchId);
      commit(
        { ...data(), batches: batchesList().filter((b) => b.id !== batchId) },
        `Removed the ${food(batch.recipeId)?.name ?? 'batch'} batch`,
      );
    },
    /**
     * One box into `slot` on `date` (A17). With no box left it still adds a plain entry.
     * `status: 'planned'` plans it even for today (the Day view's "Plan it"); omitted, it follows
     * the add rule (eaten today, planned later).
     */
    placeBox({ batchId, date, slot, status }) {
      requireBatch(batchId);
      const next = { ...data(), days: { ...(data().days ?? {}) }, batches: [...batchesList()] };
      const result = placeInto(next, batchId, date, slot, status ?? statusForAdd(date));
      const f = food(requireBatch(batchId).recipeId);
      const name = f?.name ?? 'a box';
      commit(
        next,
        status === 'planned'
          ? `Planned ${name} for ${slotLabel(slot)}`
          : `Added ${name} to ${slotLabel(slot)}`,
      );
      return result;
    },
    /** Boxes into `slot` on each date while boxes last ("Fill Mon–Thu"). @returns {number} placed */
    fillDays({ batchId, dates, slot }) {
      requireBatch(batchId);
      const next = { ...data(), days: { ...(data().days ?? {}) }, batches: [...batchesList()] };
      let placed = 0;
      for (const date of dates) {
        const b = next.batches.find((x) => x.id === batchId);
        if (boxesLeft(b) === 0) break;
        placeInto(next, batchId, date, slot);
        placed += 1;
      }
      if (placed) commit(next, `Placed ${placed} ${placed === 1 ? 'box' : 'boxes'}`);
      return placed;
    },

    /**
     * "Use this week" (STATUS O7): cooks the plan's Sunday batches (on `sunday`) and fills Mon–Fri
     * from `monday`. A Sunday-batch food takes a box (as Fill Mon–Thu does), anything else is a
     * plain entry. A slot that already has entries is left alone and counted in `skipped`.
     * One undo puts everything back. @returns {{ batches, entries, skipped, dates }}
     */
    usePlan({ planId, monday }) {
      const plan = api.weeklyPlans().find((p) => p.id === planId);
      if (!plan) throw new Error(`No plan ${planId}`);
      const sunday = addDays(monday, -1);
      const next = { ...data(), days: { ...(data().days ?? {}) }, batches: [...batchesList()] };
      const cooked = new Map();
      for (const b of plan.batches ?? []) {
        if (b.when !== 'Sunday' || b.from || cooked.has(b.foodId) || !food(b.foodId)) continue;
        const n = Math.max(1, Math.round(b.boxes));
        const recipeId = b.foodId;
        const id = makeId();
        // Every box starts in the fridge (so they are placed in order); fridge or freezer is
        // decided below from the day each box is eaten (R3-A, Mariam #2).
        next.batches.push({
          id,
          recipeId,
          name: food(recipeId).name,
          cookedOn: sunday < today() ? today() : sunday,
          plan: { id: plan.id, monday },
          boxes: Array.from({ length: n }, (_, i) => ({
            id: `${id}-${i + 1}`,
            storage: 'fridge',
            movedToFridgeOn: null,
            placed: null,
            status: 'available',
          })),
        });
        cooked.set(recipeId, id);
      }
      let entries = 0;
      let skipped = 0;
      const dates = [];
      for (const d of plan.days ?? []) {
        const date = addDays(monday, (d.weekday ?? 1) - 1);
        dates.push(date);
        const taken = new Set((next.days[date]?.entries ?? []).map((e) => e.slot));
        const slots = [...new Set(d.items.map((i) => planSlot(i.slot, date)))];
        for (const slot of slots) {
          if (taken.has(slot)) {
            skipped += 1;
            continue;
          }
          for (const item of d.items.filter((i) => planSlot(i.slot, date) === slot)) {
            const f = food(item.foodId);
            if (!f) continue;
            const batchId = cooked.get(item.foodId);
            const left = batchId && boxesLeft(next.batches.find((b) => b.id === batchId)) > 0;
            if (left) {
              placeInto(next, batchId, date, slot);
              entries += 1;
              continue;
            }
            const servingId = findServing(f, item.servingId)
              ? item.servingId
              : defaultServing(f).id;
            const entry = createEntry({
              id: makeId(),
              slot,
              food: f,
              servingId,
              qty: item.qty ?? 1,
              status: statusForAdd(date),
            });
            next.days[date] = addEntry(next.days[date] ?? emptyDay(date), entry);
            next.recents = recordUse(next.recents ?? {}, {
              foodId: f.id,
              servingId,
              qty: entry.qty,
              slot,
              date,
            });
            entries += 1;
          }
        }
      }
      // A Sunday batch none of whose boxes found a free slot is not cooked at all.
      const unused = new Set(
        [...cooked.values()].filter((id) =>
          next.batches.find((x) => x.id === id).boxes.every((box) => box.status === 'available'),
        ),
      );
      next.batches = next.batches
        .filter((x) => !unused.has(x.id))
        .map((x) =>
          [...cooked.values()].includes(x.id)
            ? planStorage(
                x,
                (plan.batches ?? []).find((b) => b.foodId === x.recipeId && b.when === 'Sunday')
                  ?.fridge ?? null,
              )
            : x,
        );
      const batches = cooked.size - unused.size;
      if (!entries) return { batches: 0, entries: 0, skipped, dates };
      commit(next, `Planned ${plan.name}`);
      return { batches, entries, skipped, dates };
    },
    /** One tap on a ready-to-eat pick: its items into `slot` on `date`. Undoable. @returns {number} */
    addReadyPick({ slot: key, index: i, date }) {
      const pick = api.readyPicks(key)[i];
      if (!pick) return 0;
      const slot = planSlot(key, date);
      let d = day(date);
      let recents = data().recents ?? {};
      for (const item of pick.items) {
        const f = food(item.foodId);
        const entry = createEntry({
          id: makeId(),
          slot,
          food: f,
          servingId: item.servingId,
          qty: item.qty ?? 1,
          status: statusForAdd(date),
        });
        d = addEntry(d, entry);
        recents = recordUse(recents, { ...item, slot, date });
      }
      commit({ ...withDays({ [date]: d }), recents }, `Added ${pick.name}`);
      return pick.items.length;
    },

    // actions: "set my chai once"
    /**
     * @param {{ milkFoodId?: string, milkShare: number, sugarTsp: number, cupMl: number }} opts
     * @returns {string} the chai recipe id
     */
    saveChai({ milkFoodId = 'intl-milk-whole', milkShare, sugarTsp, cupMl }) {
      const base = baseIndex();
      const milk = base.get(milkFoodId);
      if (!milk) throw new Error(`Unknown milk ${milkFoodId}`);
      const cup = findServing(milk, 'cup');
      const density = cup ? cup.grams / 200 : 1.03; // the Lab's cup = 200 ml
      const milkG = Math.round(cupMl * milkShare * density);
      const ingredients = [{ foodId: milk.id, servingId: 'g', qty: milkG }];
      let sugarG = 0;
      if (sugarTsp > 0 && base.get(CHAI_FOODS.sugar)) {
        ingredients.push({ foodId: CHAI_FOODS.sugar, servingId: 'tsp', qty: sugarTsp });
        sugarG = base.get(CHAI_FOODS.sugar).servings.find((s) => s.id === 'tsp')?.grams * sugarTsp;
      }
      const sugarText =
        sugarTsp > 0 ? `${String(sugarTsp).replace('.5', '½')} tsp sugar` : 'no sugar';
      const old = recipesList().find((r) => r.kind === 'chai');
      return api.saveRecipe({
        id: old?.id,
        createdAt: old?.createdAt,
        kind: 'chai',
        name: `My chai (${sugarText})`,
        ingredients,
        // Water makes up the rest of the cup; tea leaves add nothing that counts.
        cookedWeightG: Math.round(cupMl * (1 - milkShare) + milkG + sugarG),
        boxes: 1,
        chai: { milkShare, sugarTsp, cupMl, milkFoodId },
      });
    },

    // actions: saved meals
    saveMeal({ date, slot, name }) {
      const items = day(date)
        .entries.filter((e) => e.slot === slot && e.foodId && food(e.foodId))
        .map((e) => ({ foodId: e.foodId, servingId: e.servingId, qty: e.qty }));
      if (!items.length) return null;
      const meal = {
        id: makeId(),
        name: String(name ?? '').trim() || slotLabel(slot),
        slot,
        createdAt: today(),
        items,
      };
      commit({ ...data(), savedMeals: [...(data().savedMeals ?? []), meal] });
      return meal.id;
    },
    addSavedMeal({ mealId, date, slot }) {
      const meal = (data().savedMeals ?? []).find((m) => m.id === mealId);
      if (!meal) throw new Error(`No saved meal ${mealId}`);
      let d = day(date);
      let recents = data().recents ?? {};
      let added = 0;
      for (const item of meal.items) {
        const f = food(item.foodId);
        if (!f || !findServing(f, item.servingId)) continue;
        const entry = createEntry({
          id: makeId(),
          slot,
          food: f,
          servingId: item.servingId,
          qty: item.qty,
          status: statusForAdd(date),
        });
        d = addEntry(d, entry);
        recents = recordUse(recents, { ...item, slot, date });
        added += 1;
      }
      if (!added) return 0;
      commit({ ...withDays({ [date]: d }), recents }, `Added ${meal.name}`);
      return added;
    },
    deleteSavedMeal(mealId) {
      const meal = (data().savedMeals ?? []).find((m) => m.id === mealId);
      if (!meal) return;
      commit(
        { ...data(), savedMeals: (data().savedMeals ?? []).filter((m) => m.id !== mealId) },
        `Deleted ${meal.name}`,
      );
    },

    /**
     * Meal names (Sprint 3): the preset's own names when they match the meal times (no renames
     * stored), else the set's five names as renames, so changing the times keeps them.
     */
    setMealNames(id) {
      const set = api.mealNameSets().find((x) => x.id === id);
      if (!set) throw new RangeError(`Unknown meal names ${id}`);
      const slotLabels = id === preset() ? {} : { ...set.labels };
      commit({ ...data(), settings: { ...(data().settings ?? {}), slotLabels } });
    },

    // actions: weight log (Sprint 3, §14)
    /** One weight per day: replaces that day's. RangeError outside RULES.profileLimits.weightKg. */
    setWeight(date, kg) {
      commit({ ...data(), weightLog: setWeight(data().weightLog, date, kg, rules) });
    },
    removeWeight(date) {
      if (!data().weightLog?.[date]) return;
      commit(
        { ...data(), weightLog: removeWeight(data().weightLog, date) },
        `Deleted the weight for ${fmtDateShort(date)}`,
      );
    },

    /**
     * The person tapped "Use {newKcal} kcal" (§14.3.6): a kcal override. Protein and fat stay as
     * they are; carbs take the difference (4 kcal a gram), so the macros still add up. Undo-able.
     * @returns {boolean} false when there is no suggestion
     */
    acceptWeightSuggestion() {
      const suggestion = api.weightTrend().suggestion;
      const current = targets();
      if (!suggestion || !current) return false;
      const carbFactor = rules?.energy?.factors?.carbs ?? 4;
      const carbs = Math.max(0, Math.round(current.carbs + suggestion.kcalPerDay / carbFactor));
      const overrides = { ...(data().targetOverrides ?? {}), kcal: suggestion.newKcal, carbs };
      commit(
        {
          ...data(),
          targetOverrides: overrides,
          settings: { ...(data().settings ?? {}), targetsChangedOn: today() },
        },
        `Daily target set to ${suggestion.newKcal} kcal`,
      );
      return true;
    },
    /** "Not now": no suggestion for RULES.weightTrend.suggest.snoozeDaysAfterDismiss days. */
    dismissWeightSuggestion() {
      commit({
        ...data(),
        settings: { ...(data().settings ?? {}), weightSuggestDismissedOn: today() },
      });
    },

    // actions: undo, import, reset
    undo() {
      if (!undoSnapshot) return false;
      const previous = undoSnapshot;
      undoSnapshot = null;
      setState({ data: previous, undo: null });
      scheduleSave();
      return true;
    },
    dismissUndo() {
      undoSnapshot = null;
      if (state.undo) setState({ undo: null });
    },
    importText(text, mode = 'replace') {
      const parsed = parseImport(text);
      if (!parsed.ok) return parsed;
      commit(
        mergeImport(data(), parsed.data, mode),
        mode === 'merge' ? 'Merged backup' : 'Imported backup',
        { stamp: false }, // imported days keep the presets they were logged with
      );
      return { ok: true, summary: parsed.summary };
    },
    resetData() {
      commit(fresh(), 'Reset all data', { stamp: false });
    },
  };
  return api;
}

/**
 * The profile computeTargets gets, or null while any RULES.skipDefaults.requiredForPersonal field
 * (sex, age, height, weight) is missing. Missing optional fields take defaultsWhenMissing.
 */
function personalProfile(profile, rules) {
  if (!profile) return null;
  const skip = rules?.skipDefaults ?? {};
  const required = skip.requiredForPersonal ?? ['sex', 'ageYears', 'heightCm', 'weightKg'];
  if (required.some((key) => profile[key] === undefined || profile[key] === null)) return null;
  const filled = { ...profile };
  for (const [key, value] of Object.entries(skip.defaultsWhenMissing ?? {})) {
    if (filled[key] === undefined || filled[key] === null) filled[key] = value;
  }
  return filled;
}

/** Never throws: a persistence failure means "memory only". */
function loadSafely(persistence) {
  if (!persistence) return { data: null, status: 'unavailable' };
  try {
    return persistence.load();
  } catch (error) {
    console.error('Katori: loading saved data failed.', error);
    return { data: null, status: 'unavailable' };
  }
}

/** One bad or duplicate user food (a hand-edited backup) is left out; it must not take the app down. */
function buildIndexSafely(foods, customFoods) {
  const index = buildFoodIndex(foods);
  for (const food of customFoods) {
    if (index.has(food?.id) || validateFood(food).length) {
      console.warn(`Katori: own food ${food?.id} cannot be used.`);
    } else index.set(food.id, food);
  }
  return index;
}

/** Caches the last result per argument identity (a store selector is called many times per render). */
function memoLast(fn) {
  let lastArgs = null;
  let lastValue;
  return (...args) => {
    if (lastArgs && args.length === lastArgs.length && args.every((a, i) => a === lastArgs[i])) {
      return lastValue;
    }
    lastValue = fn(...args);
    lastArgs = args;
    return lastValue;
  };
}

/** A box's storage at cooking time: the user's choice, never the freezer for food that won't freeze. */
function boxStorage(choice, plan, i) {
  if (choice === 'freezer') return plan.freezable ? 'freezer' : 'fridge';
  if (choice === 'fridge') return 'fridge';
  return plan.storage[i];
}

/**
 * Seafood setting (meeting 002, decision 6): a food whose seafood tag is outside the user's choice
 * shows `check` with RULES' note. Never a ruling; records keep their own status otherwise.
 */
function applySeafood(foods, seafood, rules) {
  const halalRules = rules?.vocab?.halalRules;
  const choice = halalRules?.seafoodChoices?.find((c) => c.id === seafood);
  if (!choice || seafood === 'all') return foods;
  const allows = new Set(choice.allows ?? []);
  const note = halalRules.seafoodNote ?? 'Depends on your school of thought.';
  return foods.map((f) => {
    const tag = f.tags?.find((t) => t.startsWith('seafood-'));
    if (!tag || allows.has(tag) || f.halal?.status !== 'halal') return f;
    const label = rules?.vocab?.tags?.find((t) => t.id === tag)?.label ?? 'Seafood';
    return { ...f, halal: { status: 'check', reason: `${label}. ${note}` } };
  });
}
