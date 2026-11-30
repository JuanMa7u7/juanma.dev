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

test('resume page offers the English and Spanish CV PDFs', async ({ page }) => {
  await page.goto('/en/resume/');

  const download = page.getByRole('link', { name: /Download CV \(PDF\)/i }).first();
  await expect(download).toBeVisible();
  await expect(download).toHaveAttribute('href', '/cv/juan-manuel-lafuente-araiza-cv-en.pdf');
  await expect(download).toHaveAttribute('download', 'juan-manuel-lafuente-araiza-cv-en.pdf');

  const spanish = page.getByRole('link', { name: /Download Spanish version/i }).first();
  await expect(spanish).toBeVisible();
  await expect(spanish).toHaveAttribute('href', '/cv/juan-manuel-lafuente-araiza-cv-es.pdf');

  await expect(page.getByText(/available as a PDF in English and Spanish/i)).toBeVisible();
  await expect(page.getByText(/Google Drive/i)).toHaveCount(0);
});

test('Spanish resume page offers the Spanish and English CV PDFs', async ({ page }) => {
  await page.goto('/es/resume/');

  const download = page.getByRole('link', { name: /Descargar CV \(PDF\)/i }).first();
  await expect(download).toBeVisible();
  await expect(download).toHaveAttribute('href', '/cv/juan-manuel-lafuente-araiza-cv-es.pdf');
  await expect(download).toHaveAttribute('download', 'juan-manuel-lafuente-araiza-cv-es.pdf');

  const english = page.getByRole('link', { name: /Descargar versión en inglés/i }).first();
  await expect(english).toBeVisible();
  await expect(english).toHaveAttribute('href', '/cv/juan-manuel-lafuente-araiza-cv-en.pdf');

  await expect(page.getByText(/disponible en PDF en inglés y español/i)).toBeVisible();
});
