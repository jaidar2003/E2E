// tests/um-biblio.spec.js
const { test, expect } = require('@playwright/test');

test('Buscar "UML y Patrones" en la biblioteca de la UM', async ({ page }) => {
    // Ir al OPAC
    await page.goto('https://biblioteca.um.edu.ar/');

    // Localizar el formulario de búsqueda del header
    const form = page.locator('form[action*="search.pl"]');

    // Campo de texto de búsqueda (primer input de texto del form)
    const input = form.locator('input[type="text"], input[name="q"]');

    await input.fill('UML y patrones');

    // Botón submit dentro del mismo form
    await Promise.all([
        page.waitForNavigation(),
        form.locator('button[type="submit"], input[type="submit"]').click(),
    ]);

    // Click en el resultado que contiene el texto
    const enlaceLibro = page.getByRole('link', { name: /uml y patrones/i });
    await expect(enlaceLibro.first()).toBeVisible();
    await Promise.all([
        page.waitForNavigation(),
        enlaceLibro.first().click(),
    ]);

    // Afirmar que estamos en la ficha: buscar un heading con el título
    const titulo = page.getByRole('heading', { name: /uml y patrones/i });
    await expect(titulo).toBeVisible();
});
