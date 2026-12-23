// The person's own foods, typed in from a packet label (Sprint 4). Pure. Contract: ARCHITECTURE §16.
// A food is stored in UserData.customFoods as an ordinary food record, so search, portions, recipes,
// export and import treat it like any other. `userFood: true` marks it as the person's.

import { normalize } from './search.js';

export const MY_FOOD_PREFIX = 'my-food-';
const MACROS = ['protein', 'carbs', 'fat', 'fiber'];
const LABELS = { protein: 'Protein', carbs: 'Carbs', fat: 'Fat', fiber: 'Fibre' };
/** Pure oil is 900 kcal per 100 g; a little room for rounding on labels. */
const MAX_KCAL = 905;
const KJ_PER_KCAL = 4.184;
const NAME_MAX = 60;

const HALAL_REASONS = {
  check: 'You marked this food “not sure”. Read the ingredients on the packet.',
  'not-halal': 'You marked this food as not halal.',
};

/** "12,5" or " 12.5 g" -> 12.5; blank -> null; anything else -> NaN. */
export function labelNumber(value) {
  const text = String(value ?? '')
    .trim()
    .replace(',', '.')
    .replace(/\s*(?:g|gm|gr|ml|kcal)$/i, '');
  if (text === '') return null;
  return /^\d*\.?\d+$|^\d+\.$/.test(text) ? Number(text) : NaN;
}

/**
 * Checks what was typed and builds the record.
 * @param {{ name: string, per: '100g'|'serving', servingLabel?: string, servingGrams?: unknown,
 *   kcal: unknown, protein?: unknown, carbs?: unknown, fat?: unknown, fiber?: unknown,
 *   halal?: 'halal'|'check'|'not-halal' }} input numbers may be text as typed
 * @param {{ id: string, date: string, others?: object[] }} context
 *   others: the person's foods, so that two never share a name; the one with this id is the version
 *   being edited
 * @returns {{ food: object|null, problems: Record<string, string>, warnings: string[] }}
 *   problems (by field) stop the save; warnings are shown once and may be accepted.
 */
export function myFoodFrom(input, { id, date, others = [] }) {
  const problems = {};
  const warnings = [];
  const per = input?.per === 'serving' ? 'serving' : '100g';
  const name = String(input?.name ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!name) problems.name = 'Give it a name, for example “Hacendado protein bar”.';
  else if (name.length > NAME_MAX) problems.name = `Keep the name under ${NAME_MAX} letters.`;
  else if (others.some((f) => f.id !== id && normalize(f.name) === normalize(name)))
    problems.name = `You already have a food called “${name}”. Edit that one, or change the name.`;

  const servingLabel = String(input?.servingLabel ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  const servingGrams = labelNumber(input?.servingGrams);
  if (Number.isNaN(servingGrams) || servingGrams === 0)
    problems.servingGrams = 'Type the weight as a number of grams, for example 40.';
  else if (servingGrams === null && per === 'serving')
    problems.servingGrams =
      'Type what one serving weighs. Not on the packet? A guess is fine: 1 serving keeps the kcal you typed.';
  else if (servingGrams === null && servingLabel)
    problems.servingGrams = `Type what “${servingLabel}” weighs, or leave both empty.`;
  else if (servingGrams > 2000) problems.servingGrams = 'That is over 2 kg. Check the weight.';

  const kcal = labelNumber(input?.kcal);
  if (kcal === null) problems.kcal = 'Type the kcal from the label.';
  else if (Number.isNaN(kcal)) problems.kcal = 'Type the kcal as a number, for example 250.';
  const values = { kcal };
  const empty = [];
  for (const key of MACROS) {
    const n = labelNumber(input?.[key]);
    if (Number.isNaN(n)) problems[key] = `${LABELS[key]} must be a number, or left empty.`;
    else if (n === null && key !== 'fiber') empty.push(LABELS[key].toLowerCase());
    values[key] = n ?? 0;
  }
  if (Object.keys(problems).length) return { food: null, problems, warnings };

  // Everything per 100 g from here on.
  const factor = per === 'serving' ? 100 / servingGrams : 1;
  const per100g = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v * factor]));
  const grams = MACROS.reduce((sum, key) => sum + per100g[key], 0);
  const fromMacros = 4 * per100g.protein + 4 * per100g.carbs + 9 * per100g.fat + 2 * per100g.fiber;
  const looksLikeKj =
    fromMacros > 0 && Math.abs(per100g.kcal / KJ_PER_KCAL - fromMacros) <= fromMacros * 0.15;
  if (per100g.kcal > MAX_KCAL || (looksLikeKj && !empty.length)) {
    problems.kcal = looksLikeKj
      ? `This looks like the kJ number. The kcal is the smaller one, about ${Math.round(kcal / KJ_PER_KCAL)}.`
      : per === 'serving'
        ? 'That is more than pure oil for this weight. Check the kcal and the weight of one serving.'
        : 'More than 900 kcal in 100 g is not possible. Labels print kJ and kcal: use the kcal.';
  } else if (grams > 105) {
    problems.protein =
      per === 'serving'
        ? 'Protein, carbs, fat and fibre weigh more than the serving. Check the numbers and the weight.'
        : 'Protein, carbs, fat and fibre add up to more than 100 g. Check the numbers.';
  }
  if (Object.keys(problems).length) return { food: null, problems, warnings };

  if (empty.length) {
    const list =
      empty.length > 1 ? `${empty.slice(0, -1).join(', ')} and ${empty.at(-1)}` : empty[0];
    warnings.push(`You left ${list} empty, so Katori counts 0 g.`);
  } else {
    // Same idea as the Lab's energy gate, with more room: labels may leave out polyols and alcohol.
    const gap = Math.abs(per100g.kcal - fromMacros);
    if (gap > Math.max(per100g.kcal * 0.25, 25)) {
      const said = Math.round(fromMacros / factor);
      warnings.push(
        `Protein, carbs and fat give about ${said} kcal, but you typed ${Math.round(kcal)}. Check for a typing slip.`,
      );
    }
  }

  const halal = Object.hasOwn(HALAL_REASONS, input?.halal)
    ? { status: input.halal, reason: HALAL_REASONS[input.halal] }
    : { status: input?.halal === 'halal' ? 'halal' : 'check' };
  if (halal.status === 'check') halal.reason = HALAL_REASONS.check;
  const hundred = { id: '100g', label: '100 g', grams: 100 };
  const servings = servingGrams
    ? [
        { id: 'serving', label: servingText(servingLabel), grams: servingGrams, default: true },
        ...(servingGrams === 100 ? [] : [hundred]),
      ]
    : [{ ...hundred, default: true }];
  // Days, recipes and saved meals may use the serving that this edit removed: keep it.
  const old = others.find((f) => f.id === id)?.servings?.find((s) => s.id === 'serving');
  if (old && !servingGrams) servings.push({ ...old, default: false });
  const food = {
    id,
    name,
    aliases: [],
    group: 'own',
    userFood: true,
    entered: per,
    state: 'as printed on the packet',
    per100g,
    servings,
    tags: [],
    halal,
    source: { citation: 'Your own food, typed in from its label', method: 'label', date },
  };
  return { food, problems, warnings };
}

/** Labels name one unit ("1 bar"): "bar" and "a bar" become "1 bar", blank "1 serving". */
function servingText(text) {
  const unit = text.replace(/^(?:1|an?|one)\s+/i, '');
  return `1 ${unit || 'serving'}`;
}

/** The form values of a saved food, in the way it was typed in (per 100 g or per serving). */
export function myFoodInput(food) {
  const serving = food.servings.find((s) => s.id === 'serving') ?? null;
  const per = food.entered === 'serving' && serving ? 'serving' : '100g';
  const factor = per === 'serving' ? serving.grams / 100 : 1;
  const shown = (n) => String(Math.round(n * factor * 100) / 100);
  return {
    name: food.name,
    per,
    servingLabel: serving ? serving.label : '',
    servingGrams: serving ? String(serving.grams) : '',
    kcal: shown(food.per100g.kcal),
    protein: shown(food.per100g.protein),
    carbs: shown(food.per100g.carbs),
    fat: shown(food.per100g.fat),
    fiber: shown(food.per100g.fiber),
    halal: food.halal.status,
  };
}
