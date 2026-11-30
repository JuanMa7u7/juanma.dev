import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  '/en/',
  '/en/projects/',
  '/en/projects/gasohub/',
  '/en/skills/',
  '/en/ai/',
  '/en/contact/',
  '/404.html',
  '/es/',
  '/es/projects/gasohub/',
];

test.describe('axe accessibility scans', () => {
  for (const path of pages) {
    test(`has no critical or serious violations on ${path}`, async ({ page }) => {
      await page.goto(path);

      const violations = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const blocking = violations.violations.filter(
        (violation) => violation.impact === 'critical' || violation.impact === 'serious',
      );

      expect(
        blocking.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          nodes: violation.nodes.length,
        })),
      ).toEqual([]);
    });
  }
});
