// Pictures shown when a page is shared in WhatsApp, LinkedIn and so on.
// Usage: start the site, then: node scripts/render-share-images.mjs http://localhost:3000
import { mkdir, readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const base = process.argv[2] ?? 'http://localhost:3000';
const out = 'public/images/teilen/';
await mkdir(out, { recursive: true });
const pages = {
  start: ['/', 'start-$'], websites: ['/websites', 'service-website'], presence: ['/presence', 'service-presence-$'],
  reviews: ['/reviews', 'service-reviews-$'], automation: ['/automation', 'service-automation-$'], work: ['/work', 'service-website'], prices: ['/prices', 'service-website'],
  about: ['/about', 'portrait'], contact: ['/contact', 'portrait'],
  furttal: ['/webdesign-furttal', 'start-$', 'de'], ratgeber: ['/ratgeber/google-bewertungslink-erstellen', 'service-reviews-$', 'de'],
};
const data = async file => `data:image/png;base64,${(await sharp(await readFile(file)).png().toBuffer()).toString('base64')}`;
const browser = await chromium.launch();
await Promise.all(['de', 'en'].map(async locale => {
  // Without page scripts nothing can redraw over the card.
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, javaScriptEnabled: false });
  const logo = await data('public/images/brand/silvan-logo-white.svg').catch(() => null);
  for (const [name, [path, picture, only]] of Object.entries(pages)) {
    if (only && only !== locale) continue;
    await page.goto(`${base}${locale === 'en' ? `/en${path === '/' ? '' : path}` : path}`, { waitUntil: 'domcontentloaded' });
    const image = await data(picture === 'portrait' ? 'public/images/portrait/portrait.webp' : `public/images/home/${picture.replace('$', locale)}.webp`);
    // Same document, so the card uses the site's own typeface.
    await page.evaluate(({ image, logo, position }) => {
      const title = document.querySelector('h1').innerText.replace(/\n+/g, ' ');
      const brand = logo ? `<img src="${logo}" style="height:58px;width:auto;display:block">` : document.querySelector('footer svg, footer img')?.outerHTML ?? '';
      document.body.innerHTML = `<div style="position:fixed;inset:0;z-index:99;display:grid;grid-template-columns:1fr 470px;background:#0b203d;color:#fff"><div style="padding:64px 44px 60px 64px;display:flex;flex-direction:column;justify-content:space-between"><div>${brand}</div><p style="margin:0;font-size:${title.length > 44 ? 56 : 64}px;line-height:1.04;font-weight:700;letter-spacing:-.04em;text-wrap:balance;max-width:none">${title}</p><p style="margin:0;font-size:27px;color:#c7d3e7">silvandigital.ch</p></div><img src="${image}" style="width:470px;height:630px;object-fit:cover;object-position:${position}"></div>`;
    }, { image, logo, position: { 'start-$': '40% 50%', 'service-website': '30% 50%', 'service-reviews-$': '35% 50%', 'service-presence-$': '38% 50%', 'service-automation-$': '55% 50%' }[picture] ?? 'center' });
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(item => item.decode())]));
    await sharp(await page.screenshot()).jpeg({ quality: 86, mozjpeg: true }).toFile(`${out}${name}-${locale}.jpg`);
  }
}));
await browser.close();
