import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://um.edu.ar/');
    await page.getByRole('link', { name: 'Estudiantes', exact: true }).click();
    await page.getByRole('link', { name: 'Biblioteca ¡Nuevo!' }).click();
    await page.getByRole('link', { name: 'Consultá nuestro catálogo' }).click();
    await page.locator('#translControl1').click();
    await page.locator('#translControl1').fill('UML y Patrones');
    await page.locator('#translControl1').press('Enter');
    await page.getByRole('button', { name: 'Buscar' }).click();
});