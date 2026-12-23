/** Turns the rendered pictures into the files the website uses.
 *  node scripts/product-images/convert.mjs <folder with out/, st-de/, st-en/> [stills|story] */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const [source, only] = process.argv.slice(2);
const target = 'public/images/';
const jobs = [];
const still = (from, to, width, quality = 86) => jobs.push(async () => {
  if (!existsSync(`${source}/out/${from}.png`)) { console.warn('fehlt', from); return; }
  await sharp(`${source}/out/${from}.png`).resize(width).webp({ quality, effort: 5 }).toFile(`${target}${to}.webp`);
});
if (only !== 'story') {
  for (const l of ['de', 'en']) {
    still(`hero-${l}`, `home/start-${l}`, 2000);
    still(`google-${l}`, `home/google-${l}`, 1600);
    still(`auto-${l}`, `home/service-automation-${l}`, 1200);
    still(`google-${l}`, `home/service-presence-${l}`, 1200);
    still(`tap-${l}`, `home/service-reviews-${l}`, 1200);
    still(`nfc-${l}`, `nfc/titel-${l}`, 2000);
    still(`range-${l}`, `nfc/auswahl-${l}`, 1600);
    for (const set of ['start', 'logo', 'plus']) still(`set_${set}-${l}`, `nfc/set-${set}-${l}`, 1600);
    for (const name of ['vogel', 'lumiere', 'spurwerk', 'holzrain', 'wlan', 'insta']) still(`d_${name}-${l}`, `nfc/beispiel-${name}-${l}`, 1200, 84);
  }
  still('web-de', 'home/service-website', 1200);
  still('web-de', 'home/websites', 1600);
  still('top-de', 'nfc/tisch', 1800, 80);
  still('dorf-de', 'eigene/dorfkarte-geraete', 1800, 88);
  still('rival-de', 'eigene/rival-geraete', 1800, 88);
}
if (only !== 'stills') for (const l of ['de', 'en']) {
  for (const [name, width] of [['gross', 1100], ['klein', 640]]) {
    const folder = `${target}nfc/ablauf/${l}/${name}/`;
    mkdirSync(folder, { recursive: true });
    const frames = [...Array.from({ length: 109 }, (_, i) => [`f${String(i).padStart(3, '0')}`, String(i).padStart(3, '0')]), ['e-menu', 'menu'], ['e-book', 'book']];
    for (const [from, to] of frames) jobs.push(async () => {
      const file = `${source}/st-${l}/${from}.png`;
      if (existsSync(file)) await sharp(file).flatten({ background: '#f2f5f9' }).resize(width).webp({ quality: 80, effort: 5 }).toFile(`${folder}${to}.webp`);
    });
  }
  const labels = `${source}/st-de/labels.json`;
  if (l === 'de' && existsSync(labels)) writeFileSync('src/content/card-story-labels.json', `${JSON.stringify(JSON.parse(readFileSync(labels, 'utf8')))}\n`);
}
let next = 0;
await Promise.all(Array.from({ length: 6 }, async () => { while (next < jobs.length) await jobs[next++](); }));
