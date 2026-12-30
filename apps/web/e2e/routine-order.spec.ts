import { expect, test, type Locator, type Page } from '@playwright/test';

async function createRoutine(page: Page, name: string, exercises: RegExp[]) {
  await page.goto('/routines/new');
  await page.getByRole('textbox', { name: 'Nombre', exact: true }).fill(name);
  await page.getByRole('button', { name: 'Agregar ejercicios' }).click();
  const dialog = page.getByRole('dialog');
  for (const exercise of exercises) {
    await dialog.getByRole('button', { name: exercise }).first().click();
  }
  await dialog.getByRole('button', { name: 'Listo', exact: true }).click();
  await page.getByRole('button', { name: 'Guardar rutina' }).click();
  await expect(page.getByRole('link', { name: `${name} ` })).toBeVisible();
}

function handle(page: Page, name: string) {
  return page.getByRole('button', { name: `Mover ${name}`, exact: true });
}

async function centerOf(locator: Locator) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  if (box === null) throw new Error('The element is not visible');
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

async function expectOrder(page: Page, names: string[]) {
  await expect(page.getByRole('button', { name: /^Mover / })).toHaveCount(
    names.length,
  );
  for (const [index, name] of names.entries()) {
    await expect(
      page.getByRole('button', { name: /^Mover / }).nth(index),
    ).toHaveAccessibleName(`Mover ${name}`);
  }
}

/** Leaving the screen drops its state, so the order comes from the database. */
async function expectSavedOrder(page: Page, names: string[]) {
  await expectOrder(page, names);
  await page.getByRole('link', { name: 'Ejercicios', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Ejercicios', exact: true }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Rutinas', exact: true }).click();
  await expectOrder(page, names);
  await page.reload();
  await expectOrder(page, names);
}

test.beforeEach(async ({ page }) => {
  await createRoutine(page, 'Empuje', [/^Caminadora/, /^Plancha/]);
  await createRoutine(page, 'Jalón', [/^Plancha/]);
  await createRoutine(page, 'Pierna', [/^Prensa de piernas/]);
});

test('drags a routine with the mouse', async ({ page }, testInfo) => {
  const from = await centerOf(handle(page, 'Pierna'));
  const to = await centerOf(handle(page, 'Empuje'));
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 10 });
  await page.screenshot({ path: testInfo.outputPath('dragging.png') });
  await page.mouse.up();

  await expectSavedOrder(page, ['Pierna', 'Empuje', 'Jalón']);
});

test('moves a routine with the keyboard', async ({ page }) => {
  await handle(page, 'Empuje').focus();
  await page.keyboard.press('Space');
  await expect(page.getByText('Empuje, posición 1 de 3.')).toBeAttached();
  // The library measures the list right after lifting. No person is this fast.
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      }),
  );
  await page.keyboard.press('ArrowDown');
  await expect(page.getByText('Empuje, posición 2 de 3.')).toBeAttached();
  await page.keyboard.press('Space');

  await expectSavedOrder(page, ['Jalón', 'Empuje', 'Pierna']);
});

test('drags an exercise in the form', async ({ page }, testInfo) => {
  await page.getByRole('link', { name: /^Empuje/ }).click();
  await expectOrder(page, ['Caminadora', 'Plancha']);
  const from = await centerOf(handle(page, 'Plancha'));
  const to = await centerOf(handle(page, 'Caminadora'));
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 10 });
  await page.mouse.up();
  await expectOrder(page, ['Plancha', 'Caminadora']);
  await page.screenshot({
    path: testInfo.outputPath('form-order.png'),
    fullPage: true,
  });
  await page.getByRole('button', { name: 'Guardar rutina' }).click();

  await page.getByRole('link', { name: /^Empuje/ }).click();
  await expectOrder(page, ['Plancha', 'Caminadora']);
});

test('drags a routine by touch without scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 360 });
  const from = await centerOf(handle(page, 'Empuje'));
  const to = await centerOf(handle(page, 'Jalón'));
  const start = await centerOf(handle(page, 'Empuje'));
  const scroll = await page.evaluate(() => window.scrollY);
  const distance = to.y - from.y;
  const client = await page.context().newCDPSession(page);
  await client.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [start],
  });
  for (let step = 1; step <= 10; step += 1) {
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: start.x, y: start.y + (distance * step) / 10 }],
    });
  }
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll);
  await client.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: [],
  });

  await expectOrder(page, ['Jalón', 'Empuje', 'Pierna']);
});
