import { expect, test } from '@playwright/test';

test('creates and edits an exercise', async ({ page }, testInfo) => {
  await page.goto('/exercises');
  const lastRow = page.getByRole('main').getByRole('listitem').last();
  await lastRow.getByRole('link').click();
  await expect(
    page.getByRole('heading', { name: 'Editar ejercicio', exact: true }),
  ).toBeInViewport();
  await page
    .getByRole('link', { name: 'Volver a Ejercicios', exact: true })
    .click();

  await page
    .getByRole('link', { name: 'Agregar ejercicio', exact: true })
    .click();
  await page
    .getByRole('button', { name: 'Guardar ejercicio', exact: true })
    .click();
  await expect(
    page.getByRole('heading', { name: 'Agregar ejercicio', exact: true }),
  ).toBeVisible();

  await page
    .getByRole('textbox', { name: 'Nombre', exact: true })
    .fill('Remo de prueba');
  await page
    .getByRole('combobox', { name: 'Músculo', exact: true })
    .selectOption({
      label: 'Espalda',
    });
  await page
    .getByRole('combobox', { name: 'Equipo', exact: true })
    .selectOption({
      label: 'Máquina',
    });
  await page.getByRole('button', { name: 'Por lado', exact: true }).click();
  await page.screenshot({ path: testInfo.outputPath('form.png') });
  await page
    .getByRole('button', { name: 'Guardar ejercicio', exact: true })
    .click();

  await page
    .getByRole('searchbox', { name: 'Buscar ejercicio', exact: true })
    .fill('remo de prueba');
  await page.getByRole('link', { name: /Remo de prueba/ }).click();
  await page
    .getByRole('textbox', { name: 'Nombre', exact: true })
    .fill('Remo editado');
  await page
    .getByRole('button', { name: 'Guardar ejercicio', exact: true })
    .click();

  await page
    .getByRole('searchbox', { name: 'Buscar ejercicio', exact: true })
    .fill('remo editado');
  await expect(page.getByRole('link', { name: /Remo editado/ })).toBeVisible();
});

test('asks before deleting and names the routines', async ({
  page,
}, testInfo) => {
  await page.goto('/exercises');
  await page
    .getByRole('searchbox', { name: 'Buscar ejercicio', exact: true })
    .fill('remo con barra');
  await page.getByRole('link', { name: /Remo con barra/ }).click();
  await expect(
    page.getByRole('heading', { name: 'Editar ejercicio', exact: true }),
  ).toBeVisible();

  const exerciseId = new URL(page.url()).pathname.split('/').at(-1);

  await page.evaluate(
    (id) =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open('gymmas');
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const transaction = db.transaction('routines', 'readwrite');
          const now = new Date().toISOString();
          transaction.objectStore('routines').add({
            id: crypto.randomUUID(),
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
            name: 'Rutina de prueba',
            position: 0,
            status: 'active',
            source: 'self',
            items: [{ exerciseId: id }],
          });
          transaction.onerror = () => reject(transaction.error);
          transaction.oncomplete = () => {
            db.close();
            resolve();
          };
        };
      }),
    exerciseId,
  );
  await page.reload();

  const remove = page.getByRole('button', {
    name: 'Borrar ejercicio',
    exact: true,
  });
  await remove.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('Rutina de prueba');
  await page.screenshot({ path: testInfo.outputPath('delete.png') });

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(remove).toBeFocused();

  await remove.click();
  await dialog.getByRole('button', { name: 'Borrar', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Ejercicios', exact: true }),
  ).toBeVisible();
  await page
    .getByRole('searchbox', { name: 'Buscar ejercicio', exact: true })
    .fill('remo con barra');
  await expect(
    page.getByRole('heading', { name: 'Sin resultados', exact: true }),
  ).toBeVisible();
});
