import { expect, test } from '@playwright/test';

test('each rating set is carried into both unsent contact drafts', async ({ page }) => {
  for (const [route, id, label, price] of [
    ['/reviews', 'set-logo', 'Set mit Logo', 149],
    ['/reviews', 'set-plus', 'Set Plus', 349],
    ['/en/reviews', 'set-start', 'Set Start', 89],
  ] as const) {
    await page.goto(route);
    await page.locator('#sets').locator('a[href$="&set=' + id + '"]').click();
    await expect(page).toHaveURL(new RegExp('service=reviews&set=' + id));
    const group = page.getByRole('group', { name: route.startsWith('/en') ? /direct contact/i : /direktkontakt/i });
    const email = group.locator('a[href^="mailto:"]');
    const whatsapp = group.locator('a[href*="wa.me"]');
    for (const link of [email, whatsapp]) {
      await expect.poll(async () => decodeURIComponent(await link.getAttribute('href') ?? '')).toContain(label + ' (CHF ' + price);
    }
  }
});

test('prices and neutral review wording are visible', async ({ page }) => {
  for (const [home, reviews, title, cardPrice, chipPrice] of [
    ['/', '/reviews', 'NFC- und QR-Bewertungskarten ab CHF 29', 'Karten ab CHF 29', 'NFC-Klebechips ab CHF 15'],
    ['/en', '/en/reviews', 'NFC and QR Review Cards from CHF 29', 'Cards from CHF 29', 'NFC stickers from CHF 15'],
  ] as const) {
    await page.goto(home);
    const card = page.getByRole('link', { name: /NFC- und QR-Karten: Karten ansehen|NFC and QR cards: View the cards/i });
    await expect(card).toBeVisible();
    await expect(card).toContainText(cardPrice);
    await expect(card).toContainText(chipPrice);
    await page.goto(reviews);
    await expect(page).toHaveTitle(new RegExp(title));
  }
  await page.goto('/ratgeber/google-bewertungslink-erstellen');
  await expect(page.getByText(/Wenn Sie m\u00f6chten, teilen Sie Ihre Erfahrung auf Google/)).toBeVisible();
  await expect(page.getByText(/Waren Sie zufrieden|gerade zufrieden/)).toHaveCount(0);
});

