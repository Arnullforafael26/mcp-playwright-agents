// spec: specs/futbol1-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Exploración y funcionalidad principal', () => {
  test('Cargar la página principal y verificar elementos estáticos', async ({ page }) => {
    // 1. Navegar a https://futbol1.geekqa.net/
    await page.goto('https://futbol1.geekqa.net/');
    await expect(page).toHaveURL('https://futbol1.geekqa.net/');
    await expect(page).toHaveTitle('ChampionsLeague Europa');
    await expect(page.getByText('EliteFootball')).toBeVisible();
    await expect(page.getByText('Champions & Libertadores World Explorer')).toBeVisible();

    // 2. Validar elementos de estado inicial
    await expect(page.getByText(/Gigantes • \d+ Votos Totales/)).toBeVisible();
  });
});