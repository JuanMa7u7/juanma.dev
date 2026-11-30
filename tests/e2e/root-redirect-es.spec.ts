import { expect, test } from '@playwright/test';

test.use({ locale: 'es-MX' });

test('redirects root to Spanish when the browser language is Spanish', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/es\/$/);
});
