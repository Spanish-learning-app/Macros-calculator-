// Add sheet (route `add`, ARCHITECTURE §7.2). Owner: Priya.
// - The search box has focus on open; results update as you type with no search button, and the
//   input is never re-created while typing (A2).
// - Empty query: this slot's recents first; their "+" adds the last portion in one tap (A6).
// - Every row shows its "+" portion and kcal (A2), an "estimate" badge for confidence C (A14) and
//   the halal chip; "+" adds in one action: last-used portion, else the default (DECISIONS.md).
// - "Halal only" toggle (settings.halalOnly); when the filter hides matches, one line names them
//   with the reason and offers "Show hidden" (meeting 002, A19 step 5).
// - The sheet stays open for the next food. Quick add: name and kcal, macros optional.
// - Own foods (Sprint 4, §16): "New food from a label" at the bottom saves one for good; with an
//   empty search they are listed under "My foods".
import { h, uid, setText, mountChildren } from '../dom.js';
import { iconEl } from './icons.js';
import {
  halalChip,
  estimateBadge,
  styleLabel,
  urduName,
  rowName,
  fullNameLine,
  serveChip,
} from './food-bits.js';
import { openPortionPicker } from './portion-picker.js';
import { openMyFoodForm } from './my-food-form.js';
import { boxWord } from './prep-bits.js';
import { normalize, foodKind } from '../../core/search.js';
import { alikeText, closestText, isNotCounted, searchNoteText } from './search-notes.js';
import {
  countable,
  defaultServingOf,
  fmtKcal,
  fmtGrams,
  portionText,
  servingOf,
  portionNutrients,
  fmtDateShort,
  fmtMinutes,
  relativeDay,
  plainServingLabel,
} from './format.js';

/** Above these a quick add is a slip of the thumb, not a meal (Bilal, Sprint 4). */
const QUICK_MAX_KCAL = 10000;
const QUICK_MAX_GRAMS = 1000;
const SUGGESTIONS = ['chai', 'roti', 'anda', 'daal', 'café con leche', 'croissant'];

/** Words people type for a taste or leftovers (Meeting 003 item 4); they show TASTE_HELP. */
const TASTE_WORDS = [
  'taste',
  'tasting',
  'thora sa',
  'thoda sa',
  'thori si',
  'bacha hua',
  'bachi hui',
  'bacha',
  'leftover',
  'leftovers',
  'chakhna',
].map(normalize);
export const TASTE_HELP =
  'A taste or leftovers? Search the food itself (for example daal), open it and tap “Thora sa” ' +
  'for a taste (¼ of a serving), or ½ for a small leftover bowl.';

/** True when the query asks how to log a taste or leftovers ("taste", "thora sa", "bacha hua"…). */
export function isTasteQuery(query) {
  const q = normalize(String(query ?? ''));
  if (q.length < 4) return false;
  return TASTE_WORDS.some((w) => w.startsWith(q) || q.startsWith(w));
}

/** "1 cup (200 ml) · 148 kcal" for qty 1, else "2 medium roti (80 g) · 216 kcal". */
export function plusPortionText(food, servingId, qty) {
  const serving = servingOf(food, servingId);
  const n = portionNutrients(food, servingId, qty);
  const what =
    serving && serving.id !== 'g' && qty === 1
      ? plainServingLabel(serving.label)
      : `${portionText(serving, qty)}${serving?.id === 'g' ? '' : ` (${fmtGrams(n.grams)} g)`}`;
  return `${what} · ${fmtKcal(n.kcal)} kcal`;
}

/**
 * What a saved meal adds, from its items' live foods (items whose food or serving is gone are
 * skipped, as store.addSavedMeal skips them).
 * @param {{ items: { foodId: string, servingId: string, qty: number }[] }} meal
 * @param {(id: string) => object|null} foodOf
 * @returns {{ foods: number, kcal: number, protein: number }} unrounded
 */
export function savedMealTotals(meal, foodOf) {
  const out = { foods: 0, kcal: 0, protein: 0 };
  for (const item of meal?.items ?? []) {
    const food = foodOf(item.foodId);
    if (!food || !servingOf(food, item.servingId)) continue;
    const n = portionNutrients(food, item.servingId, item.qty);
    out.foods += 1;
    out.kcal += n.kcal;
    out.protein += n.protein;
  }
  return out;
}

/**
 * "3 foods · 640 kcal · 42 g protein" for a saved meal (STATUS O10, Bilal and Nasreen), without
 * the kcal when calories are hidden. Used by the add sheet, the Day slot menu and the Prep list.
 * @param {{ items: object[] }} meal
 * @param {{ food: (id: string) => object|null, settings: () => object }} store
 */
export function savedMealLine(meal, store) {
  const t = savedMealTotals(meal, (id) => store.food(id));
  const count = `${t.foods} ${t.foods === 1 ? 'food' : 'foods'}`;
  if (!t.foods) return count;
  const protein = `${fmtGrams(Math.round(t.protein))} g protein`;
  return store.settings().hideCalories
    ? `${count} · ${protein}`
    : `${count} · ${fmtKcal(t.kcal)} kcal · ${protein}`;
}

/**
 * The sheet header line: which day the food counts for (Review 1). After midnight and before the
 * day start, food still counts for the evening before, and the line says so.
 * @returns {string} e.g. "Counts for Today, Wed 14 Oct" or
 *   "Counts for Wed 14 Oct: your day runs until 04:00"
 */
export function countsForText(date, store) {
  const today = store.today();
  const rel = relativeDay(date, today);
  const day = rel ? `${rel}, ${fmtDateShort(date)}` : fmtDateShort(date);
  if (date === today && store.clockDate?.() && store.clockDate() !== today) {
    const until = fmtMinutes(store.settings().dayStartMinutes ?? 240);
    return `Counts for ${fmtDateShort(date)}: your day runs until ${until}`;
  }
  return `Counts for ${day}`;
}

/**
 * @param {{ store: object, rules: object, date: string, slot: string,
 *   onRequestClose: () => void, onSlotChange: (slot: string) => void }} props
 * @returns {{ el: HTMLDialogElement, open: () => void, update: (p: { date: string, slot: string }) => void,
 *   destroy: () => void }}
 */
export function createAddSheet(props) {
  const { store, rules } = props;
  let date = props.date;
  let slot = props.slot;
  let query = '';
  let revealHidden = false;
  let addedCount = 0;
  let justAdded = false;
  const titleId = uid('sheet');
  const searchId = uid('search');

  const title = h('h2', { class: 'dlg-title', id: titleId });
  const when = h('p', { class: 'sheet-when' });
  const slotSelect = h('select', {
    class: 'select',
    'aria-label': 'Meal',
    onchange: () => props.onSlotChange(slotSelect.value),
  });
  const status = h('p', { class: 'sheet-status', role: 'status', 'aria-live': 'polite' });
  const input = h('input', {
    id: searchId,
    class: 'search-input',
    type: 'search',
    placeholder: 'Search: chai, roti, croissant…',
    autocomplete: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    enterkeyhint: 'search',
    autofocus: true,
    oninput: () => {
      query = input.value;
      revealHidden = false;
      clearBtn.hidden = query === '';
      renderResults();
    },
    onfocus: () => {
      if (justAdded && input.value) input.select();
      justAdded = false;
    },
  });
  const clearBtn = h(
    'button',
    {
      type: 'button',
      class: 'btn-icon search-clear',
      'aria-label': 'Clear search',
      hidden: true,
      onclick: () => {
        input.value = '';
        query = '';
        clearBtn.hidden = true;
        renderResults();
        input.focus();
      },
    },
    iconEl('close', 18),
  );
  const halalToggle = h('input', {
    type: 'checkbox',
    role: 'switch',
    class: 'switch-input',
    onchange: () => store.updateSettings({ halalOnly: halalToggle.checked }),
  });
  const results = h('div', { class: 'sheet-results' });
  const quick = createQuickAdd();

  const el = h(
    'dialog',
    {
      class: 'dlg dlg--sheet sheet',
      'data-testid': 'add-sheet',
      'aria-labelledby': titleId,
    },
    h(
      'div',
      { class: 'dlg-panel sheet-panel' },
      h(
        'header',
        { class: 'dlg-head sheet-head' },
        h('div', { class: 'sheet-titles' }, title, when),
        h(
          'button',
          {
            type: 'button',
            class: 'btn btn-primary btn-done',
            onclick: () => props.onRequestClose(),
          },
          'Done',
        ),
      ),
      h(
        'div',
        { class: 'sheet-controls' },
        h(
          'div',
          { class: 'search' },
          h('label', { class: 'sr-only', for: searchId }, 'Search foods'),
          iconEl('search', 20),
          input,
          clearBtn,
        ),
        h(
          'div',
          { class: 'sheet-filters' },
          h(
            'label',
            { class: 'field field--inline sheet-meal' },
            h('span', { class: 'field-label' }, 'Meal'),
            slotSelect,
          ),
          h(
            'label',
            { class: 'switch' },
            halalToggle,
            h('span', { class: 'switch-track', 'aria-hidden': 'true' }),
            h('span', null, 'Halal only'),
          ),
        ),
        status,
      ),
      h('div', { class: 'dlg-body sheet-body' }, results, quick.el),
    ),
  );
  el.addEventListener('cancel', (event) => {
    event.preventDefault();
    props.onRequestClose();
  });

  // ------------------------------------------------------------------ rows

  function addNow(food, portion = null) {
    const id = store.addFood({ date, slot, foodId: food.id, ...(portion ?? {}) });
    addedCount += 1;
    justAdded = true;
    const entry = store.day(date).entries.find((e) => e.id === id);
    const serving = entry ? servingOf(food, entry.servingId) : null;
    const what = entry && serving ? portionText(serving, entry.qty) : '';
    setText(
      status,
      `Added ${food.name}${what ? `, ${what}` : ''}, to ${store.slotLabel(slot)}. ${addedCount} added so far.`,
    );
    return id;
  }

  /** "2 roti" offers two, "100 g chicken" 100 g (Bilal 8); null when nothing countable was typed. */
  function typedPortion(food, amount) {
    if (!amount || foodKind(food) === 'prep') return null;
    if (amount.grams) return { servingId: 'g', qty: amount.grams };
    const usual = servingOf(food, store.portionFor(food.id).servingId);
    const serving = [usual, defaultServingOf(food)].find((s) => s && s.id !== 'g' && countable(s));
    return serving ? { servingId: serving.id, qty: amount.count } : null;
  }

  function foodRow(food, { servingId, qty }, typed = null) {
    if (typed) ({ servingId, qty } = typed);
    const halal = halalChip(food, rules);
    const style = styleLabel(food, rules);
    const kind = kindTag(food);
    const serve = foodKind(food) === 'prep' ? serveChip(food) : null;
    const plus = h(
      'button',
      {
        type: 'button',
        class: 'btn-plus',
        'aria-label': `Add ${food.name}`,
        onclick: () => {
          addNow(food, typed);
          plus.classList.add('is-added');
          plus.replaceChildren(iconEl('check', 22));
          setTimeout(() => {
            plus.classList.remove('is-added');
            plus.replaceChildren(iconEl('plus', 22));
          }, 1200);
        },
      },
      iconEl('plus', 22),
    );
    return h(
      'li',
      { class: 'food-row', 'data-testid': 'food-row', 'data-food-id': food.id },
      h(
        'button',
        {
          type: 'button',
          class: 'food-main',
          'aria-haspopup': 'dialog',
          onclick: () => pick(food, { servingId, qty }),
        },
        h('span', { class: 'food-name' }, rowName(food)),
        fullNameLine(food),
        urduName(food),
        style || kind || serve || estimateBadge(food, rules)
          ? h(
              'span',
              { class: 'entry-tags' },
              kind,
              serve,
              style ? h('span', { class: 'tag-style' }, style) : null,
              estimateBadge(food, rules),
            )
          : null,
        h('span', { class: 'food-portion' }, plusPortionText(food, servingId, qty)),
      ),
      plus,
      halal ? h('div', { class: 'entry-halal' }, halal.chip) : null,
      halal ? halal.reason : null,
    );
  }

  function pick(food, portion) {
    openPortionPicker({
      store,
      rules,
      food,
      servingId: portion.servingId,
      qty: portion.qty,
      slot,
      date,
      mode: 'add',
      onAdd: ({ foodId, servingId, qty }) => {
        const chosen = store.food(foodId) ?? food;
        addNow(chosen, { servingId, qty });
      },
    });
  }

  function renderResults() {
    const q = query.trim();
    if (!q) {
      const recents = store.recents(slot);
      mountChildren(
        results,
        prepGroup(),
        recents.length
          ? h(
              'section',
              { class: 'result-group', 'data-testid': 'recents', 'aria-label': 'Recent foods' },
              h('h3', { class: 'group-title' }, 'Recent'),
              h(
                'ul',
                { class: 'food-list', role: 'list' },
                recents.map((r) => foodRow(r.food, r)),
              ),
            )
          : h(
              'div',
              { class: 'sheet-hint' },
              h('p', null, 'Type what you ate. Spelling does not need to be perfect.'),
              h(
                'p',
                { class: 'chip-row' },
                SUGGESTIONS.map((word) =>
                  h(
                    'button',
                    {
                      type: 'button',
                      class: 'chip',
                      onclick: () => {
                        input.value = word;
                        query = word;
                        clearBtn.hidden = false;
                        renderResults();
                        input.focus();
                      },
                    },
                    word,
                  ),
                ),
              ),
            ),
        myFoodsGroup(),
      );
      quick.setName('');
      return;
    }

    const found = store.search(q, { slot });
    const hits = found.hits.map((hit) => hit.food);
    const hidden = found.hidden.map((hit) => hit.food);
    const shown = revealHidden ? [...hits, ...hidden] : hits;
    // Pork, alcohol and shellfish words get one calm line, never a bare "Nothing found" (Review 2).
    const noteText = searchNoteText(q, {
      hits: found.closest ? 0 : shown.length,
      halalOnly: store.settings().halalOnly,
      hasShellfish,
    });
    const spice = isNotCounted(q) && !found.hits.some((hit) => hit.tier === 'exact');
    const help = isTasteQuery(q)
      ? h('p', { class: 'help-row', 'data-testid': 'taste-help', role: 'note' }, TASTE_HELP)
      : noteText || spice
        ? h(
            'p',
            { class: 'help-row', 'data-testid': 'search-note', role: 'note' },
            noteText ?? 'Salt and spices have next to no kcal, so there is no need to add them.',
          )
        : null;
    const list = h(
      'section',
      { class: 'result-group', 'data-testid': 'results', 'aria-label': 'Search results' },
      help,
      found.closest && !help
        ? h('p', { class: 'empty-note', 'data-testid': 'closest' }, closestText(q, found.closest))
        : null,
      found.alike && !help
        ? h('p', { class: 'empty-note', 'data-testid': 'alike' }, alikeText(q))
        : null,
      shown.length
        ? h(
            'ul',
            { class: 'food-list', role: 'list' },
            shown.map((food) =>
              foodRow(food, store.portionFor(food.id), typedPortion(food, found.amount)),
            ),
          )
        : hidden.length || help
          ? null
          : h(
              'p',
              { class: 'empty-note' },
              `Nothing found for “${q}”. Try another spelling, or add it yourself below.`,
            ),
    );
    // mountChildren drops null; replaceChildren(list, null) printed the text "null" (Review 1).
    mountChildren(results, list, hidden.length ? hiddenNote(hidden) : null);
    quick.setName(q);
  }

  /** Every own food (§16), closed until tapped, so the recents stay first. */
  function myFoodsGroup() {
    const foods = [...store.myFoods()].sort((a, b) => a.name.localeCompare(b.name, 'en'));
    if (!foods.length) return null;
    return h(
      'details',
      { class: 'result-group my-foods', 'data-testid': 'my-foods' },
      h('summary', { class: 'group-title' }, `My foods (${foods.length})`),
      h(
        'ul',
        { class: 'food-list', role: 'list' },
        foods.map((food) => foodRow(food, store.portionFor(food.id))),
      ),
    );
  }

  /** The label form; saving adds one serving to this meal, or only saves the food. */
  function newMyFood(name) {
    openMyFoodForm({
      store,
      name,
      addLabel: `Save and add to ${store.slotLabel(slot)}`,
      onSaved: (id, { add }) => {
        const food = store.food(id);
        // Without a serving there is no usual amount to add: ask for it.
        const ask = add && !food.servings.some((s) => s.id === 'serving');
        if (add && !ask) addNow(food);
        else setText(status, `Saved ${food.name}. Find it by name from now on.`);
        input.value = add ? '' : food.name;
        query = input.value;
        clearBtn.hidden = query === '';
        renderResults();
        if (ask) pick(food, store.portionFor(id));
      },
    });
  }

  /** The Undo toast is behind this sheet, so a deleted own food offers its Undo here. */
  function showDeleted(name) {
    status.replaceChildren(
      h('span', null, `Deleted ${name}.`),
      h(
        'button',
        {
          type: 'button',
          class: 'link-btn sheet-undo',
          'data-testid': 'sheet-undo',
          onclick: () => {
            store.undo();
            setText(status, `${name} is back.`);
            input.focus();
          },
        },
        'Undo',
      ),
    );
  }

  /**
   * "Prep" on a Lab meal-prep box, "My recipe" on the person's own (Review 2), "My food" on one
   * typed in from a label; chai has none.
   */
  function kindTag(food) {
    const kind = foodKind(food);
    if (food.userFood) {
      return h('span', { class: 'tag-style tag-own', 'data-testid': 'own-tag' }, 'My food');
    }
    if (kind === 'prep') {
      return h('span', { class: 'tag-style tag-prep', 'data-testid': 'prep-tag' }, 'Prep');
    }
    if (kind === 'own' && food.group === 'lunchbox') {
      return h('span', { class: 'tag-style tag-own', 'data-testid': 'own-tag' }, 'My recipe');
    }
    return null;
  }

  /** True when the food list has any prawn or other shellfish record (Javier's seafood). */
  function hasShellfish() {
    return ['prawn', 'squid', 'mussel'].some((w) =>
      store.search(w, { limit: 3 }).hits.some((x) => /seafood-(prawn|other)/.test(x.food.tags)),
    );
  }

  /**
   * Sprint 2: meal-prep boxes with some left (one tap places a box, A17) and saved meals (one tap
   * adds every food, A5 c), above the recents while nothing is typed.
   */
  function prepGroup() {
    const boxes = store
      .batches()
      .map((batch) => ({ batch, left: store.boxesLeft(batch.id) }))
      .filter((b) => b.left > 0);
    const meals = store.savedMeals();
    if (!boxes.length && !meals.length) return null;
    const row = ({ testid, id, name, line, label, onAdd, tags = null }) => {
      const plus = h(
        'button',
        {
          type: 'button',
          class: 'btn-plus',
          'aria-label': label,
          onclick: () => {
            onAdd();
            renderResults();
          },
        },
        iconEl('plus', 22),
      );
      return h(
        'li',
        { class: 'food-row food-row--prep', 'data-testid': testid, 'data-id': id },
        h(
          'div',
          { class: 'food-main food-main--static' },
          h('span', { class: 'food-name' }, name),
          tags ? h('span', { class: 'entry-tags' }, tags) : null,
          h('span', { class: 'food-portion' }, line),
        ),
        plus,
      );
    };
    return h(
      'section',
      {
        class: 'result-group',
        'data-testid': 'prep-group',
        'aria-label': 'Meal prep and saved meals',
      },
      h('h3', { class: 'group-title' }, 'Ready to add'),
      h(
        'ul',
        { class: 'food-list', role: 'list' },
        boxes.map(({ batch, left }) => {
          const food = store.food(batch.recipeId);
          const word = boxWord(food, rules);
          const name = store.batchName(batch);
          // The store takes a box that is still good first, so this is about the best one left.
          const past = store
            .boxRows(batch.id, date)
            .filter((r) => r.box.status === 'available')
            .every((r) => r.box.storage === 'fridge' && r.today === 'past');
          return row({
            testid: 'prep-box-row',
            id: batch.id,
            name,
            line: `1 ${word} · ${left} left · ${past ? 'past its use-by that day' : 'meal prep'}`,
            label: `Add a ${word} of ${name}`,
            tags: serveChip(
              food,
              store.library().find((l) => l.food.id === batch.recipeId)?.recipe,
            ),
            onAdd: () => {
              const { warning } = store.placeBox({ batchId: batch.id, date, slot });
              addedCount += 1;
              setText(
                status,
                `Added a ${word} of ${name} to ${store.slotLabel(slot)}. ${warning === 'past-use-by' ? 'It is past its use-by that day. Best not to eat it. ' : ''}${left - 1} left.`,
              );
            },
          });
        }),
        meals.map((meal) =>
          row({
            testid: 'saved-meal-row',
            id: meal.id,
            name: meal.name,
            line: savedMealLine(meal, store),
            label: `Add ${meal.name}`,
            onAdd: () => {
              const n = store.addSavedMeal({ mealId: meal.id, date, slot });
              addedCount += 1;
              setText(status, `Added ${meal.name} to ${store.slotLabel(slot)}.`);
              return n;
            },
          }),
        ),
      ),
    );
  }

  function hiddenNote(hidden) {
    const n = hidden.length;
    if (revealHidden) {
      return h(
        'div',
        { class: 'hidden-note', 'data-testid': 'hidden-note' },
        h(
          'p',
          null,
          `Showing ${n} not-halal ${n === 1 ? 'food' : 'foods'} for this search only. “Halal only” is still on.`,
        ),
      );
    }
    return h(
      'div',
      { class: 'hidden-note', 'data-testid': 'hidden-note' },
      h('p', { class: 'hidden-title' }, `${n} hidden: not halal`),
      h(
        'ul',
        { class: 'hidden-list', role: 'list' },
        hidden
          .slice(0, 3)
          .map((food) =>
            h(
              'li',
              null,
              h('strong', null, food.name),
              food.halal?.reason ? `: ${food.halal.reason}` : '',
            ),
          ),
      ),
      h(
        'button',
        {
          type: 'button',
          class: 'btn btn-quiet',
          onclick: () => {
            revealHidden = true;
            renderResults();
          },
        },
        n === 1 ? 'Show hidden' : `Show hidden (${n})`,
      ),
    );
  }

  // ------------------------------------------------------------------ quick add

  function createQuickAdd() {
    const nameId = uid('qa-name');
    const kcalId = uid('qa-kcal');
    const err = h('p', { class: 'field-error', hidden: true });
    const nameIn = h('input', { id: nameId, class: 'input', type: 'text', autocomplete: 'off' });
    const kcalIn = h('input', {
      id: kcalId,
      class: 'input',
      type: 'text',
      inputmode: 'decimal',
      autocomplete: 'off',
    });
    const macro = (label) => {
      const id = uid('qa');
      const input = h('input', {
        id,
        class: 'input',
        type: 'text',
        inputmode: 'decimal',
        autocomplete: 'off',
      });
      return {
        input,
        field: h(
          'div',
          { class: 'field' },
          h('label', { class: 'field-label', for: id }, label),
          input,
        ),
      };
    };
    const protein = macro('Protein (g)');
    const carbs = macro('Carbs (g)');
    const fat = macro('Fat (g)');
    const num = (v) => Number(String(v).trim().replace(',', '.'));
    const form = h(
      'form',
      {
        class: 'quick-form',
        'data-testid': 'quick-add',
        hidden: true,
        onsubmit: (event) => {
          event.preventDefault();
          const name = nameIn.value.trim();
          const kcal = num(kcalIn.value);
          const extras = {
            protein: protein.input.value,
            carbs: carbs.input.value,
            fat: fat.input.value,
          };
          let problem = null;
          if (!name) problem = 'Give it a name, for example “Wedding dinner”.';
          else if (kcalIn.value.trim() === '' || !Number.isFinite(kcal) || kcal < 0)
            problem = 'Type the kcal as a number, for example 650.';
          else if (kcal > QUICK_MAX_KCAL)
            problem = `That is over ${fmtKcal(QUICK_MAX_KCAL)} kcal. Check the number.`;
          const nutrients = { kcal };
          for (const [k, v] of Object.entries(extras)) {
            if (String(v).trim() === '') continue;
            const n = num(v);
            if (!Number.isFinite(n) || n < 0)
              problem = problem ?? 'Protein, carbs and fat must be numbers (or left empty).';
            else if (n > QUICK_MAX_GRAMS)
              problem = problem ?? `Over ${fmtKcal(QUICK_MAX_GRAMS)} g? Check the numbers.`;
            else nutrients[k] = n;
          }
          if (problem) {
            err.hidden = false;
            setText(err, problem);
            return;
          }
          err.hidden = true;
          store.quickAdd({ date, slot, name, nutrients });
          addedCount += 1;
          setText(
            status,
            `Added ${name}, to ${store.slotLabel(slot)}. ${addedCount} added so far.`,
          );
          for (const i of [nameIn, kcalIn, protein.input, carbs.input, fat.input]) i.value = '';
          form.hidden = true;
          toggle.setAttribute('aria-expanded', 'false');
        },
      },
      h(
        'div',
        { class: 'field' },
        h('label', { class: 'field-label', for: nameId }, 'Name'),
        nameIn,
      ),
      h(
        'div',
        { class: 'field' },
        h('label', { class: 'field-label', for: kcalId }, 'kcal (calories)'),
        kcalIn,
      ),
      h(
        'details',
        { class: 'quick-more' },
        h('summary', null, 'Protein, carbs, fat (optional)'),
        h('div', { class: 'field-row' }, protein.field, carbs.field, fat.field),
      ),
      err,
      h('button', { type: 'submit', class: 'btn btn-primary btn-block' }, 'Add'),
    );
    const toggle = h(
      'button',
      {
        type: 'button',
        class: 'btn btn-quiet quick-toggle',
        'aria-expanded': 'false',
        onclick: () => {
          form.hidden = !form.hidden;
          toggle.setAttribute('aria-expanded', String(!form.hidden));
          if (!form.hidden) (nameIn.value ? kcalIn : nameIn).focus();
        },
      },
      iconEl('plus', 18),
      h('span', null, 'Quick add'),
    );
    const el = h(
      'section',
      { class: 'quick-add', 'aria-label': 'Quick add' },
      h(
        'p',
        { class: 'quick-hint' },
        'Can’t find it? Quick add counts it once. A food from a label is saved for next time.',
      ),
      h(
        'div',
        { class: 'quick-buttons' },
        toggle,
        h(
          'button',
          {
            type: 'button',
            class: 'btn btn-quiet quick-toggle',
            'data-testid': 'new-my-food',
            onclick: () => newMyFood(query.trim()),
          },
          iconEl('label', 18),
          h('span', null, 'New food from a label'),
        ),
      ),
      form,
    );
    return {
      el,
      setName(text) {
        if (form.hidden) nameIn.value = text;
      },
    };
  }

  // ------------------------------------------------------------------ lifecycle

  function renderHead() {
    const label = store.slotLabel(slot);
    setText(title, `Add to ${label}`);
    setText(when, countsForText(date, store));
    slotSelect.replaceChildren(
      ...store
        .slots(date)
        .map((s) => h('option', { value: s.id, selected: s.id === slot }, s.label)),
    );
    halalToggle.checked = Boolean(store.settings().halalOnly);
  }

  let lastHalal = store.settings().halalOnly;
  let lastFoods = store.myFoods();
  const unsubscribe = store.subscribe(() => {
    const halal = store.settings().halalOnly;
    const foods = store.myFoods();
    renderHead();
    // An own food was edited or deleted (or the delete undone): its rows must follow.
    const changed = foods.length !== lastFoods.length || foods.some((f, i) => f !== lastFoods[i]);
    const gone = lastFoods.find((f) => !foods.some((other) => other.id === f.id));
    if (gone && store.getState().undo) showDeleted(gone.name);
    else if (!store.getState().undo) status.querySelector('.sheet-undo')?.remove();
    lastFoods = foods;
    if (halal !== lastHalal || changed) {
      lastHalal = halal;
      renderResults();
    }
  });

  return {
    el,
    open() {
      renderHead();
      renderResults();
      document.body.append(el);
      el.showModal();
      input.focus();
    },
    update(next) {
      const slotChanged = next.slot !== slot;
      date = next.date;
      slot = next.slot;
      renderHead();
      if (slotChanged) renderResults();
    },
    destroy() {
      unsubscribe();
      if (el.open) el.close();
      el.remove();
    },
  };
}
