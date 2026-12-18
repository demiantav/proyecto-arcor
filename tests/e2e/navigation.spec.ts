import { expect, test, type Page } from '@playwright/test';

async function loginDemo(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Completar datos demo' }).click();
  await page.getByRole('button', { name: 'Ingresar' }).click();
}

test.describe('Navegación', () => {
  test('un deep link protegido vuelve al destino original y "Volver" usa el fallback interno', async ({
    page,
  }) => {
    await page.goto('/proyecto-arcor/objetivos/pdv-001/obj-001-4');
    await page.waitForURL('**/proyecto-arcor/ingresar');

    await loginDemo(page);
    await page.waitForURL('**/proyecto-arcor/objetivos/pdv-001/obj-001-4');
    await expect(page.getByRole('heading', { name: 'Stock en góndola' })).toBeVisible();

    await page.getByRole('button', { name: 'Volver' }).click();
    await page.waitForURL('**/proyecto-arcor/objetivos/pdv-001');
    await expect(page.getByRole('heading', { name: 'Kiosco El Trébol' })).toBeVisible();
  });

  test('"Volver" desde un comercio regresa a la lista de objetivos', async ({ page }) => {
    await page.goto('/proyecto-arcor/ingresar');
    await loginDemo(page);
    await page.waitForURL('**/proyecto-arcor/inicio');

    await page.getByRole('link', { name: /Objetivos/ }).first().click();
    await page.waitForURL('**/proyecto-arcor/objetivos');
    await page.getByRole('link', { name: /Kiosco El Trébol/ }).click();
    await page.waitForURL('**/proyecto-arcor/objetivos/pdv-001');

    await page.getByRole('button', { name: 'Volver' }).click();
    await page.waitForURL('**/proyecto-arcor/objetivos');
    await expect(page.getByRole('heading', { name: 'Objetivos' })).toBeVisible();
  });
});
