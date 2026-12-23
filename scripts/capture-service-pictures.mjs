// Pictures for the four services on the homepage, taken from the live examples.
// Usage: start the site, then: node scripts/capture-service-pictures.mjs http://localhost:3000
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const base = process.argv[2] ?? 'http://localhost:3000';
const out = 'public/images/home/';
const paper = '#eaeff6';
const browser = await chromium.launch();

async function shoot(locale, path, prepare, name) {
  const page = await browser.newPage({ viewport: { width: 1360, height: 1000 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await page.goto(`${base}${locale === 'en' ? '/en' : ''}${path}`, { waitUntil: 'networkidle' });
  await prepare(page);
  await page.waitForTimeout(500);
  const card = page.locator('[data-still]');
  const picture = await card.screenshot();
  const size = await sharp(picture).metadata();
  // The card sits on the pale surface with its lower end cut off, so the text stays readable at thumbnail size.
  const width = 1040;
  const scaled = await sharp(picture).resize({ width }).toBuffer();
  const height = Math.round(size.height * width / size.width);
  const top = 100, visible = Math.min(height, 960 - top);
  await sharp({ create: { width: 1280, height: 960, channels: 3, background: paper } })
    .composite([{ input: await sharp(scaled).extract({ left: 0, top: 0, width, height: visible }).toBuffer(), left: 120, top }])
    .webp({ quality: 84 }).toFile(`${out}service-${name}-${locale}.webp`);
  await page.close();
}

await Promise.all(['de', 'en'].flatMap(locale => [
  shoot(locale, '/presence', async page => { await page.locator('[data-state="after"]').waitFor(); }, 'presence'),
  shoot(locale, '/automation', async page => { await page.locator('[data-still] button').click(); }, 'automation'),
  (async () => sharp({ create: { width: 960, height: 720, channels: 3, background: paper } })
      .composite([{ input: await sharp(`public/images/nfc/karte-${locale}.webp`).resize({ height: 760 }).extract({ left: 0, top: 20, width: 760, height: 720 }).toBuffer(), left: 100, top: 0 }])
      .webp({ quality: 86 }).toFile(`${out}service-reviews-${locale}.webp`))(),
]));
await sharp('public/images/projects/schreinerei-retina.webp').resize(960, 720, { fit: 'cover', position: 'top' }).webp({ quality: 84 }).toFile(`${out}service-websites.webp`);
await browser.close();
