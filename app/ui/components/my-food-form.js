// "New food from a label" and editing one (Sprint 4, ARCHITECTURE §16). The rules live in
// core/my-foods.js; this is the form. Problems sit under their field; a warning ("these numbers
// don't add up") is shown once, and the button then says "Save anyway".
import { h, setText, uid } from '../dom.js';
import { iconEl } from './icons.js';
import { openDialog } from './dialog.js';
import { fmtGrams, fmtKcal } from './format.js';
import { labelNumber, myFoodInput } from '../../core/my-foods.js';

// The two words first, then every number.
const FIELDS = ['name', 'servingLabel', 'servingGrams', 'kcal', 'protein', 'carbs', 'fat', 'fiber'];
const HALAL_CHOICES = [
  ['check', 'Not sure yet'],
  ['halal', 'Halal'],
  ['not-halal', 'Not halal'],
];

/**
 * @param {{ store: object, food?: object|null, name?: string, addLabel?: string|null,
 *   onSaved?: (id: string, how: { add: boolean }) => void, onDeleted?: () => void }} props
 *   food: the own food to edit, or null for a new one; name: a first name (what was searched);
 *   addLabel: shows a "Save and add to …" button as the main one
 */
export function openMyFoodForm({
  store,
  food = null,
  name = '',
  addLabel = null,
  onSaved = null,
  onDeleted = null,
}) {
  const start = food
    ? myFoodInput(food)
    : { name, per: '100g', servingLabel: '', servingGrams: '', halal: 'check' };
  let per = start.per;
  let accepted = null; // the warnings the person has seen, as one string

  const fields = {};
  const field = (key, label, { numeric = true, help = null, placeholder = null } = {}) => {
    const id = uid('mf');
    const error = h('p', { class: 'field-error', id: `${id}-err`, hidden: true });
    const input = h('input', {
      id,
      class: 'input',
      type: 'text',
      inputmode: numeric ? 'decimal' : null,
      autocomplete: 'off',
      placeholder,
      value: start[key] ?? '',
      'data-testid': `my-food-${key}`,
      'aria-describedby': `${id}-err`,
      oninput: () => {
        // One wrong number often sits in another field than the message, so all of them start over.
        for (const k of numeric ? FIELDS.slice(2) : [key]) showProblem(k, null);
        refresh();
      },
    });
    const labelEl = h('label', { class: 'field-label', for: id }, label);
    fields[key] = { input, error, labelEl };
    return h(
      'div',
      { class: 'field' },
      labelEl,
      input,
      help ? h('p', { class: 'field-help' }, help) : null,
      error,
    );
  };

  function showProblem(key, text) {
    const { input, error } = fields[key];
    error.hidden = !text;
    setText(error, text ?? '');
    if (text) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  const perName = uid('mf-per');
  const perBox = h(
    'fieldset',
    { class: 'segmented-field' },
    h('legend', { class: 'field-label' }, 'The numbers I am typing are for'),
    h(
      'div',
      { class: 'segmented' },
      [
        ['100g', '100 g or 100 ml'],
        ['serving', '1 serving'],
      ].map(([value, label]) =>
        h(
          'label',
          { class: 'seg' },
          h('input', {
            type: 'radio',
            name: perName,
            value,
            checked: value === per,
            onchange: () => {
              per = value;
              refresh();
            },
          }),
          h('span', null, label),
        ),
      ),
    ),
  );

  const halalId = uid('mf-halal');
  const halal = h(
    'select',
    { id: halalId, class: 'select', 'data-testid': 'my-food-halal' },
    HALAL_CHOICES.map(([value, label]) =>
      h('option', { value, selected: value === start.halal }, label),
    ),
  );

  const nameField = field('name', 'Name', { numeric: false, placeholder: 'Hacendado protein bar' });
  const kcalField = field('kcal', 'kcal (calories)');
  const macroFields = h(
    'div',
    { class: 'my-food-grid' },
    field('protein', 'Protein (g)'),
    field('carbs', 'Carbs (g)'),
    field('fat', 'Fat (g)'),
    field('fiber', 'Fibre (g), if shown'),
  );
  const servingFields = h(
    'div',
    { class: 'my-food-grid' },
    field('servingLabel', 'One serving is', {
      numeric: false,
      placeholder: '1 bar',
    }),
    field('servingGrams', 'It weighs (g)', { placeholder: '40' }),
  );
  const preview = h('p', { class: 'my-food-preview', 'data-testid': 'my-food-preview' });
  const warningBox = h('div', {
    class: 'my-food-warning',
    role: 'alert',
    'data-testid': 'my-food-warning',
  });
  const mainText = h('span', null);
  const mainBtn = h('button', { type: 'submit', class: 'btn btn-primary btn-block' }, mainText);
  const saveOnly = addLabel
    ? h(
        'button',
        { type: 'button', class: 'btn btn-quiet btn-block', onclick: () => save(false) },
        'Save without adding it',
      )
    : null;

  const form = h(
    'form',
    {
      class: 'my-food-form',
      'data-testid': 'my-food-form',
      novalidate: true,
      onsubmit: (event) => {
        event.preventDefault();
        save(Boolean(addLabel));
      },
    },
    food
      ? h('p', { class: 'field-help' }, 'Days where you logged this food change with it.')
      : h(
          'p',
          { class: 'field-help' },
          'Copy the numbers from the packet once. After that you find it by name, like any other food.',
        ),
    nameField,
    perBox,
    kcalField,
    macroFields,
    servingFields,
    h(
      'div',
      { class: 'field' },
      h('label', { class: 'field-label', for: halalId }, 'Is it halal?'),
      halal,
    ),
    preview,
    warningBox,
    mainBtn,
    saveOnly,
    food
      ? h(
          'button',
          {
            type: 'button',
            class: 'btn btn-quiet my-food-delete',
            'data-testid': 'my-food-delete',
            onclick: remove,
          },
          iconEl('trash', 18),
          h('span', null, 'Delete this food'),
        )
      : null,
  );

  const values = () => ({
    ...Object.fromEntries(FIELDS.map((key) => [key, fields[key].input.value])),
    per,
    halal: halal.value,
  });

  function refresh() {
    accepted = null;
    warningBox.replaceChildren();
    setText(mainText, addLabel ?? 'Save');
    const unit = per === 'serving' ? '1 serving' : '100 g';
    setText(fields.kcal.labelEl, `kcal (calories) in ${unit}`);
    setText(
      fields.servingLabel.labelEl,
      per === 'serving' ? 'One serving is' : 'One serving is (optional)',
    );
    setText(preview, previewText(values()));
  }

  function save(add) {
    const input = values();
    const result = store.saveMyFood(input, {
      id: food?.id ?? null,
      accept: accepted !== null,
    });
    for (const key of FIELDS) showProblem(key, result.problems[key] ?? null);
    if (result.ok) {
      dialog.close('done');
      onSaved?.(result.id, { add });
      return;
    }
    const first = FIELDS.find((key) => result.problems[key]);
    if (first) {
      fields[first].input.focus();
      return;
    }
    accepted = result.warnings.join(' ');
    warningBox.replaceChildren(...result.warnings.map((text) => h('p', null, text)));
    setText(
      mainText,
      addLabel ? `Yes, ${addLabel.charAt(0).toLowerCase()}${addLabel.slice(1)}` : 'Save anyway',
    );
  }

  function remove() {
    const uses = store.myFoodUses(food.id);
    if (uses.length) {
      warningBox.replaceChildren(
        h(
          'p',
          null,
          `It is part of ${uses.map((n) => `“${n}”`).join(', ')}. Take it out there first.`,
        ),
      );
      return;
    }
    dialog.close('done');
    store.deleteMyFood(food.id);
    onDeleted?.();
  }

  const dialog = openDialog({
    title: food ? 'Edit your food' : 'New food from a label',
    content: form,
    testid: 'my-food-dialog',
    className: 'dlg--sheet dlg--my-food',
  });
  refresh();
  (fields.name.input.value ? fields.kcal.input : fields.name.input).focus();
  return dialog;
}

/** "1 bar (45 g): 170 kcal, 15 g protein", as soon as there is enough to say it. */
function previewText(input) {
  const kcal = labelNumber(input.kcal);
  const protein = labelNumber(input.protein) ?? 0;
  const grams = labelNumber(input.servingGrams);
  if (!Number.isFinite(kcal) || !Number.isFinite(protein)) return '';
  const unit = input.servingLabel.trim().replace(/^(?:1|an?|one)\s+/i, '') || 'serving';
  const line = (what, g, f) =>
    `${what} (${fmtGrams(g)} g): ${fmtKcal(kcal * f)} kcal, ${fmtGrams(protein * f)} g protein`;
  if (!(grams > 0)) return '';
  return input.per === 'serving'
    ? line('In 100 g', 100, 100 / grams).replace(' (100 g)', '')
    : line(`1 ${unit}`, grams, grams / 100);
}
