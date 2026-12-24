// Week and month (route `week`). Owner: Priya.
// Seven rows with kcal and protein against target, weekly averages over logged days, previous and
// next week; a month grid with a dot on logged days, one tap opens a day. Over target is plain
// information ("+120 over"), never red.
import { h, mountChildren } from '../dom.js';
import { iconEl } from '../components/icons.js';
import {
  addDays,
  fmtKcal,
  fmtGrams,
  fmtDayMonth,
  fmtWeekday,
  fmtMonth,
  fmtDateShort,
  monthGrid,
  dayOfWeek,
  AT_LEAST_KEYS,
} from '../components/format.js';
import { fmtWeight, renderTrendLines, renderWeightChart } from '../components/weight-bits.js';

const pct = (v, t) => (t ? `${Math.max(0, Math.min(100, (v / t) * 100)).toFixed(1)}%` : '0%');

/**
 * @param {HTMLElement} container @param {{ store: object, router: object, rules: object }} ctx
 */
export function mount(container, ctx) {
  const { store, router, rules } = ctx;
  const root = h('div', { class: 'view view-week' });
  mountChildren(container, root);
  let date = store.today();

  const goWeek = (d) => router.go({ name: 'week', params: { date: d } });

  function measure(label, value, target, fmt, unit, key, hideKcal) {
    if (key === 'kcal' && hideKcal) return null;
    const over = target ? value - target : null;
    const above = over !== null && over > 0;
    // Protein (and fibre) above target is good news: "+12 ✓", never "over" (Meeting 003 item 6).
    const atLeast = AT_LEAST_KEYS.includes(key);
    return h(
      'span',
      { class: ['week-measure', above && !atLeast ? 'is-over' : null] },
      h(
        'span',
        { class: 'week-measure-text' },
        h('span', { class: 'week-measure-label' }, label),
        ' ',
        target ? `${fmt(value)} / ${fmt(target)}${unit}` : `${fmt(value)}${unit}`,
        above
          ? h('span', { class: 'week-over' }, ` +${fmt(over)}${atLeast ? ' ✓' : ' over'}`)
          : null,
      ),
      h(
        'span',
        { class: `meter meter--${key}`, 'aria-hidden': 'true' },
        h('span', { class: 'meter-fill', style: { width: pct(value, target) } }),
      ),
    );
  }

  function weekSection() {
    const { dates, rows, average, eatenDays } = store.week(date);
    const targets = store.targets();
    const today = store.today();
    const hideKcal = Boolean(store.settings().hideCalories);
    const logged = rows.filter((r) => r.entries > 0).length;
    // Bilal R3: planned food is not eaten food. A day is "planned" when nothing on it is eaten yet,
    // "part planned" when some is. The average counts what was eaten and says what it leaves out.
    const state = (r) =>
      !r.entries || !r.planned ? 'eaten' : r.planned === r.entries ? 'planned' : 'part';
    const someToday = rows.some((r) => r.date === today && r.entries > r.planned);
    const dayWord = (n) => `${n} ${n === 1 ? 'day' : 'days'}`;
    const avgLabel = eatenDays
      ? `Average of ${dayWord(eatenDays)}${someToday ? ', today so far included' : ''}: `
      : `Average of ${logged} planned ${logged === 1 ? 'day' : 'days'} (not eaten yet): `;
    const leftOut = eatenDays > 0 && rows.some((r) => r.planned > 0);
    return h(
      'section',
      { class: 'card week-card', 'aria-labelledby': 'week-title' },
      h(
        'div',
        { class: 'week-head' },
        h(
          'button',
          {
            type: 'button',
            class: 'btn-icon',
            'aria-label': 'Previous week',
            onclick: () => goWeek(addDays(date, -7)),
          },
          iconEl('chevronLeft'),
        ),
        h(
          'h2',
          { class: 'week-title', id: 'week-title' },
          `${fmtDayMonth(dates[0])} – ${fmtDayMonth(dates[6])}`,
        ),
        h(
          'button',
          {
            type: 'button',
            class: 'btn-icon',
            'aria-label': 'Next week',
            onclick: () => goWeek(addDays(date, 7)),
          },
          iconEl('chevronRight'),
        ),
      ),
      h(
        'ul',
        { class: 'week-list', role: 'list' },
        rows.map((row) =>
          h(
            'li',
            null,
            h(
              'a',
              {
                class: ['week-row', row.date === today ? 'is-today' : null],
                href: router.href({ name: 'day', params: { date: row.date } }),
                'data-testid': 'week-row',
                'data-date': row.date,
                'data-state': row.entries ? state(row) : 'empty',
                'aria-label': `${fmtDateShort(row.date)}${row.date === today ? ', today' : ''}: ${
                  row.entries
                    ? `${hideKcal ? '' : `${fmtKcal(row.total.kcal)} kcal, `}${fmtGrams(row.total.protein)} g protein${state(row) === 'planned' ? ', planned' : state(row) === 'part' ? ', partly planned' : ''}`
                    : 'nothing logged'
                }`,
              },
              h(
                'span',
                { class: 'week-day' },
                h('span', { class: 'week-dow' }, fmtWeekday(row.date)),
                h('span', { class: 'week-date' }, fmtDayMonth(row.date)),
                row.entries && state(row) !== 'eaten'
                  ? h(
                      'span',
                      { class: 'week-planned', 'data-testid': 'week-planned' },
                      state(row) === 'planned' ? 'Planned' : 'Part planned',
                    )
                  : null,
              ),
              row.entries
                ? h(
                    'span',
                    { class: 'week-measures' },
                    measure('kcal', row.total.kcal, targets?.kcal, fmtKcal, '', 'kcal', hideKcal),
                    measure(
                      'Protein',
                      row.total.protein,
                      targets?.protein,
                      fmtGrams,
                      ' g',
                      'protein',
                      hideKcal,
                    ),
                  )
                : h('span', { class: 'week-empty' }, 'Nothing logged'),
            ),
          ),
        ),
      ),
      h(
        'p',
        { class: 'week-average', 'data-testid': 'week-average' },
        logged
          ? [
              h('strong', null, avgLabel),
              hideKcal ? '' : `${fmtKcal(average.kcal)} kcal · `,
              `${fmtGrams(average.protein)} g protein · ${fmtGrams(average.carbs)} g carbs · ${fmtGrams(average.fat)} g fat · ${fmtGrams(average.fiber)} g fibre`,
            ]
          : 'Nothing logged this week yet.',
      ),
      leftOut
        ? h(
            'p',
            { class: 'field-help', 'data-testid': 'week-left-out' },
            'Only food you ticked as eaten is in the average, not what is still planned.',
          )
        : null,
    );
  }

  function monthSection() {
    const [y, m] = date.split('-').map(Number);
    const weekStartsOn = store.settings().weekStartsOn ?? 1;
    const grid = monthGrid(y, m, weekStartsOn);
    const logged = new Set(store.loggedDates());
    const today = store.today();
    const firstOf = (yy, mm) => `${yy}-${String(mm).padStart(2, '0')}-01`;
    const prev = m === 1 ? firstOf(y - 1, 12) : firstOf(y, m - 1);
    const next = m === 12 ? firstOf(y + 1, 1) : firstOf(y, m + 1);
    const headDates = grid.flat().filter(Boolean).slice(0, 7);
    const headers = Array.from({ length: 7 }, (_, i) => {
      const d = headDates.find((x) => (dayOfWeek(x) - weekStartsOn + 7) % 7 === i);
      return d ? fmtWeekday(d).slice(0, 2) : '';
    });
    return h(
      'section',
      { class: 'card month-card', 'aria-labelledby': 'month-title' },
      h(
        'div',
        { class: 'week-head' },
        h(
          'button',
          {
            type: 'button',
            class: 'btn-icon',
            'aria-label': 'Previous month',
            onclick: () => goWeek(prev),
          },
          iconEl('chevronLeft'),
        ),
        h('h2', { class: 'week-title', id: 'month-title' }, fmtMonth(y, m)),
        h(
          'button',
          {
            type: 'button',
            class: 'btn-icon',
            'aria-label': 'Next month',
            onclick: () => goWeek(next),
          },
          iconEl('chevronRight'),
        ),
      ),
      h(
        'table',
        { class: 'month-grid', 'data-testid': 'month-grid' },
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            headers.map((d) => h('th', { scope: 'col' }, d)),
          ),
        ),
        h(
          'tbody',
          null,
          grid.map((week) =>
            h(
              'tr',
              null,
              week.map((d) =>
                h(
                  'td',
                  null,
                  d
                    ? h(
                        'a',
                        {
                          class: [
                            'month-day',
                            logged.has(d) ? 'is-logged' : null,
                            d === today ? 'is-today' : null,
                          ],
                          href: router.href({ name: 'day', params: { date: d } }),
                          'data-logged': logged.has(d) ? 'true' : 'false',
                          'data-date': d,
                          'aria-label': `${fmtDateShort(d)}${logged.has(d) ? ', food logged' : ''}${d === today ? ', today' : ''}`,
                        },
                        h('span', { 'aria-hidden': 'true' }, String(Number(d.slice(8)))),
                        h('span', { class: 'month-dot', 'aria-hidden': 'true' }),
                      )
                    : null,
                ),
              ),
            ),
          ),
        ),
      ),
      h(
        'p',
        { class: 'field-help month-legend' },
        h('span', { class: 'month-dot month-dot--legend', 'aria-hidden': 'true' }),
        ' Food logged that day',
      ),
    );
  }

  /**
   * Weight (Sprint 3, Lena): the last 8 weeks up to the end of the shown week as a small chart,
   * the trend line, and this week's readings. Logged in Profile.
   */
  function weightSection() {
    const unit = store.settings().units?.weight === 'lb' ? 'lb' : 'kg';
    const dates = store.week(date).dates;
    const end = dates.at(-1);
    const from = addDays(end, -55);
    const trend = store.weightTrend();
    const points = trend.points.filter((p) => p.date >= from && p.date <= end);
    const thisWeek = points.filter((p) => p.date >= dates[0]);
    const current = end >= store.today();
    const profile = h(
      'a',
      { class: 'link-btn', href: router.href({ name: 'profile', params: {} }) },
      points.length ? 'Add or change a weight in Profile' : 'Add your weight in Profile',
    );
    return h(
      'section',
      {
        class: 'card week-weight',
        'aria-labelledby': 'weight-title',
        'data-testid': 'week-weight',
      },
      h('h3', { class: 'card-title', id: 'weight-title' }, 'Weight'),
      points.length
        ? [
            renderWeightChart({ points, unit, showTrend: trend.showTrend }),
            // The rate is about now: shown on the current week only. A suggestion (with its
            // "Use … kcal" button) lives in Profile, next to the targets.
            renderTrendLines(
              current ? trend : { ...trend, latest: points.at(-1), weeklyRateKg: null },
              unit,
              rules,
            ),
            thisWeek.length
              ? h(
                  'ul',
                  { class: 'weight-list', role: 'list' },
                  thisWeek.map((p) =>
                    h(
                      'li',
                      {
                        class: 'weight-row',
                        'data-testid': 'week-weight-row',
                        'data-date': p.date,
                      },
                      h(
                        'span',
                        { class: 'weight-row-main' },
                        h('span', null, fmtDateShort(p.date)),
                        h('span', { class: 'weight-row-kg' }, fmtWeight(p.kg, unit)),
                      ),
                    ),
                  ),
                )
              : h('p', { class: 'field-help' }, 'No weight this week.'),
          ]
        : h('p', { class: 'field-help' }, 'No weights yet.'),
      h('p', null, profile),
    );
  }

  function render() {
    mountChildren(
      root,
      h('h2', { class: 'sr-only' }, 'Week and month'),
      h('div', { class: 'week-layout' }, weekSection(), monthSection(), weightSection()),
    );
  }

  const unsubscribe = store.subscribe(() => render());

  return {
    update(route) {
      date = route.params?.date ?? store.today();
      render();
    },
    unmount() {
      unsubscribe();
      container.replaceChildren();
    },
  };
}
