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
    await sheet.getByRole('button', { name: 'Done' }).click();
    await page.getByTestId('undo').getByRole('button', { name: 'Undo' }).click();
    await openAdd(page);
    await expect(page.getByTestId('my-foods')).toContainText('My foods (1)');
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
  await page.clock.runFor(2000);
  const timer = page.getByTestId('cook-timer');
  await expect(timer.getByRole('timer')).toHaveText(/^\d+:58$/);
  await next.click();
  await expect(timer).toBeVisible();

  await page.getByTestId('stepper-close').click();
  await page.keyboard.press('Escape');
  await page.clock.runFor(1000);
  await expect(timer).toBeVisible();
  await page.clock.fastForward('03:00:00');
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
  await expect(card).toBeVisible();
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

test('320 px: the targets table on Profile fits', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, '#/profile');
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(extra).toBeLessThanOrEqual(0);
});
