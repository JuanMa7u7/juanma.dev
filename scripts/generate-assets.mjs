import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const ogSource = path.join(root, 'src/assets/og/juanma-og.svg');
const faviconSource = path.join(root, 'public/favicon.svg');

const ogSvg = await readFile(ogSource);
await sharp(ogSvg, { density: 96 })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, 'public/og/juanma-og.png'));

const ogEsSource = path.join(root, 'src/assets/og/juanma-og-es.svg');
const ogEsSvg = await readFile(ogEsSource);
await sharp(ogEsSvg, { density: 96 })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, 'public/og/juanma-og-es.png'));

const faviconSvg = await readFile(faviconSource);
await sharp(faviconSvg, { density: 96 })
  .resize(180, 180)
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, 'public/apple-touch-icon.png'));

console.log('Generated public/og/juanma-og.png and public/apple-touch-icon.png');
