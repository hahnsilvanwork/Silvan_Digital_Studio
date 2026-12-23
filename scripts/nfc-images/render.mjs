// Renders the still pictures of the NFC page from the same code as the live 3D card.
// node scripts/nfc-images/render.mjs [output directory]
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const output = resolve(process.argv[2] ?? 'public/images/nfc');
await mkdir(output, { recursive: true });
const { outputFiles } = await build({ entryPoints: ['scripts/nfc-images/scenes.ts'], bundle: true, write: false, format: 'iife', minify: true });
// The site font as next/font stored it at the last build.
const media = '.next/static/media';
const css = await Promise.all((await readdir('.next/static', { recursive: true })).filter(f => f.endsWith('.css')).map(f => readFile(`.next/static/${f}`, 'utf8')));
const face = css.join('').match(/@font-face\{font-family:Geist;[^}]*?url\(([^)]+\.woff2)\)[^}]*?unicode-range:U\+\?\?/);
if (!face) throw new Error('Run "next build" first: the Geist font file is missing.');
const font = (await readFile(`${media}/${face[1].split('/').pop()}`)).toString('base64');
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1300, height: 1300 }, deviceScaleFactor: 2 });
page.on('pageerror', error => { throw error; });
await page.setContent(`<style>@font-face{font-family:Geist;src:url(data:font/woff2;base64,${font});font-weight:100 900}:root{--font-geist-sans:Geist}body{margin:0;background:transparent}#b{position:relative}canvas{display:block;width:100%;height:100%}</style><p style="font:600 20px Geist">x</p><div id="b"></div>`);
await page.addScriptTag({ content: outputFiles[0].text });
await page.evaluate(() => Promise.all([400, 500, 600, 700].map(w => document.fonts.load(`${w} 20px Geist`))));
const shots = [];
for (const locale of ['de', 'en']) {
  const name = locale === 'de' ? 'Ihr Firmenname' : 'Your business';
  shots.push({ file: `karte-${locale}`, w: 620, h: 583, stage: { mode: 'tilt', locale, name } });
  for (let i = 0; i < 4; i++) shots.push({ file: `ablauf-${locale}-${i + 1}`, w: 700, h: 700, stage: { mode: 'story', locale, name, p: i } });
  for (const id of ['start', 'logo', 'plus', 'range']) shots.push({ file: `set-${id}-${locale}`, w: 720, h: 540, set: id, locale });
}
for (const shot of shots) {
  await page.evaluate(async s => {
    const box = document.getElementById('b'); box.innerHTML = '<canvas></canvas>'; box.style.width = `${s.w}px`; box.style.height = `${s.h}px`;
    const canvas = box.firstChild;
    if (s.set) window.renderSet(canvas, s.set, s.locale, s.w, s.h);
    else { window.stage?.dispose(); window.stage = new window.CardStage(canvas, { mode: s.stage.mode, reducedMotion: true, design: { locale: s.stage.locale, colour: 'black', shape: 'round', name: s.stage.name } }); if (s.stage.p !== undefined) window.stage.setProgress(s.stage.p); }
    await new Promise(done => setTimeout(done, 350));
  }, shot);
  const png = await page.locator('#b').screenshot({ omitBackground: true });
  await writeFile(`${output}/${shot.file}.webp`, await sharp(png).webp({ quality: 88, alphaQuality: 92 }).toBuffer());
}
await browser.close();
console.log(`${shots.length} pictures in ${output}`);
