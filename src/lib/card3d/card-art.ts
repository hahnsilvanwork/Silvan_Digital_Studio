/** Draws the printed front of a card and the phone screen as sharp vector art on a canvas. */
import type { Locale } from '../../content/types';

export const cardColours = ['black', 'white', 'navy', 'green'] as const;
export type CardColour = (typeof cardColours)[number];
export const cardShapes = ['round', 'square'] as const;
export type CardShape = (typeof cardShapes)[number];

export interface CardDesign {
  readonly locale: Locale;
  readonly colour: CardColour;
  readonly shape: CardShape;
  readonly name: string;
  readonly logo?: CanvasImageSource & { readonly width: number; readonly height: number };
}

export const NAME_LIMIT = 28;
export const palette: Record<CardColour, { readonly paper: string; readonly ink: string; readonly quiet: string; readonly star: string; readonly edge: string }> = {
  black: { paper: '#101114', ink: '#ffffff', quiet: '#c4c7ce', star: '#f7b500', edge: '#1b1d21' },
  white: { paper: '#fbfbfc', ink: '#14171d', quiet: '#4b5261', star: '#f2a900', edge: '#eef0f3' },
  navy: { paper: '#0c2246', ink: '#ffffff', quiet: '#c9d4e5', star: '#f7b500', edge: '#173059' },
  green: { paper: '#173f34', ink: '#ffffff', quiet: '#cfe0d8', star: '#f7b500', edge: '#21503f' },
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

  // Request line with the Google mark.
  const lines = de ? ['Bewerten Sie uns', 'auf Google'] : ['Review us', 'on Google'];
  c.font = `600 112px ${font}`;
  c.letterSpacing = '-2px';
  const textWidth = Math.max(...lines.map(line => c.measureText(line).width));
  const mark = 220, gap = 70, left = mid - (mark + gap + textWidth) / 2;
  googleMark(c, left, 735, mark);
  c.textAlign = 'left';
  c.fillStyle = p.ink;
  c.fillText(lines[0], left + mark + gap, 830);
  c.fillText(lines[1], left + mark + gap, 955);
  c.letterSpacing = '0px';
  c.fillStyle = p.star;
  for (let i = 0; i < 5; i++) { star(c, mid + (i - 2) * 124, 1090, 50); c.fill(); }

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

/** Phone screen. `page` 0 shows the NFC notice, 1 the open review page. */
export function drawPhone(canvas: HTMLCanvasElement, options: { readonly locale: Locale; readonly name: string; readonly page: number }) {
  const W = 780, H = 1680;
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext('2d')!;
  const font = siteFont();
  const de = options.locale === 'de';
  const name = options.name.trim();
  const clock = (ink: string) => {
    c.fillStyle = ink; c.textAlign = 'left'; c.font = `600 34px ${font}`; c.fillText('10:24', 62, 72);
    c.strokeStyle = ink; c.lineWidth = 3; c.beginPath(); c.roundRect(650, 46, 54, 27, 8); c.stroke();
    c.beginPath(); c.roundRect(655, 51, 36, 17, 4); c.fill();
  };
  // Home screen with the notice that iPhone and Android show after a tap.
  c.fillStyle = '#16335f'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1f4479';
  c.beginPath(); c.moveTo(0, 1180); c.lineTo(210, 930); c.lineTo(360, 1090); c.lineTo(560, 850); c.lineTo(W, 1130); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  c.fillStyle = '#0f2748';
  c.beginPath(); c.moveTo(0, 1390); c.bezierCurveTo(230, 1260, 420, 1420, W, 1230); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = `600 168px ${font}`; c.letterSpacing = '-6px'; c.fillText('10:24', W / 2, 520); c.letterSpacing = '0px';
  clock('#ffffff');
  c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(30, 122, W - 60, 176, 40); c.fill();
  googleMark(c, 62, 168, 84);
  c.textAlign = 'left'; c.fillStyle = '#14171d'; c.font = `650 36px ${font}`; c.fillText(de ? 'Bewertungsseite öffnen' : 'Open review page', 178, 200);
  c.fillStyle = '#4b5261'; c.font = `450 31px ${font}`; c.fillText('g.page', 178, 250);

  if (options.page <= 0) return canvas;
  // The page slides up over the home screen.
  c.save();
  c.translate(0, (1 - options.page) * H);
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
  clock('#14171d');
  c.fillStyle = '#eef1f5'; c.beginPath(); c.roundRect(40, 112, W - 80, 74, 37); c.fill();
  c.fillStyle = '#4b5261'; c.textAlign = 'center'; c.font = `500 30px ${font}`; c.fillText('google.com', W / 2, 160);
  googleMark(c, W / 2 - 56, 268, 112);
  c.fillStyle = '#14171d';
  const size = fitText(c, name, font, 700, 62, 660, 34);
  c.font = `700 ${size}px ${font}`; c.fillText(name, W / 2, 480);
  c.fillStyle = '#4b5261'; c.font = `450 38px ${font}`; c.fillText(de ? 'Wie war Ihr Besuch?' : 'How was your visit?', W / 2, 550);
  // Empty stars: the customer decides.
  c.lineWidth = 5; c.strokeStyle = '#8791a3'; c.lineJoin = 'round';
  for (let i = 0; i < 5; i++) { star(c, W / 2 + (i - 2) * 124, 672, 48); c.stroke(); }
  c.strokeStyle = '#b9c2d0'; c.lineWidth = 3; c.beginPath(); c.roundRect(50, 790, W - 100, 330, 18); c.stroke();
  c.textAlign = 'left'; c.fillStyle = '#5c6577'; c.font = `450 35px ${font}`;
  c.fillText(de ? 'Erzählen Sie von Ihrem Besuch' : 'Tell others about your visit', 88, 862);
  c.fillStyle = '#1a5fd0'; c.beginPath(); c.roundRect(50, 1170, W - 100, 108, 54); c.fill();
  c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = `600 40px ${font}`; c.fillText(de ? 'Posten' : 'Post', W / 2, 1238);
  c.restore();
  return canvas;
}
