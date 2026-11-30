import { expect, test } from '@playwright/test';

test('desktop navigation links to all MVP sections', async ({ page }) => {
  await page.goto('/en/');

  const nav = page.locator('header nav').first();
  await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Projects' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'AI Engineering' })).toBeVisible();

  await nav.getByRole('link', { name: 'Projects' }).click();
  await expect(page).toHaveURL(/\/en\/projects\/$/);
});

test('language switch preserves the current page', async ({ page }) => {
  await page.goto('/en/about/');
  await page
    .getByRole('navigation', { name: 'Language' })
    .getByRole('link', { name: 'ES' })
    .click();

  await expect(page).toHaveURL(/\/es\/about\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
});

test('mobile navigation opens and follows links', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/en/');

  const menu = page.locator('header details');
  await expect(menu).toBeVisible();
  await menu.locator('summary').click();
  await expect(menu.getByRole('link', { name: 'Experience' })).toBeVisible();
  await menu.getByRole('link', { name: 'Experience' }).click();

  await expect(page).toHaveURL(/\/en\/experience\/$/);
});

test('skip link is the first keyboard target', async ({ page }) => {
  await page.goto('/en/');
  await page.keyboard.press('Tab');

  const skipLink = page.locator('.skip-link');
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();

  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
});
