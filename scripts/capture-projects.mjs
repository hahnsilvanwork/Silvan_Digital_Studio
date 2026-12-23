// All pictures of the example websites come from here: npm run demos:screenshots [slug …]
// Reads the local builds, never submits a form.
import { createServer } from 'node:http';
import { readFile, stat, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium, expect } from '@playwright/test';
import sharp from 'sharp';
import { demoProjects } from './demos.config.mjs';

const SPURWERK = process.env.SPURWERK_DIST ?? 'C:/Users/StartKlar/Documents/Websites/spurwerk-veloatelier/dist';
const roots = Object.fromEntries(demoProjects.map(demo => [`/demos/${demo.slug}`, path.resolve(demo.source, demo.output)]));
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', avif: 'image/avif', jpg: 'image/jpeg', png: 'image/png', woff2: 'font/woff2', txt: 'text/plain' };
const server = createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  const prefix = Object.keys(roots).find(item => pathname.startsWith(item));
  let file = path.join(prefix ? roots[prefix] : SPURWERK, prefix ? pathname.slice(prefix.length) : pathname);
  try {
    if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
    response.writeHead(200, { 'content-type': types[path.extname(file).slice(1)] ?? 'application/octet-stream' }).end(await readFile(file));
  } catch { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const host = `http://127.0.0.1:${server.address().port}`;

/** A day the example shops are open, three weeks ahead. */
const day = new Date(Date.now() + 21 * 864e5);
while (day.getDay() !== 4) day.setDate(day.getDate() + 1);
const date = day.toISOString().slice(0, 10);
const pick = (page, selector) => page.locator(selector).evaluate(select => { const options = [...select.options].filter(option => option.value && !option.disabled); return options[Math.min(3, options.length - 1)].value; }).then(value => page.locator(selector).selectOption(value));

const flows = {
  'schreinerei': { start: '/#planer', async run(page, base) {
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    await page.locator('#planer').scrollIntoViewIfNeeded();
    await page.locator('#planer canvas').waitFor();
    await page.waitForTimeout(2500);
    await page.locator('#planer').evaluate(element => scrollTo({ top: element.getBoundingClientRect().top + scrollY + 40, behavior: 'instant' }));
    await page.waitForTimeout(1200);
  } },
  'cafe-vogel': { async run(page, base) {
    await page.goto(`${base}/kontakt/`, { waitUntil: 'networkidle' });
    await page.locator('#persons').selectOption({ index: 2 });
    await page.locator('#date').fill(date);
    await pick(page, '#time');
  } },
  'salon-lumiere': { async run(page, base) {
    await page.goto(`${base}/leistungen/`, { waitUntil: 'networkidle' });
    await page.locator('a.price-row').nth(3).click();
    await page.locator('#desiredDate').fill(date);
    await pick(page, '#desiredTime');
  } },
  'spurwerk': { async run(page, base) {
    await page.goto(`${base}/velos/`, { waitUntil: 'networkidle' });
    await page.locator('#gravel').getByRole('link', { name: 'Probefahrt anfragen', exact: true }).click();
    await expect(page.locator('#category')).toHaveValue('gravel');
  } },
};

const requested = process.argv.slice(2);
const output = 'public/images/projects/evidence';
await mkdir(output, { recursive: true });
const manifest = JSON.parse(await readFile(`${output}/manifest.json`, 'utf8').catch(() => '[]')).filter(item => flows[item.project]);
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

async function settle(page) {
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(image => { image.loading = 'eager'; return image.decode().catch(() => {}); })); });
  await page.waitForTimeout(900);
  const state = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth + 1, broken: [...document.images].filter(image => image.getClientRects().length && !image.naturalWidth).map(image => image.src) }));
  expect(state).toEqual({ overflow: false, broken: [] });
}

async function capture(slug) {
  const demo = demoProjects.find(item => item.name === slug);
  const base = demo ? `${host}/demos/${demo.slug}` : host;
  const open = async (width, height, scale) => {
    // Early afternoon, so the café is open and the picture always looks the same.
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: 'reduce', locale: 'de-CH', timezoneId: 'Europe/Zurich' });
    const page = await context.newPage();
    await page.clock.setFixedTime(new Date('2026-12-22T14:30:00+01:00'));
    return page;
  };
  const write = async (page, options, file, quality, resize) => {
    let image = sharp(await page.screenshot(options));
    if (resize) image = image.resize({ width: resize });
    const { width, height } = await image.webp({ quality, effort: 5 }).toFile(file);
    console.log(path.basename(file), width, height);
    return { width, height };
  };
  const desktop = await open(1440, 1000, 2);
  await desktop.goto(`${base}/`, { waitUntil: 'networkidle' });
  await settle(desktop);
  await write(desktop, {}, `public/images/projects/${slug}-retina.webp`, 88);
  await desktop.context().close();

  if (slug === 'schreinerei' || slug === 'cafe-vogel') {
    const scroll = await open(1440, 1000, 1);
    await scroll.goto(`${base}/`, { waitUntil: 'networkidle' });
    for (let y = 0; y < await scroll.evaluate(() => document.body.scrollHeight); y += 700) { await scroll.evaluate(top => scrollTo({ top, behavior: 'instant' }), y); await scroll.waitForTimeout(350); }
    await scroll.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await settle(scroll);
    const height = Math.min(4600, await scroll.evaluate(() => document.body.scrollHeight));
    await write(scroll, { fullPage: true, clip: { x: 0, y: 0, width: 1440, height } }, `public/images/home/${slug}-scroll.webp`, 82, 960);
    await scroll.context().close();
  }

  const record = (kind, size) => {
    const index = manifest.findIndex(item => item.project === slug && item.kind === kind);
    const entry = { project: slug, kind, locale: 'de', src: `/images/projects/evidence/${slug}-${kind}-de.webp`, ...size, sourceUrl: `https://${demo?.project ?? 'silvan-demo-spurwerk'}.vercel.app/` };
    if (index < 0) manifest.push(entry); else manifest[index] = entry;
  };
  const phone = await open(390, 780, 2);
  await phone.goto(`${base}/`, { waitUntil: 'networkidle' });
  await settle(phone);
  record('mobile', await write(phone, {}, `${output}/${slug}-mobile-de.webp`, 84));
  await phone.context().close();

  const flow = await open(1100, 860, 1.5);
  await flow.route('**/*', route => ['GET', 'HEAD'].includes(route.request().method()) ? route.continue() : route.abort());
  await flows[slug].run(flow, base);
  if (slug !== 'schreinerei') await flow.locator('form').first().evaluate(form => scrollTo({ top: Math.max(0, form.getBoundingClientRect().top + scrollY - 190), behavior: 'instant' }));
  await flow.evaluate(() => document.activeElement?.blur());
  await settle(flow);
  record('workflow', await write(flow, {}, `${output}/${slug}-workflow-de.webp`, 84));
  await flow.context().close();
}

try {
  const results = await Promise.allSettled(Object.keys(flows).filter(slug => !requested.length || requested.includes(slug)).map(capture));
  for (const result of results) if (result.status === 'rejected') { console.error(result.reason); process.exitCode = 1; }
  manifest.sort((a, b) => a.project.localeCompare(b.project) || a.kind.localeCompare(b.kind));
  await writeFile(`${output}/manifest.json`, `${JSON.stringify(manifest, null, 2)}\n`);
} finally { await browser.close(); server.close(); }
