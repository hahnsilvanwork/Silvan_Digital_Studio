import assert from 'node:assert/strict';
import test from 'node:test';
import { featuredMenu, formatPrice, menuSections } from '../app/data/menu.ts';

test('every homepage specialty retains the same name, description and price on the full menu', () => {
  const fullMenu = menuSections.flatMap((section) => section.items);
  assert.equal(featuredMenu.length, 6);
  for (const item of featuredMenu) assert.ok(fullMenu.includes(item), item.name);
  assert.equal(featuredMenu.find((item) => item.name === 'Gipfeli').price, '2.50');
  assert.equal(featuredMenu.find((item) => item.name === 'Sauerteigbrot').price, '5.80');
  assert.match(fullMenu.find((item) => item.name === 'Frühstückskorb für zwei').desc, /Früchte der Saison/);
  assert.equal(fullMenu.length, 22);
});

test('all prices share one spelling', () => {
  assert.equal(formatPrice('4.50'), 'CHF 4.50');
  assert.equal(formatPrice('ab 55.00'), 'ab CHF 55.00');
  assert.equal(formatPrice('auf Anfrage'), 'auf Anfrage');
  for (const { price } of menuSections.flatMap((section) => section.items)) assert.match(formatPrice(price), /^(ab )?CHF \d+\.\d{2}$|^auf Anfrage$/);
});
