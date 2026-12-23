/** Bücher, Gefässe und Stühle. Sie zeigen, wie gross das Möbel im Alltag ist. */
import * as THREE from "three";
import type { Plan, Teil } from "../moebel";
import { plaetze } from "../moebel";
import { zusammen, type Brett } from "./bretter";

type Stueck = { g: THREE.BufferGeometry; farbe: string; m?: THREE.Matrix4 };
const wuerfel = (saat: number) => { let s = saat * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };
const EINBAND = ["#2f3a40", "#5d6d72", "#b9c0bf", "#71402f", "#d9d6cc", "#38505f", "#20262a", "#a9905f", "#6f7f6a", "#e6e3da", "#4b3a34", "#e0aa1e"];
/** gedämpfte Farben für mehrbändige Reihen */
const REIHE = ["#38505f", "#d9d6cc", "#5d6d72", "#2f3a40"];
const SEITEN = "#e9e3d3";

const kiste = (b: number, h: number, t: number, x: number, y: number, z: number) => new THREE.BoxGeometry(b, h, t).translate(x, y, z);

/** Ein Buch, Rücken nach vorn, unten links am Nullpunkt. */
function buch(d: number, h: number, t: number, farbe: string, m: THREE.Matrix4, band: string | null): Stueck[] {
  const k = 0.0022;
  const s: Stueck[] = [
    { g: kiste(k, h, t, k / 2, h / 2, -t / 2), farbe, m },
    { g: kiste(k, h, t, d - k / 2, h / 2, -t / 2), farbe, m },
    { g: kiste(d, h, k, d / 2, h / 2, -k / 2), farbe, m },
    { g: kiste(d - 2 * k, h - 0.006, t - 0.005, d / 2, h / 2, -t / 2), farbe: SEITEN, m },
  ];
  if (band) s.push({ g: kiste(d * 0.74, h * 0.16, 0.0006, d / 2, h * 0.74, 0.0002), farbe: band, m });
  return s;
}

function buecherreihe(x0: number, x1: number, y: number, z: number, hmax: number, tmax: number, w: () => number): { s: Stueck[]; ende: number } {
  const s: Stueck[] = [];
  let x = x0 + 0.004;
  const serie = w() > 0.72 ? REIHE[Math.floor(w() * REIHE.length)] : null;
  const grund = Math.min(hmax - 0.025, 0.2 + w() * 0.06);
  while (true) {
    const d = 0.014 + w() * w() * 0.034;
    if (x + d > x1) break;
    const h = Math.min(hmax - 0.012, serie ? grund : grund * (0.82 + w() * 0.24));
    const t = Math.min(tmax, serie ? 0.16 : 0.135 + w() * 0.055);
    const farbe = serie ?? EINBAND[Math.floor(w() * EINBAND.length)];
    const m = new THREE.Matrix4().makeTranslation(x, y, z - w() * 0.006);
    s.push(...buch(d, h, t, farbe, m, w() > 0.45 ? (w() > 0.5 ? "#e9e3d3" : "#1f2427") : null));
    x += d + 0.0008;
  }
  // letztes Buch lehnt an
  if (x1 - x > 0.05 && w() > 0.35) {
    const h = grund * 0.9, a = Math.asin(Math.min(0.34, (0.03 + w() * 0.03) / h));
    const m = new THREE.Matrix4().makeTranslation(x + Math.sin(a) * h + 0.001, y, z - 0.004).multiply(new THREE.Matrix4().makeRotationZ(a));
    s.push(...buch(0.022, h, 0.15, EINBAND[Math.floor(w() * EINBAND.length)], m, null));
    x += Math.sin(a) * h + 0.03;
  }
  return { s, ende: x };
}

function stapel(x: number, y: number, z: number, n: number, w: () => number, hmax = 1): Stueck[] {
  const s: Stueck[] = [];
  let h = y;
  for (let i = 0; i < n; i++) {
    const d = 0.018 + w() * 0.022;
    if (h + d > y + hmax) break;
    const l = 0.25 - i * 0.012 - w() * 0.02;
    const m = new THREE.Matrix4().makeTranslation(x - l / 2 + (w() - 0.5) * 0.02, h + d, z).multiply(new THREE.Matrix4().makeRotationY((w() - 0.5) * 0.16)).multiply(new THREE.Matrix4().makeRotationZ(-Math.PI / 2));
    s.push(...buch(d, l, 0.18, EINBAND[Math.floor(w() * EINBAND.length)], m, null));
    h += d + 0.0005;
  }
  return s;
}

const PROFILE: Record<string, [number, number][]> = {
  vase: [[0, 0], [0.045, 0], [0.066, 0.02], [0.082, 0.07], [0.084, 0.11], [0.07, 0.17], [0.042, 0.215], [0.03, 0.25], [0.034, 0.275], [0.029, 0.274], [0.025, 0.25], [0.03, 0.22]],
  flasche: [[0, 0], [0.04, 0], [0.047, 0.012], [0.048, 0.14], [0.04, 0.175], [0.018, 0.205], [0.0145, 0.255], [0.018, 0.262], [0.0135, 0.262], [0.011, 0.24]],
  kugel: [[0, 0], [0.032, 0], [0.066, 0.03], [0.082, 0.075], [0.07, 0.122], [0.036, 0.15], [0.034, 0.158], [0.03, 0.157], [0.03, 0.14]],
  krug: [[0, 0], [0.05, 0], [0.056, 0.012], [0.058, 0.1], [0.054, 0.135], [0.049, 0.15], [0.045, 0.149], [0.049, 0.13], [0.05, 0.03], [0, 0.02]],
  schale: [[0, 0], [0.055, 0], [0.058, 0.008], [0.11, 0.04], [0.142, 0.078], [0.139, 0.081], [0.105, 0.048], [0.05, 0.018], [0, 0.015]],
  becher: [[0, 0], [0.036, 0], [0.04, 0.006], [0.041, 0.085], [0.038, 0.086], [0.037, 0.012], [0, 0.01]],
};
function gefaess(art: keyof typeof PROFILE, x: number, y: number, z: number, farbe: string, k = 1): Stueck {
  const kurve = new THREE.CatmullRomCurve3(PROFILE[art].map(([r, h]) => new THREE.Vector3(r, h, 0)), false, "centripetal");
  const p = kurve.getPoints(44).map((v) => new THREE.Vector2(Math.max(0, v.x), v.y));
  return { g: new THREE.LatheGeometry(p, 48), farbe, m: new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeScale(k, k, k)) };
}

/** Bücher und Gefässe passend zum Möbel. */
export function deko(p: Plan, teile: Teil[]): THREE.BufferGeometry | null {
  const w = wuerfel(17);
  const s: Stueck[] = [];
  const T = p.tiefe / 100, H = p.hoehe / 100, B = p.breite / 100;
  if (p.typ === "regal") {
    const reihen = p.reihen;
    const boden = teile.find((t) => t.id === "boden")!, deckel = teile.find((t) => t.id === "deckel")!;
    const mitLaden = p.laden && p.reihen > 1;
    const breite = teile.find((t) => t.id === "tablar1-0")?.mass[0] ?? (boden.mass[0] - (p.spalten - 1) * 0.022) / p.spalten;
    for (let r = mitLaden ? 1 : 0; r < reihen; r++)
      for (let c = 0; c < p.spalten; c++) {
        const t = r === 0 ? boden : teile.find((q) => q.id === `tablar${r}-${c}`)!;
        const drueber = r === reihen - 1 ? deckel : teile.find((q) => q.id === `tablar${r + 1}-${c}`)!;
        const y = t.ort[1] + t.mass[1] / 2, h = drueber.ort[1] - drueber.mass[1] / 2 - y;
        const x = -boden.mass[0] / 2 + breite / 2 + c * (breite + 0.022), x0 = x - breite / 2, x1 = x + breite / 2;
        const z = T / 2 - Math.min(0.05, T * 0.14), tm = T - 0.08;
        const art = (r * 3 + c * 5 + 2) % 7;
        if (h < 0.17) { if (h > 0.1) s.push(...stapel(x, y, z - 0.02, 2, w, h - 0.02)); continue; }
        if (art === 0 || art === 4) s.push(...buecherreihe(x0, x1 - breite * (0.08 + w() * 0.2), y, z, h, tm, w).s);
        else if (art === 1) {
          const wahl = (r + c) % 3;
          if (h > 0.29 && wahl === 0) s.push(gefaess("vase", x + breite * 0.16, y, 0, "#eceae4", Math.min(1, (h - 0.03) / 0.28)));
          else if (h > 0.29 && wahl === 1) { s.push(gefaess("flasche", x + breite * 0.14, y, -0.02, "#3d484d")); s.push(gefaess("kugel", x + breite * 0.3, y, 0.02, "#eceae4", 0.8)); }
          else s.push(gefaess("kugel", x + breite * 0.18, y, 0, "#eceae4"));
          s.push(...stapel(x - breite * 0.22, y, z - 0.02, 2, w));
        } else if (art === 2 || art === 6) {
          const { ende } = (() => { const q = buecherreihe(x0, x0 + breite * 0.52, y, z, h, tm, w); s.push(...q.s); return q; })();
          if (x1 - ende > 0.32) s.push(...stapel(Math.max(ende + 0.15, x1 - 0.17), y, z - 0.02, 3, w));
        } else if (art === 3) s.push(gefaess("schale", x, y, -0.005, "#3d484d", Math.min(1, breite / 0.34, (T - 0.03) / 0.3)));
        else { s.push(gefaess("krug", x - breite * 0.18, y, 0.01, "#c9ccca")); s.push(gefaess("becher", x + breite * 0.06, y, 0.03, "#2f3a40")); }
      }
    if (H < 1.3) s.push(gefaess("vase", -B * 0.3, H, 0, "#eceae4"));
  } else if (p.typ === "sideboard") {
    s.push(gefaess("vase", -B * 0.33, H, -0.02, "#eceae4", 1.22));
    s.push(gefaess("krug", -B * 0.33 + 0.17, H, 0.05, "#3d484d", 0.95));
    s.push(...stapel(B * 0.24, H, 0.09, 3, w));
    if (B > 1.5) s.push(gefaess("schale", B * 0.24 + 0.32, H, 0, "#c9ccca", 0.85));
  } else {
    s.push(gefaess("schale", 0, H, 0, "#3d484d", 1.25));
    s.push(gefaess("krug", 0.32, H, -0.06, "#eceae4", 1.25));
    s.push(gefaess("becher", 0.46, H, 0.05, "#eceae4"));
  }
  return s.length ? zusammen(s) : null;
}

/** Schlichte Stühle in dunkel gebeizter Buche. */
export function stuehle(p: Plan): Brett[] {
  if (p.typ !== "tisch" || p.hoehe > 82) return [];
  const B = p.breite / 100, T = p.tiefe / 100;
  const kopf = plaetze(p) % 2 === 0 && p.tiefe >= 80 && p.beine !== "wangen";
  const jeSeite = Math.max(1, Math.floor((plaetze(p) - (kopf ? 2 : 0)) / 2));
  const feld = (B - 0.3) / jeSeite;
  const l: Brett[] = [];
  const stuhl = (x: number, z: number, dreh: number, saat: number) => {
    const c = Math.cos(dreh), s = Math.sin(dreh), quer = Math.abs(s) > 0.5;
    const teil = (laengs: "x" | "y" | "z", mass: [number, number, number], ort: [number, number, number], neigung?: [number, number], konus?: number) => {
      const m: [number, number, number] = quer ? [mass[2], mass[1], mass[0]] : mass;
      const la = quer ? (laengs === "x" ? "z" : laengs === "z" ? "x" : "y") : laengs;
      l.push({ laengs: la, quer: la === "y" ? "x" : la === "x" ? "z" : "x", saat, mass: m, ort: [x + ort[0] * c + ort[2] * s, ort[1], z - ort[0] * s + ort[2] * c], fase: 0.005, konus, neigung: neigung ? [neigung[0] * c + neigung[1] * s, -neigung[0] * s + neigung[1] * c] : undefined });
    };
    teil("x", [0.43, 0.024, 0.41], [0, 0.45, 0]);
    for (const a of [-1, 1]) {
      teil("y", [0.032, 0.44, 0.032], [a * 0.185, 0.22, -0.17], [a * 0.015, -0.02], 0.7);
      teil("y", [0.032, 0.82, 0.032], [a * 0.19, 0.41, 0.19], [a * 0.012, 0.05], 0.8);
      teil("z", [0.018, 0.04, 0.34], [a * 0.18, 0.415, 0.01]);
    }
    teil("x", [0.38, 0.1, 0.018], [0, 0.755, 0.192]);
    teil("x", [0.36, 0.035, 0.016], [0, 0.6, 0.198]);
  };
  for (const seite of [-1, 1])
    for (let i = 0; i < jeSeite; i++) stuhl((i - (jeSeite - 1) / 2) * feld, seite * (T / 2 + 0.06), seite > 0 ? 0 : Math.PI, 3);
  if (kopf) for (const a of [-1, 1]) stuhl(a * (B / 2 + 0.1), 0, a * Math.PI / 2, 5);
  return l;
}
