// Sprint 4: own foods from a label, kitchen timers, backup as a file and its reminder, and the
// smallest phone. Global guards (no foreign request, no console error, no sideways scroll): _app.js.
import { test, expect, seed, setUpDoc } from './_app.js';

async function open(page, hash = '#/day', doc = {}) {
  await seed(page, setUpDoc(doc));
  await page.goto(`/${hash}`);
}

const NAME = 'Zyx protein bar';

async function openAdd(page) {
  await page
    .getByRole('button', { name: /add food/i })
    .first()
    .click();
  return page.getByTestId('add-sheet');
}

async function fillLabel(page, values) {
  for (const [key, value] of Object.entries(values)) {
    await page.getByTestId(`my-food-${key}`).fill(value);
  }
}

test.describe('My foods', () => {
  test('nothing found -> save a food from its label -> it is added, found again and edited', async ({
    page,
  }) => {
    await open(page);
    const sheet = await openAdd(page);
    const search = sheet.getByRole('searchbox');
    await search.fill(NAME);
    await expect(sheet.getByText(/nothing found/i)).toBeVisible();
    await sheet.getByTestId('new-my-food').click();

    const form = page.getByTestId('my-food-form');
    await expect(page.getByTestId('my-food-name')).toHaveValue(NAME);
    await form.getByRole('radio', { name: '1 serving' }).check();
    await fillLabel(page, {
      kcal: '711',
      protein: '15',
      carbs: '14,5',
      fat: '5.6',
      fiber: '3',
      servingLabel: 'bar',
      servingGrams: '45',
    });
    const save = form.locator('button[type="submit"]');
    await save.click();
    await expect(form.getByText(/looks like the kJ number.*about 170/)).toBeVisible();
    await expect(page.getByTestId('my-food-kcal')).toBeFocused();
    await fillLabel(page, { kcal: '170' });
    await save.click();

    await expect(form).toBeHidden();
    await expect(sheet.getByRole('status')).toContainText(`Added ${NAME}, 1 bar`);
    await search.fill('zyx');
    const row = sheet.getByTestId('food-row').first();
    await expect(row).toContainText('My food');
    await expect(row).toContainText('170 kcal');
    await expect(row.getByTestId('halal-chip')).toBeVisible();

    await row
      .getByRole('button', { name: new RegExp(NAME) })
      .first()
      .click();
    await page.getByTestId('edit-my-food').click();
    await expect(page.getByTestId('my-food-kcal')).toHaveValue('170');
    await fillLabel(page, { kcal: '175' });
    await page.getByTestId('my-food-halal').selectOption('halal');
    await page.getByTestId('my-food-form').locator('button[type="submit"]').click();
    await expect(row).toContainText('175 kcal');
    await expect(row.getByTestId('halal-chip')).toHaveCount(0);

    await search.fill('');
    await page.getByTestId('my-foods').locator('summary').click();
    await expect(page.getByTestId('my-foods').getByTestId('food-row')).toHaveCount(1);

    await page.reload();
    await expect(page.getByText(NAME).first()).toBeVisible();
  });

  test('a label that does not add up warns once and can be saved; delete can be undone', async ({
    page,
  }) => {
    await open(page);
    const sheet = await openAdd(page);
    await sheet.getByTestId('new-my-food').click();
    await fillLabel(page, { name: 'Odd drink', kcal: '40', protein: '0', carbs: '1', fat: '0' });
    const form = page.getByTestId('my-food-form');
    await form.getByRole('button', { name: /save without adding/i }).click();
    await expect(page.getByTestId('my-food-warning')).toContainText('about 4 kcal');
    await form.getByRole('button', { name: /save without adding/i }).click();
    await expect(sheet.getByRole('status')).toContainText('Saved Odd drink');

    const row = sheet.getByTestId('food-row').first();
    await row.locator('.food-main').click();
    await page.getByTestId('edit-my-food').click();
    await page.getByTestId('my-food-delete').click();
    await expect(sheet.getByText(/nothing found/i)).toBeVisible();
    // The sheet says so and undoes it (the page's own toast is behind the sheet).
    await expect(sheet.getByRole('status')).toContainText('Deleted Odd drink');
    await sheet.getByTestId('sheet-undo').click();
    await expect(sheet.getByRole('status')).toContainText('Odd drink is back');
    await expect(sheet.getByTestId('food-row').first()).toContainText('Odd drink');
  });

  test('a food without a serving asks how much; a macro message goes once a number changes', async ({
    page,
  }) => {
    await open(page);
    const sheet = await openAdd(page);
    await sheet.getByTestId('new-my-food').click();
    const form = page.getByTestId('my-food-form');
    await fillLabel(page, {
      name: 'Zyx hummus',
      kcal: '250',
      protein: '80',
      carbs: '20',
      fat: '20',
    });
    await form.locator('button[type="submit"]').click();
    await expect(form.getByText(/add up to more than 100 g/)).toBeVisible();
    await fillLabel(page, { fat: '16', carbs: '19', protein: '7.5' });
    await expect(form.getByText(/add up to more than 100 g/)).toBeHidden();
    await form.locator('button[type="submit"]').click();
    const picker = page.getByRole('dialog', { name: /Zyx hummus/ });
    await expect(picker).toBeVisible();
    await expect(sheet.getByRole('status')).not.toContainText('Added');
  });
});

test('kitchen timer: one tap starts it, it follows you out of the steps, and it says when to stop', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-12-23T18:00:00+01:00') });
  await open(page, '#/prep');
  const card = page
    .getByTestId('library-row')
    .filter({ hasText: 'Chicken tikka rice bowl with raita' })
    .first();
  await card.getByTestId('library-method').click();
  await page.getByTestId('method-steps-open').click();
  const next = page.getByTestId('stepper-next');
  for (let i = 0; i < 6 && !(await page.getByTestId('step-timer').isVisible()); i += 1) {
    await next.click();
  }
  await page.getByTestId('step-timer').click();
  await expect(page.getByTestId('step-timer')).toBeFocused();
  // A second tap must not restart it by accident.
  await expect(page.getByTestId('step-timer')).toHaveText('Timer is on');
  await expect(page.getByTestId('step-timer')).toHaveAttribute('aria-disabled', 'true');
  await page.clock.runFor(2000);
  const timer = page.getByTestId('cook-timer');
  await expect(timer.getByRole('timer')).toHaveText(/^\d+:58$/);
  await next.click();
  await expect(timer).toBeVisible();

  await page.getByTestId('stepper-close').click();
  await page.keyboard.press('Escape');
  await page.clock.runFor(1000);
  await expect(timer).toBeVisible();
  // The phone reloads the page: the timer is still there.
  await page.reload();
  await expect(timer).toBeVisible();
  await page.clock.fastForward('00:59:00');
  await expect(timer.getByRole('timer')).toHaveText('Time’s up');
  await expect(page.getByTestId('cook-timers').getByRole('alert')).toContainText('Time’s up: Step');
  await timer.getByRole('button').click();
  await expect(page.getByTestId('cook-timers')).toHaveCount(0);
});

test('backup: saved as a file that restores; the reminder comes after ten days and can wait', async ({
  page,
}) => {
  const days = Object.fromEntries(
    Array.from({ length: 10 }, (_, i) => {
      const date = `2026-12-${String(10 + i).padStart(2, '0')}`;
      const snapshot = {
        name: 'Tea',
        grams: null,
        kcal: 50,
        protein: 1,
        carbs: 8,
        fat: 1,
        fiber: 0,
      };
      const entry = {
        id: `e${i}`,
        slot: 'breakfast',
        foodId: null,
        servingId: null,
        qty: 1,
        status: 'eaten',
        snapshot,
      };
      return [date, { date, entries: [entry] }];
    }),
  );
  await page.clock.setFixedTime(new Date('2026-12-23T12:00:00+01:00'));
  await open(page, '#/day', { days });
  const card = page.getByTestId('backup-reminder');
  // Seen without scrolling (Nasreen 13), and not under the sticky totals or the add bar.
  await expect
    .poll(() =>
      card.getByText('Save a copy of your diary').evaluate((el) => {
        const r = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      }),
    )
    .toBe(true);
  await card.getByRole('button', { name: 'Not now' }).click();
  await expect(card).toHaveCount(0);

  await page.goto('/#/data');
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.getByTestId('save-backup').click(),
  ]);
  expect(file.suggestedFilename()).toBe('katori-backup-2026-12-23.json');
  await expect(page.getByTestId('last-backup')).toContainText('Last backup');
  await page.locator('input[type="file"]').setInputFiles(await file.path());
  await expect(page.getByRole('dialog')).toContainText('10');
});

test('search with no match shows the closest foods, says so, and adds one', async ({ page }) => {
  await open(page);
  const sheet = await openAdd(page);
  await sheet.getByRole('searchbox').fill('Skyr Hacendado');
  await expect(sheet.getByTestId('closest')).toHaveText(
    'Nothing found for “Skyr Hacendado”. Closest, for “Skyr”:',
  );
  await expect(sheet.getByTestId('food-row').first()).toContainText('Skyr');
  await sheet.getByRole('searchbox').fill('2 roti');
  await expect(sheet.getByTestId('closest')).toHaveCount(0);
  const roti = sheet.getByTestId('food-row').first();
  await expect(roti).toContainText('Roti');
  await expect(roti.locator('.food-portion')).toContainText(/^2 /);
  await roti.locator('.btn-plus').click();
  await expect(sheet.locator('.sheet-status')).toContainText(/Added Roti.*, 2 /);
  await sheet.getByRole('searchbox').fill('150 g chicken breast');
  await expect(sheet.getByTestId('food-row').first().locator('.food-portion')).toContainText(
    /^150 g/,
  );
});

test('a meal-prep box past its use-by says so in the add sheet, before and after adding', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-12-21T12:00:00+01:00') });
  await open(page, '#/prep');
  // A salad that keeps in the fridge only, so no frozen box can stand in.
  const card = page.locator(
    '[data-testid="library-row"][data-food-id="es-garbanzos-atun-salad-box"]',
  );
  await card.getByTestId('library-cook').click();
  await page.locator('dialog[open] .dlg-actions .btn-primary').click();
  await expect(page.getByTestId('batch-card')).toBeVisible();
  const rowOn = async (date) => {
    await page.goto(`/#/day/${date}`);
    await page.getByRole('button', { name: /add to lunch/i }).click();
    return page.getByTestId('add-sheet').getByTestId('prep-box-row');
  };
  await expect(await rowOn('2026-12-22')).toContainText('left · meal prep');
  await page.keyboard.press('Escape');
  const row = await rowOn('2026-12-30');
  await expect(row).toContainText('past its use-by that day');
  await row.locator('.btn-plus').click();
  await expect(page.locator('.sheet-status')).toContainText('Best not to eat it.');
});

test('the Undo bar can be scrolled clear of the last row on every page', async ({ page }) => {
  await open(page, '#/profile');
  const card = page.getByTestId('weight-card');
  for (const [day, kg] of [
    ['today', '82'],
    ['yesterday', '83'],
  ]) {
    await card.getByTestId(`weight-day-${day}`).click();
    await card.getByTestId('weight-input').fill(kg);
    await card.getByTestId('weight-save').click();
  }
  await card.getByTestId('weight-delete').first().click();
  const toast = page.locator('.toast');
  await expect(toast).toBeVisible();
  for (const view of ['profile', 'week', 'prep', 'data', 'about', 'day']) {
    if (view !== 'profile') await page.evaluate((v) => (location.hash = `#/${v}`), view);
    const gap = () =>
      page.evaluate(() => {
        window.scrollTo(0, document.documentElement.scrollHeight);
        const main = document.querySelector('.shell-main');
        const bar = document.querySelector('.toast');
        if (!bar) return 0; // another page may close it
        const end =
          main.getBoundingClientRect().bottom - parseFloat(getComputedStyle(main).paddingBottom);
        return Math.round(bar.getBoundingClientRect().top - end);
      });
    await expect.poll(gap, view).toBeGreaterThanOrEqual(0);
  }
});

test('320 px: the targets table on Profile fits', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, '#/profile');
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(extra).toBeLessThanOrEqual(0);
});

test('large phone text (24 px): the step keeps half the screen and the totals are not cut', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await open(page, '#/prep');
  await page.addStyleTag({ content: 'html { font-size: 24px !important; }' });
  const card = page
    .getByTestId('library-row')
    .filter({ hasText: 'Chicken tikka rice bowl with raita' })
    .first();
  await card.getByTestId('library-method').click();
  await page.getByTestId('method-steps-open').click();
  for (let n = 0; n < 2; n += 1) {
    await page.getByTestId('stepper-next').click();
    while (!(await page.getByTestId('step-timer').isVisible())) {
      await page.getByTestId('stepper-next').click();
    }
    await page.getByTestId('step-timer').click();
  }
  await expect(page.getByTestId('cook-timer')).toHaveCount(2);
  const body = await page.getByTestId('stepper-text').boundingBox();
  expect(body.height).toBeGreaterThan(740 * 0.4);
  // Every Stop is on the screen, however long the words of the step are.
  for (const stop of await page.getByTestId('cook-timer').getByRole('button').all()) {
    const box = await stop.boundingBox();
    expect(box.x + box.width).toBeLessThanOrEqual(360);
  }

  await page.getByTestId('stepper-close').click();
  await page.keyboard.press('Escape');
  await page.goto('/#/day');
  const cut = await page
    .locator('.strip-value')
    .evaluateAll((els) => els.filter((el) => el.scrollWidth > el.clientWidth).length);
  expect(cut).toBe(0);
  // The timers never cover "Add food".
  const strip = await page.getByTestId('cook-timers').boundingBox();
  const fab = await page.locator('.fab').boundingBox();
  expect(strip.y + strip.height).toBeLessThanOrEqual(fab.y);

  // Nor a food in the add sheet: there they are its last row, and every result can be reached.
  await page.locator('.fab').click();
  await page.getByTestId('add-sheet').getByRole('searchbox').fill('roti');
  await expect(page.getByTestId('add-sheet').getByTestId('cook-timers')).toBeVisible();
  const list = await page.locator('.sheet-body').boundingBox();
  const foot = await page.getByTestId('cook-timers').boundingBox();
  expect(foot.y).toBeGreaterThanOrEqual(list.y + list.height - 1);
  await page.getByTestId('add-sheet').getByTestId('food-row').last().locator('.btn-plus').click();
  await expect(page.getByTestId('add-sheet').getByRole('status').first()).toContainText('Added');
});

test('Mariam: fewer boxes list their own amounts; a planned box says how to warm it; the average waits', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-12-21T12:00:00+01:00') });
  await open(page, '#/prep');
  const BOX = 'med-moroccan-chicken-couscous-box';
  const card = page.locator(`[data-testid="library-row"][data-food-id="${BOX}"]`);
  await card.getByTestId('library-cook').click();
  const cook = page.locator('dialog[open]');
  await cook.getByRole('button', { name: /fewer|less/i }).click();
  await cook.getByTestId('cook-method').locator('summary').first().click();
  await expect(cook.getByTestId('cook-need')).toContainText('What you need for 3 boxes');
  await expect(cook.getByTestId('method')).toContainText(
    'The steps are written for 4 boxes. You are making 3',
  );
  await cook.getByTestId('method-steps-open').click();
  const steps = page.getByTestId('method-stepper');
  await expect(steps.getByTestId('stepper-weigh')).toContainText('Weigh out for 3 boxes');
  await expect(steps.getByTestId('stepper-weigh')).toContainText('Carrot · 225 g');
  await expect(steps).toContainText('use what you weighed out, not the amounts in the steps');
  await steps.getByTestId('stepper-close').click();
  await cook.locator('.dlg-actions .btn-primary').click();
  await page
    .getByTestId('batch-card')
    .getByRole('button', { name: /tomorrow|tue/i })
    .first()
    .click();
  await page.goto('/#/day/2026-12-22');
  await page.getByTestId('entry').locator('[data-focus-key^="edit-"]').click();
  await expect(page.getByTestId('entry-reheat')).toContainText(/microwave/i);
  await page.keyboard.press('Escape');
  await page.goto('/#/week');
  await expect(page.getByTestId('week-average')).toContainText('1 planned day (not eaten yet)');
});

test.describe('Bilal, Sprint 4', () => {
  const add = async (page, slot, food) => {
    await page.getByTestId(`slot-${slot}`).getByRole('button', { name: /^add/i }).click();
    const sheet = page.getByTestId('add-sheet');
    await sheet.getByRole('searchbox').fill(food);
    await sheet.getByTestId('food-row').first().getByRole('button', { name: /^add/i }).click();
    await expect(sheet.getByRole('status')).toContainText('Added');
    await sheet.getByRole('button', { name: 'Done' }).click();
    await expect(sheet).toHaveCount(0);
  };

  test('two tabs: what one adds shows in the other, and both are kept', async ({
    page,
    context,
  }) => {
    await open(page);
    const other = await context.newPage();
    await other.goto('/#/day');
    await expect(other.getByTestId('slot-dinner')).toBeVisible();
    await add(other, 'dinner', 'banana');
    await expect(page.getByTestId('slot-dinner')).toContainText('Banana');
    await add(page, 'lunch', 'roti');
    await expect(other.getByTestId('slot-lunch')).toContainText('Roti');
    await page.waitForTimeout(400);
    await page.reload();
    await expect(page.getByTestId('slot-dinner')).toContainText('Banana');
    await expect(page.getByTestId('slot-lunch')).toContainText('Roti');
  });

  test('offline after the first screen: every tab still opens', async ({ page, context }) => {
    await open(page);
    await expect(page.getByTestId('slot-lunch')).toBeVisible();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    await page.waitForLoadState('networkidle');
    await context.setOffline(true);
    for (const [tab, view] of [
      ['Week', '.view-week'],
      ['Prep', '.view-prep'],
      ['Profile', '.view-profile'],
      ['Data', '.view-data'],
    ]) {
      await page.getByRole('navigation').getByRole('link', { name: tab }).click();
      await expect(page.locator(view)).toBeVisible();
    }
    await context.setOffline(false);
  });

  test('Back closes the food card first, then the sheet, and stays on Day', async ({ page }) => {
    await open(page);
    await page.getByTestId('slot-lunch').getByRole('button', { name: /^add/i }).click();
    const sheet = page.getByTestId('add-sheet');
    await sheet.getByRole('searchbox').fill('roti');
    await sheet.getByTestId('food-row').first().getByRole('button', { name: /^roti/i }).click();
    await expect(page.getByTestId('portion-picker')).toBeVisible();
    await page.goBack();
    await expect(page.getByTestId('portion-picker')).toHaveCount(0);
    await expect(sheet).toBeVisible();
    await expect(sheet.getByRole('searchbox')).toHaveValue('roti');
    await page.goBack();
    await expect(sheet).toHaveCount(0);
    await expect(page.getByTestId('slot-lunch')).toBeVisible();
  });

  test('keyboard: focus comes back to the page after the sheet, a delete and Undo', async ({
    page,
  }) => {
    await open(page);
    const slot = page.getByTestId('slot-lunch');
    const inLunch = () =>
      page.evaluate(() => Boolean(document.activeElement?.closest('[data-testid="slot-lunch"]')));
    await slot.getByRole('button', { name: /^add/i }).focus();
    await page.keyboard.press('Enter');
    const sheet = page.getByTestId('add-sheet');
    await sheet.getByRole('searchbox').fill('roti');
    await sheet.getByTestId('food-row').first().getByRole('button', { name: /^add/i }).click();
    await page.keyboard.press('Escape');
    await expect(sheet).toHaveCount(0);
    await expect.poll(inLunch).toBe(true);
    await slot
      .getByRole('button', { name: /more|options/i })
      .last()
      .focus();
    await page.keyboard.press('Enter');
    await page.getByTestId('delete-entry').press('Enter');
    await expect(slot).not.toContainText('Roti');
    await expect.poll(inLunch).toBe(true);
    await page.getByRole('button', { name: 'Undo' }).press('Enter');
    await expect(slot).toContainText('Roti');
    await expect.poll(inLunch).toBe(true);
  });

  test('a slip of the thumb is refused: 1,000,000 kcal, 100 kg of rice', async ({ page }) => {
    await open(page);
    const sheet = await openAdd(page);
    await sheet.getByRole('button', { name: 'Quick add' }).click();
    const quick = sheet.getByTestId('quick-add');
    await quick.getByLabel('Name').fill('Dinner');
    await quick.getByLabel(/^kcal/).fill('1000000');
    await quick.locator('button[type="submit"]').click();
    await expect(quick).toContainText(/Check the number/);
    await sheet.getByRole('searchbox').fill('basmati');
    await sheet.getByTestId('food-row').first().getByRole('button').first().click();
    const picker = page.getByTestId('portion-picker');
    await picker.getByTestId('qty-input').fill('100000 g');
    await expect(picker.getByTestId('qty-error')).toHaveText(/over 10 kg/);
    await expect(picker.locator('button[type="submit"]')).toBeDisabled();
  });

  test('a changed recipe asks about past days and keeps them', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-23T13:00:00+01:00'));
    await open(page, '#/prep');
    await page.getByTestId('new-recipe').click();
    const editor = page.getByTestId('recipe-editor');
    await editor.getByTestId('recipe-name').fill('Test pot');
    const ingredient = async (name, grams) => {
      await editor.getByTestId('add-ingredient').click();
      const list = page.getByTestId('ingredient-sheet');
      await list.getByRole('searchbox').fill(name);
      await list.getByTestId('ingredient-row').first().locator('.food-main').click();
      const picker = page.getByTestId('portion-picker');
      await picker.getByTestId('qty-input').fill(`${grams} g`);
      await picker.locator('button[type="submit"]').click();
      await list.getByRole('button', { name: 'Done' }).click();
    };
    await ingredient('olive oil', 100);
    await editor.getByTestId('recipe-save').click();
    await page.goto('/#/day');
    await add(page, 'lunch', 'Test pot');
    const row = page.getByTestId('slot-lunch');
    const before = await row.innerText();
    await page.goto('/#/prep');
    await page.getByTestId('recipe-row').locator('.prep-main').click();
    await ingredient('olive oil', 100);
    await editor.getByTestId('recipe-save').click();
    await page.getByTestId('recipe-keep-past').click();
    await expect(editor).toHaveCount(0);
    await page.goto('/#/day');
    expect(await row.innerText()).toBe(before);
  });
});

test('step mode on a small screen: long text scrolls from the keyboard, and the next step starts at its top', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await open(page, '#/prep');
  await page
    .locator('[data-food-id="med-moroccan-chicken-couscous-box"]')
    .getByTestId('library-method')
    .click();
  await page.getByTestId('method-steps-open').click();
  const text = page.getByTestId('stepper-text');
  await expect(text).toHaveAttribute('tabindex', '0');
  await text.focus();
  await page.keyboard.press('End');
  await expect.poll(() => text.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  await page.getByTestId('stepper-next').click();
  expect(await text.evaluate((el) => el.scrollTop)).toBe(0);
});

test('About says which version this is and what is new', async ({ page }) => {
  await open(page, '#/about');
  const card = page.getByTestId('about-version');
  await expect(card.getByRole('heading', { level: 3 })).toHaveText(/^Version \d+$/);
  await expect(card).toContainText('New food from a label');
});

test('search is honest: look-alikes say so, salt needs no logging, a real word has no such line', async ({
  page,
}) => {
  await open(page, '#/day');
  await page.locator('.fab').click();
  const sheet = page.getByTestId('add-sheet');
  const box = sheet.getByRole('searchbox');
  await box.fill('poha');
  await expect(sheet.getByTestId('alike')).toHaveText(
    'No food is called “poha”. These are spelled alike:',
  );
  await box.fill('salt');
  await expect(sheet.getByTestId('search-note')).toContainText('no need to add them');
  await box.fill('vegetables');
  await expect(sheet.getByTestId('food-row').first()).toContainText('Mixed sabzi');
  await expect(sheet.getByTestId('alike')).toHaveCount(0);
});
