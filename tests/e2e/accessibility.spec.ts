import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag22aa'];

async function loginDemo(page: Page): Promise<void> {
  await page.goto('/proyecto-arcor/ingresar');
  await page.getByRole('button', { name: 'Completar datos demo' }).click();
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await page.waitForURL('**/proyecto-arcor/inicio');
}

async function violationsFor(page: Page, path: string) {
  await page.goto(`/proyecto-arcor${path}`);
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  return results.violations;
}

test.describe('Accesibilidad WCAG A/AA/2.2 AA', () => {
  test('login sin violaciones', async ({ page }) => {
    const violations = await violationsFor(page, '/ingresar');
    expect(violations).toEqual([]);
  });

  test('pantallas internas sin violaciones', async ({ page }) => {
    await loginDemo(page);

    const routes = [
      '/inicio',
      '/objetivos',
      '/objetivos/pdv-001',
      '/objetivos/pdv-001/obj-001-3',
      '/objetivos/pdv-001/obj-001-1',
      '/cumplimiento',
      '/campanas',
      '/campanas/pdv-001',
      '/foto-estrella',
      '/foto-estrella/pdv-001',
      '/ayuda',
      '/ruta-inexistente',
    ];

    const allViolations = [];
    for (const route of routes) {
      const violations = await violationsFor(page, route);
      for (const violation of violations) {
        allViolations.push({
          route,
          id: violation.id,
          impact: violation.impact,
          targets: violation.nodes.map((node) => node.target.join(' ')),
        });
      }
    }

    expect(allViolations).toEqual([]);
  });
});
