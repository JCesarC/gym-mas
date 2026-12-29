import { expect, test } from '@playwright/test';

test('moves the navigation to the side on wide screens', async ({
  page,
}, testInfo) => {
  await page.goto('/exercises');
  const nav = page.getByRole('navigation');
  const items = page.getByRole('main').getByRole('listitem');
  await expect(items.first()).toBeVisible();

  await page.setViewportSize({ width: 1023, height: 800 });
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(1023);
  expect((await nav.boundingBox())?.y).toBeGreaterThan(600);

  await page.setViewportSize({ width: 1024, height: 800 });
  await expect
    .poll(() => nav.boundingBox())
    .toEqual({ x: 0, y: 0, width: 240, height: 800 });

  const first = await items.nth(0).boundingBox();
  const second = await items.nth(1).boundingBox();
  expect(second?.y).toBe(first?.y);
  expect(second?.x).not.toBe(first?.x);

  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.screenshot({ path: testInfo.outputPath('list.png') });

  await page.goto('/exercises/new');
  await expect(
    page.getByRole('heading', { name: 'Agregar ejercicio' }),
  ).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('form.png') });
});
