import { expect, test } from '@playwright/test';

test('keeps units and theme after reload', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Ajustes', exact: true }).click();

  const appearance = page.getByRole('group', {
    name: 'Apariencia',
    exact: true,
  });
  const exercises = page.getByRole('group', {
    name: 'Unidad de ejercicios',
    exact: true,
  });
  await expect(exercises).toBeVisible();

  await page.screenshot({ path: testInfo.outputPath('settings.png') });

  await exercises.getByRole('button', { name: 'lb', exact: true }).click();
  await appearance.getByRole('button', { name: 'Oscura', exact: true }).click();

  // The database write is asynchronous.
  await expect(
    exercises.getByRole('button', { name: 'lb', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');

  await page.reload();

  await expect(
    exercises.getByRole('button', { name: 'lb', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  const bodyWeight = page.getByRole('group', {
    name: 'Unidad de peso corporal',
    exact: true,
  });
  await expect(
    bodyWeight.getByRole('button', { name: 'kg', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('link', { name: 'Volver a Hoy', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Hoy', exact: true }),
  ).toBeVisible();
});
