import { chromium } from '@playwright/test';

const base = process.env.PREVIEW_URL ?? 'https://juanma-dev-portfolio.married-keyboard.workers.dev';
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
const results = [];

function record(name, passed, detail) {
  results.push({ name, passed, detail });
}

async function check(name, fn) {
  try {
    const detail = await fn();
    record(name, true, detail);
  } catch (error) {
    record(name, false, String(error));
  }
}

// 1. Default English redirect
await check('root redirects to /en/ with JS (default locale)', async () => {
  const context = await browser.newContext({ locale: 'en-US' });
  const page = await context.newPage();
  await page.goto(base + '/');
  await page.waitForURL(/\/en\/$/);
  const lang = await page.locator('html').getAttribute('lang');
  await context.close();
  if (lang !== 'en') throw new Error(`lang=${lang}`);
  return page.url();
});

// 2. Spanish browser language
await check('root redirects to /es/ for es-MX browser locale', async () => {
  const context = await browser.newContext({ locale: 'es-MX' });
  const page = await context.newPage();
  await page.goto(base + '/');
  await page.waitForURL(/\/es\/$/);
  const lang = await page.locator('html').getAttribute('lang');
  await context.close();
  if (lang !== 'es') throw new Error(`lang=${lang}`);
  return page.url();
});

// 3. Stored preference beats browser language
await check('stored locale preference is honored', async () => {
  const context = await browser.newContext({ locale: 'en-US' });
  const page = await context.newPage();
  await page.addInitScript(() => localStorage.setItem('locale', 'es'));
  await page.goto(base + '/');
  await page.waitForURL(/\/es\/$/);
  await context.close();
  return page.url();
});

// 4. No-JS meta refresh fallback
await check('meta refresh fallback works without JavaScript', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false, locale: 'es-MX' });
  const page = await context.newPage();
  await page.goto(base + '/');
  await page.waitForURL(/\/en\/$/);
  await context.close();
  return page.url();
});

// 5. Security headers
await check('security headers are applied', async () => {
  const response = await fetch(base + '/en/');
  const csp = response.headers.get('content-security-policy') ?? '';
  const nosniff = response.headers.get('x-content-type-options');
  if (!csp.includes("default-src 'self'")) throw new Error(`CSP missing: ${csp}`);
  if (nosniff !== 'nosniff') throw new Error(`nosniff=${nosniff}`);
  return `status=${response.status}`;
});

// 6. Asset cache headers
await check('hashed assets are immutable-cached', async () => {
  const html = await (await fetch(base + '/en/')).text();
  const match = html.match(/href="(\/_astro\/[^"]+\.css)"/);
  if (!match) throw new Error('no stylesheet found');
  const response = await fetch(base + match[1]);
  const cache = response.headers.get('cache-control') ?? '';
  if (!cache.includes('immutable')) throw new Error(`cache-control=${cache}`);
  return match[1];
});

// 7. 404 page
await check('custom 404 page is served with 404 status', async () => {
  const response = await fetch(base + '/definitely-missing/');
  const body = await response.text();
  if (response.status !== 404) throw new Error(`status=${response.status}`);
  if (!body.includes('Signal lost')) throw new Error('404 content missing');
  return `status=${response.status}`;
});

// 8. Sitemap and robots
await check('sitemap and robots are served', async () => {
  const sitemap = await (await fetch(base + '/sitemap.xml')).text();
  const robots = await (await fetch(base + '/robots.txt')).text();
  if (!sitemap.includes('hreflang="es"')) throw new Error('sitemap missing hreflang');
  if (!sitemap.includes('/es/projects/gasohub/')) throw new Error('sitemap missing ES project');
  if (!robots.includes('sitemap.xml')) throw new Error('robots missing sitemap');
  return `sitemap bytes=${sitemap.length}`;
});

// 9. Spanish page content
await check('Spanish page serves localized content', async () => {
  const body = await (await fetch(base + '/es/contact/')).text();
  if (!body.includes('lang="es"')) throw new Error('missing es lang');
  if (!body.includes('Contacto')) throw new Error('missing localized heading');
  return 'ok';
});

await browser.close();

let failed = 0;
for (const result of results) {
  const mark = result.passed ? 'PASS' : 'FAIL';
  if (!result.passed) failed += 1;
  console.log(`${mark}  ${result.name}  ${result.detail ?? ''}`);
}
console.log(`\n${results.length - failed}/${results.length} checks passed against ${base}`);
process.exit(failed === 0 ? 0 : 1);
