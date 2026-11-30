import { expect, test } from '@playwright/test';

test('renders English home with correct metadata', async ({ page }) => {
  await page.goto('/en/');

  await expect(page).toHaveTitle(/Juan Ma/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toContainText('Full Stack Engineer');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://juanmadev.vercel.app/en/',
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
});

test('renders Spanish home with localized content', async ({ page }) => {
  await page.goto('/es/');

  await expect(page).toHaveTitle(/Juan Ma/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('h1')).toContainText('Ingeniero Full Stack');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://juanmadev.vercel.app/es/',
  );
});

test('exposes hreflang alternates on every locale page', async ({ page }) => {
  await page.goto('/en/projects/');
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
    'href',
    'https://juanmadev.vercel.app/en/projects/',
  );
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute(
    'href',
    'https://juanmadev.vercel.app/es/projects/',
  );
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://juanmadev.vercel.app/en/projects/',
  );
});
