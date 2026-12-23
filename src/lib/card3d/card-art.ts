/** Draws the printed front of a card as sharp vector art on a canvas. */
import type { Locale } from '../../content/types';

export const cardColours = ['black', 'white', 'navy', 'green', 'wine', 'orange', 'sky', 'rose'] as const;
export type CardColour = (typeof cardColours)[number];
export const cardShapes = ['round', 'square'] as const;
export type CardShape = (typeof cardShapes)[number];

export const cardPurposes = ['review', 'menu', 'booking', 'wifi'] as const;
export type CardPurpose = (typeof cardPurposes)[number];

export interface CardDesign {
  readonly locale: Locale;
  readonly colour: CardColour;
  readonly shape: CardShape;
  readonly purpose: CardPurpose;
  readonly name: string;
  readonly logo?: CanvasImageSource & { readonly width: number; readonly height: number };
}

export const NAME_LIMIT = 28;
export const palette: Record<CardColour, { readonly paper: string; readonly ink: string; readonly quiet: string; readonly star: string; readonly edge: string }> = {
  black: { paper: '#101114', ink: '#ffffff', quiet: '#c4c7ce', star: '#f7b500', edge: '#1b1d21' },
  white: { paper: '#fbfbfc', ink: '#14171d', quiet: '#4b5261', star: '#f2a900', edge: '#eef0f3' },
  navy: { paper: '#0c2246', ink: '#ffffff', quiet: '#c9d4e5', star: '#f7b500', edge: '#173059' },
  green: { paper: '#173f34', ink: '#ffffff', quiet: '#cfe0d8', star: '#f7b500', edge: '#21503f' },
  wine: { paper: '#5a1626', ink: '#fdf3f0', quiet: '#e6cbd0', star: '#f7b500', edge: '#6d2033' },
  orange: { paper: '#f5821f', ink: '#1b1408', quiet: '#4a2c08', star: '#1b1408', edge: '#e07312' },
  sky: { paper: '#cfdde5', ink: '#12303f', quiet: '#3d5664', star: '#12303f', edge: '#bccdd7' },
  rose: { paper: '#eccfc9', ink: '#5a1626', quiet: '#7c4450', star: '#5a1626', edge: '#ddbdb6' },
};

/** QR code for https://silvandigital.ch (version 2, level M). It really scans. */
const QR = '1111111010011010001111111,1000001010000110101000001,1011101011011110001011101,1011101001011100101011101,1011101010010000101011101,1000001000010010001000001,1111111010101010101111111,0000000001110110000000000,1001111111010010110010111,0001010100000011000111110,1110111111100011010101001,1011010110010010001001111,0000001010000001101000001,1010100000101011100010010,1101111010000111110011111,1010100110001011001101101,1010101111111110111110110,0000000011010100100010110,1111111010101000101010001,1000001010110111100010001,1011101010011011111110000,1011101010001011111000011,1011101000111111000011111,1000001000111010001110111,1111111010101000110001001'.split(',');

type Ctx = CanvasRenderingContext2D;

export function siteFont(): string {
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-geist-sans').trim();
  return family || 'Arial, sans-serif';
}

export function star(c: Ctx, x: number, y: number, r: number) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? r * 0.43 : r;
    c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
  }
  c.closePath();
}

/** The four-colour G, drawn on a 48 unit grid. */
export function googleMark(c: Ctx, x: number, y: number, size: number) {
  c.save();
  c.translate(x, y);
  c.scale(size / 48, size / 48);
  const parts: readonly [string, string][] = [
    ['#EA4335', 'M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z'],
    ['#4285F4', 'M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z'],
    ['#FBBC05', 'M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z'],
    ['#34A853', 'M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z'],
  ];
  for (const [fill, d] of parts) { c.fillStyle = fill; c.fill(new Path2D(d)); }
  c.restore();
}

/** Phone held against the card, with three radio arcs. */
export function tapSymbol(c: Ctx, x: number, y: number, s: number, ink: string) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = ink;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.lineWidth = s * 0.05;
  c.save();
  c.translate(s * 0.17, s * 0.06);
  c.rotate(0.3);
  c.beginPath();
  c.roundRect(-s * 0.2, -s * 0.37, s * 0.4, s * 0.74, s * 0.075);
  c.stroke();
  c.beginPath();
  c.moveTo(-s * 0.05, s * 0.27);
  c.lineTo(s * 0.05, s * 0.27);
  c.stroke();
  c.restore();
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.arc(-s * 0.02, -s * 0.1, s * (0.24 + i * 0.12), Math.PI * 0.93, Math.PI * 1.27);
    c.stroke();
  }
  c.restore();
}

export function qrCode(c: Ctx, x: number, y: number, size: number) {
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.roundRect(x, y, size, size, size * 0.05);
  c.fill();
  const quiet = size * 0.075;
  const m = (size - quiet * 2) / QR.length;
  c.fillStyle = '#0b0d12';
  QR.forEach((row, r) => [...row].forEach((bit, i) => { if (bit === '1') c.fillRect(x + quiet + i * m, y + quiet + r * m, m + 0.6, m + 0.6); }));
}

function fitText(c: Ctx, text: string, font: string, weight: number, max: number, width: number, min: number) {
  let size = max;
  do { c.font = `${weight} ${size}px ${font}`; if (c.measureText(text).width <= width) break; size -= 4; } while (size > min);
  return size;
}

const wording = {
  review: { de: ['Wie war es bei uns?', 'Bewerten Sie uns auf Google'], en: ['How did we do?', 'Review us on Google'] },
  menu: { de: ['Speisekarte'], en: ['Menu'] },
  booking: { de: ['Termin buchen'], en: ['Book a visit'] },
  wifi: { de: ['WLAN für Gäste'], en: ['Guest Wi-Fi'] },
} as const satisfies Record<CardPurpose, Record<Locale, readonly string[]>>;

/** Each purpose starts in a colour of its own; the visitor can change it. */
export const purposeColour: Record<CardPurpose, CardColour> = { review: 'white', menu: 'green', booking: 'wine', wifi: 'sky' };

/** Knife and fork on a 24 unit grid. */
const CUTLERY = 'M5.5 2.5v5.5a2.75 2.75 0 0 0 5.5 0V2.5M8.25 2.5v19M17.5 21.5v-19c-2.3 1.2-3.2 4.5-3.2 8 0 2 1.2 3.5 3.2 3.5';

export const ART = 2048;
const MID = ART / 2;

/** The customer's name or logo, as large as the given box allows. */
function owner(c: Ctx, design: CardDesign, y: number, width: number, height: number, ink: string) {
  if (design.logo) {
    const k = Math.min(width / design.logo.width, height / design.logo.height);
    const w = design.logo.width * k, h = design.logo.height * k;
    c.drawImage(design.logo, MID - w / 2, y - h / 2, w, h);
    return;
  }
  const font = siteFont(), name = design.name.trim(), words = name.split(/\s+/);
  c.fillStyle = ink;
  c.textAlign = 'center';
  c.letterSpacing = '-3px';
  // Long names break into two balanced lines instead of shrinking.
  if (name.length > 15 && words.length > 1) {
    let cut = 1, best = Infinity;
    for (let i = 1; i < words.length; i++) {
      const d = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length);
      if (d < best) { best = d; cut = i; }
    }
    const lines = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
    const size = Math.min(...lines.map(line => fitText(c, line, font, 700, height * 0.5, width, 60)));
    c.font = `700 ${size}px ${font}`;
    c.fillText(lines[0], MID, y - size * 0.18);
    c.fillText(lines[1], MID, y + size * 0.9);
  } else {
    const size = fitText(c, name, font, 700, height * 0.68, width, 60);
    c.fillText(name, MID, y + size * 0.36);
  }
  c.letterSpacing = '0px';
}

/** Tap on the left, scan on the right: the same on every card, so everyone finds it. */
function actions(c: Ctx, design: CardDesign, y: number, size: number, ink: string) {
  const de = design.locale === 'de';
  tapSymbol(c, MID - size * 0.82, y + size / 2, size, ink);
  qrCode(c, MID + size * 0.32, y, size);
  c.fillStyle = ink;
  c.textAlign = 'center';
  c.font = `600 72px ${siteFont()}`;
  c.fillText(de ? 'antippen' : 'tap', MID - size * 0.82, y + size + 94);
  c.fillText(de ? 'scannen' : 'scan', MID + size * 0.82, y + size + 94);
}

function outline(c: Ctx, shape: CardShape, inset: number, width: number, ink: string) {
  c.strokeStyle = ink;
  c.lineWidth = width;
  c.beginPath();
  if (shape === 'round') c.arc(MID, MID, MID - inset, 0, Math.PI * 2);
  else c.roundRect(inset, inset, ART - inset * 2, ART - inset * 2, 190);
  c.stroke();
}

function reviewCard(c: Ctx, design: CardDesign, p: (typeof palette)[CardColour]) {
  const font = siteFont(), [title, line] = wording.review[design.locale];
  owner(c, design, 385, 1060, 250, p.ink);
  googleMark(c, MID - 150, 575, 300);
  c.fillStyle = p.star;
  for (let i = 0; i < 5; i++) { star(c, MID + (i - 2) * 186, 1015, 84); c.fill(); }
  c.fillStyle = p.ink;
  c.textAlign = 'center';
  c.font = `700 ${fitText(c, title, font, 700, 128, 1400, 60)}px ${font}`;
  c.fillText(title, MID, 1245);
  c.font = `500 86px ${font}`;
  c.fillText(line, MID, 1360);
  actions(c, design, 1450, 290, p.ink);
}

function menuCard(c: Ctx, design: CardDesign, p: (typeof palette)[CardColour]) {
  const font = siteFont(), [title] = wording.menu[design.locale];
  outline(c, design.shape, 92, 9, p.ink);
  outline(c, design.shape, 122, 3, p.ink);
  c.save();
  c.translate(MID - 150, 250);
  c.scale(300 / 24, 300 / 24);
  c.strokeStyle = p.ink; c.lineWidth = 1.5; c.lineCap = 'round'; c.lineJoin = 'round';
  c.stroke(new Path2D(CUTLERY));
  c.restore();
  c.fillStyle = p.ink;
  c.textAlign = 'center';
  c.letterSpacing = '-6px';
  c.font = `700 ${fitText(c, title, font, 700, 300, 1420, 100)}px ${font}`;
  c.fillText(title, MID, 850);
  c.letterSpacing = '0px';
  owner(c, design, 1030, 1200, 190, p.quiet);
  actions(c, design, 1250, 340, p.ink);
}

function bookingCard(c: Ctx, design: CardDesign, p: (typeof palette)[CardColour]) {
  const font = siteFont(), [title] = wording.booking[design.locale];
  // A calendar sheet with one chosen day.
  const x = MID - 330, y = 270, w = 660, h = 560;
  c.fillStyle = p.ink;
  c.beginPath(); c.roundRect(x, y, w, h, 56); c.fill();
  for (const side of [x + 150, x + w - 150]) { c.beginPath(); c.roundRect(side - 22, y - 62, 44, 128, 22); c.fill(); }
  c.fillStyle = p.paper;
  c.fillRect(x + 44, y + 138, w - 88, 9);
  for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) {
    if (row === 1 && col === 3) continue;
    c.beginPath(); c.arc(x + 106 + col * 112, y + 232 + row * 114, 21, 0, Math.PI * 2); c.fill();
  }
  const dx = x + 106 + 3 * 112, dy = y + 346;
  c.beginPath(); c.arc(dx, dy, 66, 0, Math.PI * 2); c.fill();
  c.strokeStyle = p.ink; c.lineWidth = 17; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(dx - 28, dy + 2); c.lineTo(dx - 7, dy + 24); c.lineTo(dx + 30, dy - 20); c.stroke();
  c.fillStyle = p.ink;
  c.textAlign = 'center';
  c.letterSpacing = '-5px';
  c.font = `700 ${fitText(c, title, font, 700, 220, 1460, 100)}px ${font}`;
  c.fillText(title, MID, 1050);
  c.letterSpacing = '0px';
  owner(c, design, 1200, 1300, 170, p.quiet);
  actions(c, design, 1385, 310, p.ink);
}

function wifiCard(c: Ctx, design: CardDesign, p: (typeof palette)[CardColour]) {
  const font = siteFont(), [title] = wording.wifi[design.locale];
  c.strokeStyle = p.ink; c.lineWidth = 92; c.lineCap = 'round';
  for (const r of [230, 410, 590]) { c.beginPath(); c.arc(MID, 850, r, Math.PI * 1.25, Math.PI * 1.75); c.stroke(); }
  c.fillStyle = p.ink;
  c.beginPath(); c.arc(MID, 826, 74, 0, Math.PI * 2); c.fill();
  c.textAlign = 'center';
  c.letterSpacing = '-5px';
  c.font = `700 ${fitText(c, title, font, 700, 206, 1560, 100)}px ${font}`;
  c.fillText(title, MID, 1110);
  c.letterSpacing = '0px';
  owner(c, design, 1240, 1300, 160, p.quiet);
  actions(c, design, 1395, 310, p.ink);
}

const layouts: Record<CardPurpose, (c: Ctx, design: CardDesign, p: (typeof palette)[CardColour]) => void> = { review: reviewCard, menu: menuCard, booking: bookingCard, wifi: wifiCard };

export function drawCard(canvas: HTMLCanvasElement, design: CardDesign, resolution = ART) {
  canvas.width = canvas.height = resolution;
  const c = canvas.getContext('2d')!;
  const p = palette[design.colour];
  c.scale(resolution / ART, resolution / ART);
  c.fillStyle = p.paper;
  c.fillRect(0, 0, ART, ART);
  c.textBaseline = 'alphabetic';
  layouts[design.purpose](c, design, p);
  return canvas;
}
