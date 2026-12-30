import { expect, test } from '@playwright/test';

test('creates and edits a routine', async ({ page }, testInfo) => {
  await page.goto('/routines');
  await page.getByRole('link', { name: 'Crear rutina', exact: true }).click();

  const name = page.getByRole('textbox', { name: 'Nombre', exact: true });
  await name.fill('Empuje');

  await page
    .getByRole('button', { name: 'Agregar ejercicios', exact: true })
    .click();
  const dialog = page.getByRole('dialog');
  await dialog
    .getByRole('button', { name: /^Press de hombros con mancuernas/ })
    .first()
    .click();
  await expect(
    dialog.getByRole('button', { name: 'Listo', exact: true }),
  ).toBeInViewport();
  await page.screenshot({ path: testInfo.outputPath('picker.png') });
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(name).toHaveValue('Empuje');

  await page
    .getByRole('button', { name: 'Agregar ejercicios', exact: true })
    .click();
  await dialog
    .getByRole('button', { name: /^Caminadora/ })
    .first()
    .click();
  await dialog.getByRole('button', { name: 'Listo', exact: true }).click();
  await page.screenshot({
    path: testInfo.outputPath('form.png'),
    fullPage: true,
  });
  await page
    .getByRole('button', { name: 'Guardar rutina', exact: true })
    .click();

  await expect(
    page.getByRole('heading', { name: 'Rutinas', exact: true }),
  ).toBeVisible();
  await expect(page.getByRole('main')).toContainText('2 ejercicios');
  await page.screenshot({ path: testInfo.outputPath('list.png') });
  await page.reload();

  await page
    .getByRole('link', { name: /^Empuje/ })
    .first()
    .click();
  const press = page.getByRole('group', {
    name: 'Press de hombros con mancuernas',
    exact: true,
  });
  const sets = press.getByRole('spinbutton', { name: 'Series', exact: true });
  await press.getByRole('button', { name: /^Press de hombros/ }).click();
  await sets.fill('4');
  await page
    .getByRole('button', { name: 'Guardar rutina', exact: true })
    .click();

  await page
    .getByRole('link', { name: /^Empuje/ })
    .first()
    .click();
  await press.getByRole('button', { name: /^Press de hombros/ }).click();
  await expect(sets).toHaveValue('4');
});
