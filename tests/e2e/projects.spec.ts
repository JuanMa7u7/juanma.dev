import { expect, test } from '@playwright/test';

test('lists five localized projects', async ({ page }) => {
  await page.goto('/en/projects/');
  const cards = page.locator('article');
  await expect(cards).toHaveCount(5);
  await expect(page.getByRole('link', { name: 'GasoHub' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'NixOS Infrastructure' })).toBeVisible();
});

test('opens a consolidated GasoHub case study', async ({ page }) => {
  await page.goto('/en/projects/gasohub/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('GasoHub');
  await expect(page.getByText('Full Stack Developer')).toBeVisible();
  await expect(page.getByText('Apr 2025 – Present')).toBeVisible();
  await expect(page.getByText(/confidential/i).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Problem' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Solution' })).toBeVisible();
});

test('renders Spanish case study content', async ({ page }) => {
  await page.goto('/es/projects/gasohub/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('GasoHub');
  await expect(page.getByText('Desarrollador Full Stack')).toBeVisible();
  await expect(page.getByText('Abr 2025 – Presente')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Problema' })).toBeVisible();
});

test('keeps commercial project details high level', async ({ page }) => {
  await page.goto('/en/projects/bajionet-web/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('BajíoNet Web 2.0');
  await expect(page.getByText(/confidential/i).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Architecture' })).toHaveCount(0);
});

test('resume page links to the external Google Drive CV', async ({ page }) => {
  await page.goto('/en/resume/');

  const download = page.getByRole('link', { name: /Download CV/i }).first();
  await expect(download).toBeVisible();
  await expect(download).toHaveAttribute('href', /drive\.google\.com/);
  await expect(download).toHaveAttribute('target', '_blank');
  await expect(download).toHaveAttribute('rel', /noopener/);
  await expect(page.getByText(/Spanish CV file is not available yet/i)).toBeVisible();
});
