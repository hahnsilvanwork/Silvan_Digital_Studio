/** Motive für die Bilder der Website. Alles besteht aus denselben Brettern wie im Planer. */
import * as THREE from "three";
import { bereinigen, STANDARD, teileVon, type Achse, type Holz, type Plan, type Vec } from "../lib/moebel";
import type { Brett } from "../lib/szene/bretter";
import { deko, stuehle } from "../lib/szene/deko";
import { VORLAGEN } from "../lib/vorlagen";

type Farbe = Holz | `#${string}`;
type MBrett = Brett & { holz: Farbe; lage?: THREE.Matrix4 };
type Stueck = { g: THREE.BufferGeometry; farbe: string; m?: THREE.Matrix4 };
export type Motiv = {
  bretter: MBrett[];
  fertig?: THREE.BufferGeometry[];
  farbig?: Stueck[];
  metall?: Stueck[];
  kamera: Vec; blick: Vec; mitte?: Vec; radius?: number; fov?: number; licht?: number;
  ohneBoden?: boolean; boden?: number; rauheit?: number; fein?: boolean;
};

const RAD = Math.PI / 180;
const b = (holz: Farbe, laengs: Achse, quer: Achse, mass: Vec, ort: Vec, saat: number, mehr: Partial<MBrett> = {}): MBrett => ({ holz, laengs, quer, mass, ort, saat, ...mehr });
/** Kamera, die in der Ebene z0 genau `sicht` Meter Breite zeigt */
const front = (sicht: number, fov: number, seiten: number, y: number, z0: number, hoehe: number): Pick<Motiv, "kamera" | "blick" | "fov"> => {
  const d = sicht / seiten / 2 / Math.tan((fov * RAD) / 2);
  return { kamera: [0, y + hoehe, z0 + d], blick: [0, y, z0], fov };
};

function ausPlan(p: Partial<Plan> & { typ: Plan["typ"] }, mitDeko = true): Pick<Motiv, "bretter" | "fertig"> {
  const plan = bereinigen({ ...STANDARD[p.typ], ...p });
  const teile = teileVon(plan);
  const d = mitDeko ? deko(plan, teile) : null;
  return {
    bretter: [...teile.map((t) => ({ ...t, holz: plan.holz })), ...(mitDeko ? stuehle(plan).map((s) => ({ ...s, holz: "#23282b" as const })) : [])],
    fertig: d ? [d] : [],
  };
}

/* Holz im Lager: stehende Bohlen */
const bohle = (holz: Holz): Motiv => {
  const saat = { eiche: 31, nussbaum: 12, esche: 8, fichte: 23 }[holz];
  return {
    bretter: [b(holz, "y", "x", [0.3, 0.98, 0.045], [0, 0.49, 0], saat, { fase: 0.002 })],
    kamera: [0, 1.75, 4.2], blick: [0, 0.505, 0], fov: 13.6, radius: 0.75, licht: 0.1, fein: true, ohneBoden: true,
  };
};
/* Liegende Bohle mit Stirnholz */
const liegend = (holz: Holz): Motiv => ({
  bretter: [b(holz, "x", "z", [1.5, 0.055, 0.42], [-0.35, 0.0275, 0], { eiche: 31, nussbaum: 12, esche: 8, fichte: 23 }[holz], { fase: 0.0025 })],
  kamera: [1.25, 0.66, 0.92], blick: [0.055, 0.005, -0.02], radius: 1.1, fov: 22.5, fein: true,
});

const rohr = (punkte: Vec[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(punkte.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.12), 80, r, 20);
const STAHL = "#b9bec0", DUNKEL = "#33393c";

function kueche(): Motiv {
  const l: MBrett[] = [];
  // Schrankwand aus Eiche, stehende Maserung
  const zw = -1.45, hw = 2.2, feld = 0.6;
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * feld;
    const nische = i === 3;
    if (!nische) l.push(b("eiche", "y", "x", [feld - 0.004, hw - 0.1, 0.02], [x, 0.08 + (hw - 0.1) / 2, zw + 0.31], 1, { durchlaufend: true }));
    else {
      l.push(b("eiche", "y", "x", [feld - 0.004, 0.86, 0.02], [x, 0.08 + 0.43, zw + 0.31], 1, { durchlaufend: true }));
      l.push(b("eiche", "y", "x", [feld - 0.004, 0.66, 0.02], [x, hw - 0.02 - 0.33, zw + 0.31], 1, { durchlaufend: true }));
      l.push(b("eiche", "x", "z", [feld, 0.03, 0.58], [x, 0.955, zw + 0.02], 14));
      l.push(b("eiche", "x", "z", [feld, 0.022, 0.4], [x, 1.25, zw - 0.05], 15));
    }
  }
  for (const x of [-2.5, 2.5]) l.push(b("eiche", "y", "z", [0.022, hw, 0.62], [x * feld, hw / 2, zw], 17 + x));
  for (const x of [0.5, 1.5]) l.push(b("eiche", "y", "z", [0.02, hw - 0.1, 0.56], [x * feld, hw / 2 + 0.02, zw], 19 + x));
  l.push(b("eiche", "x", "z", [5 * feld, 0.022, 0.62], [0, hw + 0.011, zw], 21));
  l.push(b("eiche", "y", "x", [5 * feld, hw - 0.08, 0.012], [0, hw / 2 + 0.03, zw - 0.3], 22, { ton: 0.9 }));
  l.push(b("#1d2224", "x", "y", [5 * feld, 0.08, 0.02], [0, 0.04, zw + 0.25], 1));
  // Insel mit dunklen Fronten
  const iB = 2.35, iT = 0.92, iH = 0.92, z = 0.25, lack: Farbe = "#3a4749";
  l.push(b("eiche", "x", "z", [iB, 0.045, iT], [0, iH - 0.0225, z], 5, { fase: 0.003 }));
  const kh = iH - 0.045 - 0.08, vz = z + iT / 2 - 0.05, bb = 1.75, x0 = -iB / 2 + 0.03;
  l.push(b("#1d2224", "x", "y", [iB - 0.12, 0.08, iT - 0.16], [0, 0.04, z], 1));
  l.push(b(lack, "x", "y", [bb, kh, iT - 0.12], [x0 + bb / 2, 0.08 + kh / 2, z - 0.01], 1));
  const n = 3, fb = bb / n;
  for (let c = 0; c < n; c++) {
    const x = x0 + fb * (c + 0.5);
    const hoehen = c === 1 ? [0.16, 0.26, kh - 0.42 - 0.018] : [0.16, kh - 0.16 - 0.018];
    let y = 0.08 + kh - 0.018;
    l.push(b("#14181a", "x", "y", [fb - 0.004, 0.018, 0.012], [x, 0.08 + kh - 0.009, vz - 0.004], 1));
    for (const h of hoehen) { l.push(b(lack, "x", "y", [fb - 0.004, h - 0.004, 0.02], [x, y - h / 2, vz + 0.006], 1, { fase: 0.0015 })); y -= h; }
  }
  // offenes Regal am Inselkopf
  const rx = x0 + bb, rb = iB - 0.06 - bb;
  l.push(b("eiche", "y", "z", [0.022, kh, iT - 0.1], [rx + rb - 0.011, 0.08 + kh / 2, z], 25));
  l.push(b("eiche", "y", "z", [0.022, kh, iT - 0.1], [rx + 0.011, 0.08 + kh / 2, z], 26));
  for (const y of [0.09, 0.35, 0.61]) l.push(b("eiche", "x", "z", [rb - 0.044, 0.022, iT - 0.13], [rx + rb / 2, y, z], 27 + y * 10));
  l.push(b("eiche", "y", "x", [rb - 0.044, kh, 0.012], [rx + rb / 2, 0.08 + kh / 2, z - 0.05], 29, { ton: 0.85 }));

  const gef = (r: [number, number][], x: number, y: number, zz: number, farbe: string, k = 1): Stueck => ({ g: new THREE.LatheGeometry(new THREE.CatmullRomCurve3(r.map(([a, h]) => new THREE.Vector3(a, h, 0)), false, "centripetal").getPoints(40).map((v) => new THREE.Vector2(Math.max(0, v.x), v.y)), 48), farbe, m: new THREE.Matrix4().makeTranslation(x, y, zz).scale(new THREE.Vector3(k, k, k)) });
  const topf: [number, number][] = [[0, 0], [0.1, 0], [0.112, 0.01], [0.114, 0.12], [0.116, 0.13], [0.108, 0.128], [0.106, 0.02], [0, 0.015]];
  const schale: [number, number][] = [[0, 0], [0.055, 0], [0.058, 0.008], [0.11, 0.04], [0.142, 0.078], [0.139, 0.081], [0.105, 0.048], [0.05, 0.018], [0, 0.015]];
  const krug: [number, number][] = [[0, 0], [0.05, 0], [0.056, 0.012], [0.058, 0.1], [0.054, 0.135], [0.049, 0.15], [0.045, 0.149], [0.049, 0.13], [0.05, 0.03], [0, 0.02]];
  const rxm = rx + rb / 2;
  const farbig: Stueck[] = [
    gef(topf, rxm - 0.04, 0.361, z + 0.22, "#20272a", 1.05), gef(schale, rxm, 0.621, z + 0.22, "#e7e6e1"), gef(schale, rxm, 0.655, z + 0.22, "#c9ccca", 0.96), gef(topf, rxm + 0.02, 0.101, z + 0.2, "#8b959a", 1.2),
    gef(schale, 0.78, iH, z + 0.05, "#e7e6e1", 1.3), gef(krug, 0.52, iH, z - 0.16, "#20272a", 1.3),
    gef(krug, 0.48, 0.97, zw + 0.12, "#e7e6e1", 1.1), gef(krug, 0.7, 0.97, zw + 0.1, "#3a4749"), gef(schale, 0.6, 1.261, zw + 0.0, "#c9ccca", 0.95),
  ];
  // Spülbecken und Armatur
  const ax = -0.42, az = z - 0.22;
  l.push(b("#121617", "x", "z", [0.56, 0.0012, 0.4], [ax, iH + 0.0004, z + 0.06], 1, { fase: 0.0003 }));
  const metall: Stueck[] = [
    { g: rohr([[ax, iH, az], [ax, iH + 0.26, az], [ax, iH + 0.35, az + 0.03], [ax, iH + 0.385, az + 0.1], [ax, iH + 0.35, az + 0.17], [ax, iH + 0.27, az + 0.19]], 0.0125), farbe: STAHL },
    { g: new THREE.CylinderGeometry(0.024, 0.026, 0.03, 32).translate(ax, iH + 0.015, az), farbe: STAHL },
    { g: new THREE.CylinderGeometry(0.006, 0.006, 0.08, 16).rotateZ(Math.PI / 2).translate(ax + 0.05, iH + 0.07, az), farbe: STAHL },
  ];
  // Griffmulden der Schrankwand als schmale Stahlgriffe
  for (const x of [-1.5, -0.5, 1.5]) for (const s of [-1, 1]) {
    if (x === 1.5 && s === -1) continue;
    metall.push({ g: new THREE.BoxGeometry(0.012, 0.42, 0.02).translate(x * feld + s * 0.03, 1.05, zw + 0.34), farbe: DUNKEL });
  }
  return { bretter: l, farbig, metall, kamera: [2.5, 1.85, 5.6], blick: [0.02, 0.93, -0.45], mitte: [0, 1, -0.5], radius: 2.3, fov: 27 };
}

function tuer(): Motiv {
  const l: MBrett[] = [];
  const B = 0.86, H = 2.04, d = 0.042;
  // Zarge
  for (const s of [-1, 1]) {
    l.push(b("eiche", "y", "x", [0.075, H + 0.075, 0.02], [s * (B / 2 + 0.035), (H + 0.075) / 2, 0.075], 3 + s));
    l.push(b("eiche", "y", "x", [0.075, H + 0.075, 0.02], [s * (B / 2 + 0.035), (H + 0.075) / 2, -0.075], 6 + s));
    l.push(b("eiche", "y", "z", [0.028, H + 0.03, 0.14], [s * (B / 2 + 0.016), (H + 0.03) / 2, 0], 9 + s));
  }
  for (const z of [0.075, -0.075]) l.push(b("eiche", "x", "y", [B - 0.004, 0.075, 0.02], [0, H + 0.0375, z], 14 + z * 9));
  l.push(b("eiche", "x", "z", [B, 0.028, 0.14], [0, H + 0.016, 0], 17));
  // Türblatt, an der linken Seite angeschlagen und offen
  const lage = new THREE.Matrix4().makeTranslation(-B / 2 + 0.004, 0, 0.055).multiply(new THREE.Matrix4().makeRotationY(-30 * RAD));
  const t = (laengs: Achse, quer: Achse, mass: Vec, ort: Vec, saat: number, ton = 1) => l.push(b("eiche", laengs, quer, mass, [ort[0], ort[1] + 0.006, ort[2]], saat, { lage, ton }));
  const bb = B - 0.008, fr = 0.12;
  t("y", "x", [fr, H - 0.01, d], [fr / 2, H / 2, 0], 31); t("y", "x", [fr, H - 0.01, d], [bb - fr / 2, H / 2, 0], 32);
  const innen = bb - 2 * fr;
  for (const [y, h, s] of [[0.11, 0.21, 33], [0.93, 0.13, 34], [H - 0.07, 0.13, 35]]) t("x", "y", [innen, h, d], [bb / 2, y, 0], s);
  const f = (y0: number, y1: number, s: number) => t("y", "x", [innen + 0.01, y1 - y0 + 0.01, 0.018], [bb / 2, (y0 + y1) / 2, 0], s, 0.97);
  f(0.215, 0.865, 36); f(0.995, H - 0.135, 37);
  const g = (geo: THREE.BufferGeometry): Stueck => ({ g: geo, farbe: DUNKEL, m: lage });
  const gx = bb - 0.06, gy = 1.03;
  const metall: Stueck[] = [];
  for (const s of [-1, 1]) {
    metall.push(g(new THREE.CylinderGeometry(0.026, 0.026, 0.008, 40).rotateX(Math.PI / 2).translate(gx, gy, s * (d / 2 + 0.004))));
    metall.push(g(rohr([[gx, gy, s * (d / 2)], [gx, gy, s * (d / 2 + 0.036)], [gx - 0.012, gy, s * (d / 2 + 0.05)], [gx - 0.125, gy, s * (d / 2 + 0.05)]], 0.0095)));
    metall.push(g(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 40).rotateX(Math.PI / 2).translate(gx, gy - 0.09, s * (d / 2 + 0.003))));
  }
  for (const y of [0.22, H - 0.22]) metall.push(g(new THREE.CylinderGeometry(0.008, 0.008, 0.09, 20).translate(-0.004, y, 0.012)));
  return { bretter: l, metall, kamera: [1.5, 1.45, 5.5], blick: [0.02, 1.05, 0.1], mitte: [0, 1, 0.2], radius: 1.5, fov: 25.5 };
}

/* Schubladenecke mit Schwalbenschwänzen, einen Spalt weit offen */
function zinken(): Motiv {
  const l: MBrett[] = [];
  const T = 0.024, tiefe = 0.3, n = 4, off = 0.034;
  const teilung = tiefe / n, breit = teilung * 0.66;
  const A = 0.36;
  // liegendes Brett mit Schwänzen
  const y = 0.3 + off;
  l.push(b("nussbaum", "x", "z", [A - T, T, tiefe], [-(A - T) / 2 - T, y + T / 2, 0], 2, { durchlaufend: true, fase: 0.00015 }));
  for (let i = 0; i < n; i++) {
    const z = -tiefe / 2 + teilung * (i + 0.5);
    l.push(b("nussbaum", "x", "z", [T + 0.001, T, breit], [-T / 2, y + T / 2, z], 2, { durchlaufend: true, fase: 0.00015, zinken: { entlang: "x", quer: "z", auf: 0.66 } }));
  }
  // stehendes Brett mit Zapfen
  l.push(b("esche", "y", "z", [T, 0.3, tiefe], [-T / 2, 0.15, 0], 4, { durchlaufend: true, fase: 0.00015 }));
  for (let i = 0; i <= n; i++) {
    const rand = i === 0 || i === n;
    const w = teilung - breit;
    const z = -tiefe / 2 + teilung * i + (i === 0 ? w / 4 : i === n ? -w / 4 : 0);
    const aussen = (teilung - breit) / (teilung - breit * 0.66);
    l.push(b("esche", "y", "z", [T, T, rand ? w / 2 : teilung - breit * 0.66], [-T / 2, 0.3 + T / 2, z], 4, { durchlaufend: true, fase: 0.00015, ...(rand ? {} : { zinken: { entlang: "x", quer: "z", auf: 1 } }) }));
    if (!rand) { const p = l[l.length - 1]; p.mass = [T, T, w]; p.zinken = { entlang: "x", quer: "z", auf: 1 / aussen }; }
  }
  return { bretter: l, kamera: [0.78, 0.8, 0.95], blick: [-0.12, 0.175, 0.0], mitte: [-0.1, 0.2, 0], radius: 0.55, fov: 25, fein: true };
}

/* Stuhl, ein Bein ausgezogen */
function stuhl(): Motiv {
  const h: Holz = "esche";
  const l: MBrett[] = [];
  l.push(b(h, "x", "z", [0.45, 0.026, 0.43], [0, 0.455, 0], 5, { fase: 0.006 }));
  const bein = (a: number, zz: number, hoch: number, dx = 0, dz = 0, dy = 0) => l.push(b(h, "y", "x", [0.036, hoch, 0.036], [a * 0.19 + dx, hoch / 2 + dy, zz + dz], 11 + a + zz * 10, { fase: 0.005, konus: 0.72, neigung: [a * 0.02, zz > 0 ? 0.03 : -0.055] }));
  bein(-1, 0.175, 0.44); bein(1, 0.175, 0.44, 0.13, 0.13, 0); bein(-1, -0.19, 0.86); bein(1, -0.19, 0.86);
  for (const a of [-1, 1]) l.push(b(h, "z", "y", [0.02, 0.05, 0.33], [a * 0.19, 0.415, -0.008], 21 + a, { fase: 0.002 }));
  for (const z of [-0.19, 0.175]) l.push(b(h, "x", "y", [0.345, 0.05, 0.02], [0, 0.415, z], 25 + z * 9, { fase: 0.002 }));
  l.push(b(h, "x", "y", [0.35, 0.12, 0.02], [0, 0.77, -0.19], 28, { fase: 0.005 }));
  l.push(b(h, "x", "y", [0.35, 0.036, 0.018], [0, 0.6, -0.193], 29, { fase: 0.004 }));
  const duebel: Stueck[] = [];
  const pin = (x: number, y: number, z: number, x_: boolean) => { const g = new THREE.CylinderGeometry(0.0055, 0.0055, 0.05, 16); if (x_) g.rotateZ(Math.PI / 2); else g.rotateX(Math.PI / 2); duebel.push({ g: g.translate(x, y, z), farbe: "#c99f63" }); };
  for (const y of [0.402, 0.428]) { pin(0.178, y, 0.175, true); pin(0.19, y, 0.162, false); }
  return { bretter: l, farbig: duebel, rauheit: 0.7, kamera: [1.25, 1.12, 2.25], blick: [0.04, 0.42, 0.02], mitte: [0, 0.45, 0], radius: 0.75, fov: 25.5 };
}

const HERO: Partial<Plan> & { typ: "sideboard" } = { typ: "sideboard", breite: 220, hoehe: 74, tiefe: 45, holz: "nussbaum", spalten: 4, front: "gemischt" };

/* Vorlagen im gleichen Massstab von vorn; Bildbreite = Möbel + 30 cm */
const vorlage = (n: keyof typeof VORLAGEN): Motiv => {
  const p = VORLAGEN[n], B = p.breite / 100, sicht = B + 0.3, H = vorlageHoehe(n), y = H / 2 - 0.15;
  const m = ausPlan(p);
  // Stühle an den Kopfseiten würden den Massstab der Reihe verfälschen
  if (p.typ === "tisch") m.bretter = m.bretter.filter((t) => t.holz !== "#23282b" || Math.abs(t.ort[0]) < B / 2 - 0.12);
  return { ...m, ...front(sicht, 9, sicht / H, y, p.tiefe / 200, 1.5 - y), licht: -0.1, mitte: [0, 1, 0], radius: 1.9 };
};
export const vorlageHoehe = (n: keyof typeof VORLAGEN) => VORLAGEN[n].hoehe / 100 + (n === "buecherwand" ? 0.2 : 0.5);

export const motive: Record<string, () => Motiv> = {
  "bohle-eiche": () => bohle("eiche"), "bohle-nussbaum": () => bohle("nussbaum"), "bohle-esche": () => bohle("esche"), "bohle-fichte": () => bohle("fichte"),
  "holz-eiche": () => liegend("eiche"), "holz-nussbaum": () => liegend("nussbaum"), "holz-esche": () => liegend("esche"), "holz-fichte": () => liegend("fichte"),
  kueche, tuer, zinken, stuhl,
  // 2.6 m Sicht bei 2.2 m Möbel: der Meterstab auf der Seite rechnet damit
  hero: () => ({ ...ausPlan(HERO), ...front(2.6, 7, 2.6 / 1.2, 0.5, 0.225, 1.2), licht: -0.12, mitte: [0, 0.5, 0], radius: 1.7 }),
  "vorlage-buecherwand": () => vorlage("buecherwand"), "vorlage-lowboard": () => vorlage("lowboard"), "vorlage-esstisch": () => vorlage("esstisch"), "vorlage-schuhregal": () => vorlage("schuhregal"),
};
