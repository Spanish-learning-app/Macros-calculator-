// "How we worked this out" (Bilal, Sprint 4): the calculation behind the targets, in five plain
// lines with the person's own numbers. The values come from computeTargets (docs/NUTRITION.md §2.2),
// so the lines can never disagree with the targets above them.
import { h } from '../dom.js';
import { fmtGrams, fmtKcal } from './format.js';

const TEN = 10;
const about = (kcal) => fmtKcal(Math.round(kcal / TEN) * TEN);
const oneDecimal = (n) => String(Math.round(n * TEN) / TEN);
const GOAL_WORDS = {
  lose: 'you want to lose weight',
  gain: 'you want to gain weight',
  maintain: 'you want to keep your weight',
};

/**
 * @param {{ result: object, profile: object, rules: object, prefs?: object, overrides?: object }} data
 *   result: TargetResult of computeTargets
 * @returns {string[]} one line per step; [] when there is no personal calculation
 */
export function targetMathLines({ result, profile, rules, prefs, overrides }) {
  if (!result?.ok || !profile) return [];
  const level = rules.activityLevels.find((a) => a.id === profile.activity);
  const lines = [
    result.bmrFormula === 'katch'
      ? `At rest your body uses about ${about(result.bmr)} kcal a day (Katch-McArdle formula, from your weight and body fat).`
      : `At rest your body uses about ${about(result.bmr)} kcal a day (Mifflin-St Jeor formula, from your age, sex, height and weight).`,
    `“${level.label}” multiplies that by ${level.factor}: you burn about ${about(result.tdee)} kcal a day.`,
  ];
  const change = Math.round(result.energyDelta / TEN) * TEN;
  const pace = Math.round(Math.abs(result.effectiveRateKgPerWeek) * 100) / 100;
  if (change === 0)
    lines.push(`To keep your weight you eat what you burn: ${fmtKcal(result.kcal)} kcal.`);
  else {
    const [verb, word] = change < 0 ? ['lose', 'less'] : ['gain', 'more'];
    lines.push(
      `To ${verb} about ${pace} kg a week you eat ${fmtKcal(Math.abs(change))} kcal ${word}: ${fmtKcal(result.kcal)} kcal.`,
    );
  }
  const perKg = oneDecimal(result.protein / result.prw);
  const adjusted = Math.abs(result.prw - profile.weightKg) >= 0.5;
  const kg = `${oneDecimal(result.prw)} kg${adjusted ? ' (your weight, counted for your height)' : ''}`;
  const because =
    prefs?.proteinGPerKg != null
      ? 'your own choice'
      : `${profile.lifts ? 'you lift weights' : 'you do not lift weights'} and ${GOAL_WORDS[result.effectiveGoal]}`;
  lines.push(
    `Protein: ${perKg} g for each of ${kg} = ${fmtGrams(result.protein)} g, because ${because}.`,
  );
  const fatPct = Math.round((result.fat * rules.energy.factors.fat * 100) / result.kcal);
  lines.push(
    `Fat: ${fatPct} % of the kcal = ${fmtGrams(result.fat)} g. Carbs: the rest = ${fmtGrams(result.carbs)} g. Fibre: ${rules.fiber.gPer1000Kcal} g for every 1,000 kcal, at least ${rules.fiber.minG} g.`,
  );
  if (Object.values(overrides ?? {}).some((v) => v != null))
    lines.push('Numbers you typed yourself replace these.');
  return lines;
}

/** The closed "How we worked this out" block, or null without a personal calculation. */
export function targetMath(data) {
  const lines = targetMathLines(data);
  if (!lines.length) return null;
  return h(
    'details',
    { class: 'prefs target-math', 'data-testid': 'target-math' },
    h('summary', null, 'How we worked this out'),
    h(
      'ol',
      { class: 'target-math-list' },
      lines.map((text) => h('li', null, text)),
    ),
    h(
      'p',
      { class: 'field-help' },
      'A formula knows averages, not you. Log your weight for two or three weeks: the trend shows whether the number fits.',
    ),
  );
}
