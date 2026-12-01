import { mkdir, readFile, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { chromium } from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);

const documents = [
  {
    locale: 'en',
    lang: 'en',
    source: 'cv/CV.md',
    output: 'public/cv/juan-manuel-lafuente-araiza-cv-en.pdf',
    title: 'Juan Manuel Lafuente Araiza — CV',
    footerLabel: 'CV',
    headline: 'Professional Headline',
  },
  {
    locale: 'es',
    lang: 'es',
    source: 'cv/CV.es.md',
    output: 'public/cv/juan-manuel-lafuente-araiza-cv-es.pdf',
    title: 'Juan Manuel Lafuente Araiza — Currículum',
    footerLabel: 'Currículum',
    headline: 'Perfil profesional',
  },
];

const FONT_FACES = [
  { weight: '400', style: 'normal', file: 'ibm-plex-sans-latin-400-normal.woff2' },
  { weight: '400', style: 'italic', file: 'ibm-plex-sans-latin-400-italic.woff2' },
  { weight: '600', style: 'normal', file: 'ibm-plex-sans-latin-600-normal.woff2' },
  { weight: '700', style: 'normal', file: 'ibm-plex-sans-latin-700-normal.woff2' },
];

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function loadFonts() {
  try {
    const packageRoot = path.dirname(
      require.resolve('@fontsource/ibm-plex-sans/package.json'),
    );
    const faces = [];
    for (const face of FONT_FACES) {
      const file = path.join(packageRoot, 'files', face.file);
      const data = await readFile(file);
      faces.push(
        `@font-face { font-family: 'IBM Plex Sans'; font-style: ${face.style}; font-weight: ${face.weight}; font-display: block; src: url(data:font/woff2;base64,${data.toString('base64')}) format('woff2'); }`,
      );
    }
    return faces.join('\n');
  } catch (error) {
    console.warn(`[cv] Embedded fonts unavailable (${error.message}); using system fonts.`);
    return '';
  }
}

const printCss = `
  @page { size: A4; margin: 14mm 16mm 16mm; }

  * { box-sizing: border-box; }

  html {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  body {
    margin: 0;
    color: #16181d;
    font-family: 'IBM Plex Sans', Arial, Helvetica, sans-serif;
    font-size: 9.2pt;
    line-height: 1.32;
  }

  h1 {
    margin: 0;
    font-size: 23pt;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.01em;
    break-after: avoid;
  }

  h1 + p {
    margin: 5pt 0 0;
    color: #4a4f5a;
    font-size: 8.8pt;
    line-height: 1.5;
  }

  .cv-headline {
    margin: 10pt 0 0;
    color: #2f4a7c;
    font-size: 10.5pt;
    font-weight: 600;
    line-height: 1.4;
  }

  h2 {
    margin: 9pt 0 3.5pt;
    padding-bottom: 3pt;
    border-bottom: 1px solid #b9bec8;
    font-size: 10.5pt;
    font-weight: 700;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    break-after: avoid;
  }

  h3 {
    margin: 7.5pt 0 1pt;
    font-size: 10.2pt;
    font-weight: 700;
    line-height: 1.3;
    break-after: avoid;
  }

  h3 + p {
    margin: 0 0 4pt;
    color: #5b6270;
    font-size: 8.8pt;
  }

  p { margin: 0 0 2.8pt; }

  ul {
    margin: 3pt 0 0;
    padding-left: 14pt;
  }

  li {
    margin: 0 0 1.6pt;
    break-inside: avoid;
  }

  li::marker { color: #2f4a7c; }

  a {
    color: #1f3d70;
    text-decoration: none;
  }

  strong { font-weight: 600; }

  em { font-style: italic; }

  hr { display: none; }
`;

function buildHtml(document, body, fontCss) {
  return `<!doctype html>
<html lang="${document.lang}">
<head>
<meta charset="utf-8">
<title>${document.title}</title>
<meta name="author" content="Juan Manuel Lafuente Araiza">
<meta name="description" content="${document.title}">
<style>
${fontCss}
${printCss}
</style>
</head>
<body>
${body}
</body>
</html>`;
}

function renderMarkdown(markdown) {
  return marked.parse(markdown, { gfm: true, breaks: false });
}

function applyPresentation(html, document) {
  const headlinePattern = new RegExp(
    `<h2>${escapeRegExp(document.headline)}</h2>\\s*<p>([\\s\\S]*?)</p>`,
    'i',
  );
  return html.replace(headlinePattern, '<p class="cv-headline">$1</p>');
}

function footerTemplate(document) {
  return `<div style="width:100%;font-size:7.5px;color:#6b7280;padding:0 16mm;display:flex;justify-content:space-between;font-family:Arial,Helvetica,sans-serif;">
<span>Juan Manuel Lafuente Araiza — ${document.footerLabel}</span>
<span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
</div>`;
}

async function generate(document, fontCss) {
  const sourcePath = path.join(root, document.source);
  const outputPath = path.join(root, document.output);
  const markdown = await readFile(sourcePath, 'utf8');
  const body = applyPresentation(renderMarkdown(markdown), document);
  const html = buildHtml(document, body, fontCss);

  await mkdir(path.dirname(outputPath), { recursive: true });

  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.emulateMedia({ media: 'print' });
    await page.pdf({
      path: outputPath,
      displayHeaderFooter: true,
      headerTemplate: '<div></div>',
      footerTemplate: footerTemplate(document),
      printBackground: true,
      preferCSSPageSize: true,
      tagged: true,
      outline: true,
    });
  } finally {
    await browser.close();
  }

  const { size } = await stat(outputPath);
  console.log(`[cv] ${document.output} (${size} bytes, ${document.locale})`);
  return { document, size };
}

const fontCss = await loadFonts();

try {
  for (const document of documents) {
    await generate(document, fontCss);
  }
} catch (error) {
  console.error('[cv] Failed to generate PDFs.');
  console.error(error.message ?? error);
  console.error(
    'Chromium is required. Install it with: node ./node_modules/.bin/playwright install --with-deps chromium\n' +
      'Or point to an existing browser with PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=$(command -v chromium)',
  );
  process.exit(1);
}
