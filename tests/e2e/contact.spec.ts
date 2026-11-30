import { expect, test } from '@playwright/test';

test('contact page exposes professional channels only', async ({ page }) => {
  await page.goto('/en/contact/');

  const email = page.getByRole('link', { name: 'jmlafuente97@gmail.com' }).first();
  await expect(email).toHaveAttribute('href', 'mailto:jmlafuente97@gmail.com');

  const linkedin = page.getByRole('link', { name: /juan-manuel-lafuente-araiza/ }).first();
  await expect(linkedin).toHaveAttribute('href', /linkedin\.com\/in\/juan-manuel-lafuente-araiza/);
  await expect(linkedin).toHaveAttribute('rel', /noopener/);

  const github = page.getByRole('link', { name: /JuanMa7u7/ }).first();
  await expect(github).toHaveAttribute('href', /github\.com\/JuanMa7u7/);
  await expect(github).toHaveAttribute('rel', /noopener/);

  await expect(page.getByText('León, Guanajuato, Mexico').first()).toBeVisible();
  await expect(page.getByText(/Open to fully remote/i).first()).toBeVisible();

  const body = (await page.locator('body').innerText()).toLowerCase();
  expect(body).not.toContain('whatsapp');
  expect(body).not.toContain('477 121 0752');
  expect(body).not.toContain('13583320');
});

test('contact page is localized in Spanish', async ({ page }) => {
  await page.goto('/es/contact/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contacto');
  await expect(page.getByText(/Disponible para oportunidades remotas/i)).toBeVisible();
});

test('404 page offers links to both locales', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist/');
  expect(response?.status()).toBe(404);

  await expect(page.getByRole('heading', { name: /Signal lost/i })).toBeVisible();
  const languageNav = page.locator('#main-content').getByRole('navigation', {
    name: 'Language',
  });
  await expect(languageNav.getByRole('link', { name: 'EN' })).toBeVisible();
  await expect(languageNav.getByRole('link', { name: 'ES' })).toHaveAttribute('hreflang', 'es');
});
