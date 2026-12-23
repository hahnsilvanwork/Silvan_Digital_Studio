// Checks every page of the example websites: overflow, broken images, console errors, accessibility, small targets.
// node scripts/check-demos.mjs <base url> [slug] [chromium|webkit]
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import playwright from '@playwright/test';
const require = createRequire(import.meta.url);
const axe = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
const [base = 'http://127.0.0.1:3100', only, engine = 'chromium'] = process.argv.slice(2);
const pages = {
  cafe: ['/', '/speisekarte/', '/ueber-uns/', '/kontakt/'],
  salon: ['/', '/leistungen/', '/ueber-uns/', '/kontakt/'],
  schreinerei: ['/', '/leistungen/', '/holz/', '/planer/'],
  spurwerk: ['/', '/velos/', '/velos/petrol/', '/velos/rennvelo/', '/velos/himmel/', '/anmelden/'],
};
const browser = await playwright[engine].launch();
let bad = 0, count = 0;
await Promise.all(Object.keys(pages).filter(slug => !only || slug === only).map(async slug => {
  for (const width of [320, 375, 402, 768, 1360, 1920]) {
    const page = await browser.newPage({ viewport: { width, height: width < 700 ? 660 : 850 }, reducedMotion: 'reduce' });
    const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    page.on('response', r => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    for (const route of pages[slug]) {
      errors.length = 0; await page.goto(`${base}/demos/${slug}${route}`, { waitUntil: 'load' });
      const found = await page.evaluate(async source => {
        await document.fonts.ready; const out = [];
        await Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.decode().catch(() => out.push('image ' + i.src)); }));
        if (document.documentElement.scrollWidth > innerWidth + 1) out.push('overflow ' + document.documentElement.scrollWidth);
        if (document.querySelectorAll('h1').length !== 1) out.push('h1 count');
        if (!/noindex/.test(document.querySelector('meta[name=robots]')?.content ?? '')) out.push('robots');
        for (const e of document.querySelectorAll('a,button,select,summary,input:not([type=checkbox]):not([type=radio])')) { const r = e.getBoundingClientRect(); if (r.width && r.height && r.height < 24) out.push('small ' + e.textContent.trim().slice(0, 30)); }
        for (const e of document.querySelectorAll('p,li,a,dd,dt,label,small')) if (e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 13) out.push('font ' + e.textContent.trim().slice(0, 30));
        (0, eval)(source); const r = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] });
        return [...out, ...r.violations.map(v => `axe ${v.id}: ${v.nodes.slice(0, 2).map(n => n.target).join(' | ')}`)];
      }, axe);
      count++; for (const item of new Set([...found, ...errors])) { bad++; console.log(slug, width, route, item); }
    }
    await page.close();
  }
}));
await browser.close(); console.log(`${engine}: ${count} page checks, ${bad} findings`); process.exitCode = bad ? 1 : 0;
