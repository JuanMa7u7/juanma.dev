import { expect, test } from '@playwright/test';

test('Spanish home uses localized section labels, status text, and footer', async ({ page }) => {
  await page.goto('/es/');

  await expect(page.getByText('01 / PROYECTOS')).toBeVisible();
  await expect(page.getByText('02 / TECNOLOGÍAS')).toBeVisible();
  await expect(page.getByText('JM://INICIO')).toBeVisible();
  await expect(page.getByText('León, Guanajuato, México').first()).toBeVisible();
  await expect(page.getByText(/Tecnologías:\s*Astro/)).toBeVisible();
  await expect(page.getByText('Full Stack Engineer')).toHaveCount(0);
  await expect(page.getByText('Mexico')).toHaveCount(0);
});

test('Spanish experience localizes periods and technical labels', async ({ page }) => {
  await page.goto('/es/experience/');

  await expect(page.getByText('Abr 2025 – Presente')).toBeVisible();
  await expect(page.getByText('May 2022 – Dic 2024')).toBeVisible();
  await expect(page.getByText('Apr 2025 – Present')).toHaveCount(0);
  await expect(page.getByText('contenedorizaron')).toHaveCount(0);
});

test('Spanish skills and AI pages translate descriptive labels', async ({ page }) => {
  await page.goto('/es/skills/');

  await expect(page.getByText('Flujos de autenticación')).toBeVisible();
  await expect(page.getByText('Optimización de consultas')).toBeVisible();
  await expect(page.getByText('Procedimientos almacenados')).toBeVisible();
  await expect(page.getByText('Authentication flows')).toHaveCount(0);
  await expect(page.getByText('Data modeling')).toHaveCount(0);

  await page.goto('/es/ai/');
  await expect(page.getByText('Integraciones con LLM')).toBeVisible();
  await expect(page.getByText('Flujos de trabajo agénticos')).toBeVisible();
  await expect(page.getByText('LLM integrations')).toHaveCount(0);
});

test('Spanish resume localizes the role while keeping CV links intact', async ({ page }) => {
  await page.goto('/es/resume/');

  await expect(page.getByText('Ingeniero Full Stack')).toBeVisible();
  await expect(page.getByText('Full Stack Engineer')).toHaveCount(0);

  const spanishCv = page.getByRole('link', { name: /Descargar CV \(PDF\)/i }).first();
  await expect(spanishCv).toHaveAttribute('href', '/cv/juan-manuel-lafuente-araiza-cv-es.pdf');
  await expect(spanishCv).toHaveAttribute('download', 'juan-manuel-lafuente-araiza-cv-es.pdf');

  const englishCv = page.getByRole('link', { name: /Descargar versión en inglés/i }).first();
  await expect(englishCv).toHaveAttribute('href', '/cv/juan-manuel-lafuente-araiza-cv-en.pdf');
});
