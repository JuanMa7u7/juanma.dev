import { expect, test } from '@playwright/test';

test('redirects root to English by default', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/$/);
});

test('uses a stored language preference', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('locale', 'es');
  });
  await page.goto('/');
  await expect(page).toHaveURL(/\/es\/$/);
});

test('falls back to the meta refresh when JavaScript is disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/$/);
  await context.close();
});
