import { expect, test, type Locator, type Page } from '@playwright/test';
import { waitForHydration } from './support';

// The journeys that matter for a visitor of the site as rebuilt in December 2026.

const drafts = async (page: Page, scope: string) => {
  const links = page.locator(scope);
  const mail = new URL((await links.locator('a[href^="mailto:"]').first().getAttribute('href'))!).searchParams.get('body');
  const whatsapp = new URL((await links.locator('a[href*="wa.me"]').first().getAttribute('href'))!).searchParams.get('text');
  expect(mail).toBe(whatsapp);
  return mail ?? '';
};

/** Number of different tones along one row of a canvas: 1 means it is still empty. */
const inked = (canvas: Locator, at = .5) => canvas.evaluate((element: HTMLCanvasElement, at) => {
  const row = element.getContext('2d')!.getImageData(0, Math.round(element.height * at), element.width, 1).data;
  return new Set(Array.from({ length: element.width }, (_, x) => row.slice(x * 4, x * 4 + 4).join())).size;
}, at);

for (const [prefix, words] of [
  ['', { set: 'Set mit Logo', review: 'Anfrage prüfen', change: 'Auswahl ändern', group: 'Anfrage weitergeben', copy: 'Anfragetext kopieren', after: 'Nachher', before: 'Vorher', confirm: 'Termin bestätigen', card: 'Diese Karte anfragen' }],
  ['/en', { set: 'Set with logo', review: 'Review your enquiry', change: 'Change selection', group: 'Continue with your enquiry', copy: 'Copy enquiry text', after: 'After', before: 'Before', confirm: 'Confirm appointment', card: 'Enquire about this card' }],
] as const) {
  const name = prefix || 'de';

  test(`${name}: a set arrives in the contact form and in both drafts`, async ({ page }) => {
    await page.goto(`${prefix}/reviews`);
    await page.locator('#sets a[href$="&set=set-logo"]').click();
    await expect(page).toHaveURL(/service=reviews&set=set-logo/, { timeout: 20_000 });
    await expect(page.locator('#contact-set')).toHaveValue('set-logo');
    await page.locator('#contact-brief').fill('Grüezi – Café & Bar\nZweite Zeile');
    const text = await drafts(page, `[role=group][aria-label="${words.group}"]`);
    expect(text).toContain('149');
    expect(text).toContain('Grüezi – Café & Bar\nZweite Zeile');
    expect(page.url()).not.toContain('Gr');
    expect(await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }))).not.toContain('Zweite');
  });

  test(`${name}: a single card goes from the catalogue to a checked enquiry`, async ({ page }) => {
    await page.goto(`${prefix}/reviews`);
    await waitForHydration(page);
    await page.locator('[data-product-card] a[href*="model="]').first().click();
    await expect(page.getByTestId('inquiry-model')).toBeVisible();
    await expect(page.locator('[name=size]')).toBeFocused();
    await page.locator('[name=size]').selectOption('100');
    await page.locator('[name=quantity]').click();
    await page.keyboard.type('3');
    await expect(page.locator('[name=quantity]')).toHaveValue('3');
    await expect(page.getByTestId('inquiry-total')).toContainText('CHF 100');
    await page.locator('[name=businessName]').fill('Café Muster');
    await page.getByRole('button', { name: words.review, exact: true }).click();
    const text = await drafts(page, '[data-inquiry-summary]');
    expect(text).toContain('Café Muster');
    expect(text).toContain('CHF 100');
    expect(page.url()).not.toContain('Muster');
  });

  test(`${name}: the card tried in 3D keeps its name in the enquiry`, async ({ page }) => {
    await page.goto(`${prefix}/reviews`);
    await waitForHydration(page);
    await page.locator('#card-name').fill('Bäckerei Muster');
    await page.getByRole('link', { name: new RegExp(words.card) }).click();
    await expect(page.locator('[name=businessName]')).toHaveValue('Bäckerei Muster');
    await expect(page.locator('#inquiry')).toBeInViewport();
  });

  test(`${name}: the live examples answer to a tap`, async ({ page }) => {
    await page.goto(`${prefix}/presence`);
    await waitForHydration(page);
    // Before and after stand side by side, so nobody has to find a switch first.
    for (const state of [words.before, words.after]) await expect(page.locator('#example').getByRole('heading', { name: state, exact: true })).toBeVisible();
    const photo = page.locator('#example img[sizes]');
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
    // The last step of the card story shows what the card can open.
    await page.goto(`${prefix}/reviews`);
    await waitForHydration(page);
    const endings = page.locator('#how-it-works [role=group] button');
    await endings.first().scrollIntoViewIfNeeded();
    await expect(endings.first()).toHaveAttribute('aria-pressed', 'true');
    const canvas = page.locator('#how-it-works canvas');
    await expect.poll(() => inked(canvas), { timeout: 15_000 }).toBeGreaterThan(20);
    const first = await canvas.evaluate((element: HTMLCanvasElement) => element.toDataURL());
    await endings.nth(1).click();
    await expect(endings.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(async () => (await canvas.evaluate((element: HTMLCanvasElement) => element.toDataURL())) === first).toBe(false);
    await page.goto(`${prefix}/automation`);
    await waitForHydration(page);
    const flow = page.locator('[data-still=automation]');
    await flow.getByRole('button', { name: words.confirm }).click();
    await expect(flow.locator('li[data-done=true]')).toHaveCount(3, { timeout: 8000 });
  });
}

test('direct contact works without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${baseURL}/contact`);
  for (const href of ['tel:', 'mailto:', 'https://wa.me/']) await expect(page.locator(`main a[href^="${href}"]`).first()).toBeVisible();
  await expect(page.locator('#contact-brief')).toBeHidden();
  await context.close();
});

test('without WebGL and with reduced motion the card page shows pictures instead', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      return type.startsWith('webgl') ? null : (original as (...args: unknown[]) => unknown).call(this, type, ...rest);
    } as typeof original;
  });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/reviews');
  await expect(page.locator('main img[src*="titel-de"]').first()).toBeVisible();
  await page.locator('#how-it-works').scrollIntoViewIfNeeded();
  await expect.poll(() => inked(page.locator('#how-it-works canvas')), { timeout: 15_000 }).toBeGreaterThan(20);
  await page.locator('#card-name').scrollIntoViewIfNeeded();
  await expect.poll(() => inked(page.locator('#design canvas').last(), .6)).toBeGreaterThan(5);
  expect(errors).toEqual([]);
});

test('no page asks another provider for anything', async ({ page, baseURL }) => {
  const foreign = new Set<string>();
  page.on('request', request => { if (/^https?:/.test(request.url()) && !request.url().startsWith(baseURL!)) foreign.add(new URL(request.url()).host); });
  for (const path of ['/', '/reviews', '/presence', '/automation', '/work', '/contact']) await page.goto(path, { waitUntil: 'networkidle' });
  expect([...foreign].filter(host => !/^va\.vercel-scripts\.com$|vercel-insights\.com$/.test(host))).toEqual([]);
});

test('the phone shortcut appears after the opening and leaves before the footer', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await waitForHydration(page);
  const bar = page.locator('main [data-visible]');
  await expect(bar).toHaveAttribute('data-visible', 'false');
  await page.locator('#services').scrollIntoViewIfNeeded();
  await page.evaluate(() => scrollBy({ top: 900, behavior: 'instant' }));
  await expect(bar).toHaveAttribute('data-visible', 'true');
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect(bar).toHaveAttribute('data-visible', 'false');
});

test('the enquiry endpoint refuses foreign and malformed requests', async ({ request, baseURL }) => {
  const send = (headers: Record<string, string>) => request.post('/api/anfrage', { headers, data: '{}' });
  // 503 without a mailbox, otherwise the origin check answers first.
  expect([403, 503]).toContain((await send({ origin: 'https://example.com', 'content-type': 'application/json' })).status());
  expect([400, 503]).toContain((await send({ origin: baseURL!, 'content-type': 'application/json' })).status());
});
