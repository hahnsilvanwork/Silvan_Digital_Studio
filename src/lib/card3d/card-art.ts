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

const request: Record<CardPurpose, Record<Locale, readonly [string, string]>> = {
  review: { de: ['Bewerten Sie uns', 'auf Google'], en: ['Review us', 'on Google'] },
  menu: { de: ['Unsere', 'Speisekarte'], en: ['See our', 'menu'] },
  booking: { de: ['Termin', 'buchen'], en: ['Book an', 'appointment'] },
  wifi: { de: ['WLAN', 'für Gäste'], en: ['Guest', 'Wi-Fi'] },
};

/** Plain line marks for menu, booking and Wi-Fi, drawn on a 24 unit grid. */
function purposeMark(c: Ctx, purpose: Exclude<CardPurpose, 'review'>, x: number, y: number, size: number, ink: string) {
  const marks = {
    menu: 'M7 2.5v7a2.5 2.5 0 0 0 5 0v-7M9.5 2.5v19M17.5 21.5v-19c-2 1-3 4-3 7.500s1 4 3 4',
    booking: 'M4 5.500h16v15H4zM4 10.500h16M8.500 3v4.500M15.500 3v4.500M8.500 15l2.500 2.500 4.500-4.500',
    wifi: 'M2.500 9.500a13.500 13.500 0 0 1 19 0M6 13.200a8.500 8.500 0 0 1 12 0M9.400 16.700a3.700 3.700 0 0 1 5.200 0M12 19.900v.1',
  } as const;
  c.save();
  c.translate(x, y); c.scale(size / 24, size / 24);
  c.strokeStyle = ink; c.lineWidth = 1.7; c.lineCap = 'round'; c.lineJoin = 'round';
  c.stroke(new Path2D(marks[purpose]));
  c.restore();
}

export const ART = 2048;

export function drawCard(canvas: HTMLCanvasElement, design: CardDesign, resolution = ART) {
  canvas.width = canvas.height = resolution;
  const c = canvas.getContext('2d')!;
  const font = siteFont();
  const de = design.locale === 'de';
  const p = palette[design.colour];
  c.scale(resolution / ART, resolution / ART);
  c.fillStyle = p.paper;
  c.fillRect(0, 0, ART, ART);
  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  const mid = ART / 2;

  // The customer's own mark is the largest thing on the card.
  const name = design.name.trim();
  if (design.logo) {
    const box = { w: 960, h: 300 };
    const k = Math.min(box.w / design.logo.width, box.h / design.logo.height);
    const w = design.logo.width * k, h = design.logo.height * k;
    c.drawImage(design.logo, mid - w / 2, 395 - h / 2, w, h);
  } else {
    c.fillStyle = p.ink;
    c.letterSpacing = '-4px';
    const words = name.split(/\s+/);
    // Long names break into two balanced lines instead of shrinking.
    if (name.length > 13 && words.length > 1) {
      let cut = 1, best = Infinity;
      for (let i = 1; i < words.length; i++) {
        const d = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length);
        if (d < best) { best = d; cut = i; }
      }
      const lines = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
      const size = Math.min(fitText(c, lines[0], font, 700, 158, 940, 60), fitText(c, lines[1], font, 700, 158, 1180, 60));
      c.font = `700 ${size}px ${font}`;
      c.fillText(lines[0], mid, 395 - size * 0.12);
      c.fillText(lines[1], mid, 395 + size * 0.9);
    } else {
      const size = fitText(c, name, font, 700, 200, 1080, 60);
      c.fillText(name, mid, 395 + size * 0.36);
    }
    c.letterSpacing = '0px';
  }

  c.strokeStyle = p.quiet;
  c.globalAlpha = 0.35;
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(mid - 620, 640);
  c.lineTo(mid + 620, 640);
  c.stroke();
  c.globalAlpha = 1;

  // What opens: a mark on the left, two short lines next to it.
  const lines = request[design.purpose][design.locale];
  c.font = `600 112px ${font}`;
  c.letterSpacing = '-2px';
  const textWidth = Math.max(...lines.map(line => c.measureText(line).width));
  const review = design.purpose === 'review';
  const mark = 230, gap = 72, left = mid - (mark + gap + textWidth) / 2, top = review ? 735 : 800;
  if (review) googleMark(c, left, top, mark - 10); else purposeMark(c, design.purpose, left, top, mark, p.ink);
  c.textAlign = 'left';
  c.fillStyle = p.ink;
  c.fillText(lines[0], left + mark + gap, top + 95);
  c.fillText(lines[1], left + mark + gap, top + 220);
  c.letterSpacing = '0px';
  if (review) {
    c.fillStyle = p.star;
    for (let i = 0; i < 5; i++) { star(c, mid + (i - 2) * 124, 1090, 50); c.fill(); }
  }

  // Tap on the left, scan on the right.
  c.textAlign = 'center';
  tapSymbol(c, mid - 330, 1420, 400, p.ink);
  qrCode(c, mid + 330 - 200, 1220, 400);
  c.globalAlpha = 0.35;
  c.beginPath();
  c.moveTo(mid, 1235);
  c.lineTo(mid, 1605);
  c.stroke();
  c.globalAlpha = 1;
  c.fillStyle = p.ink;
  c.font = `600 82px ${font}`;
  c.fillText(de ? 'antippen' : 'tap', mid - 330, 1735);
  c.fillText(de ? 'scannen' : 'scan', mid + 330, 1735);
  return canvas;
}
