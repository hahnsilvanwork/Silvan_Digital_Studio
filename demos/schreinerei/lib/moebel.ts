/**
 * Das Möbel als reine Daten: Aus wenigen Massen entstehen alle Bretter.
 * 3D-Szene, Zeichnung, Stückliste und Richtpreis rechnen mit denselben Teilen.
 * Masse in der Konfiguration in Zentimetern, in den Teilen in Metern.
 */

export type Typ = "regal" | "sideboard" | "tisch";
export type Holz = "eiche" | "nussbaum" | "esche" | "fichte";
export type Front = "tueren" | "schubladen" | "gemischt";
export type Beine = "gerade" | "konisch" | "wangen";

export type Plan = {
  typ: Typ;
  breite: number;
  hoehe: number;
  tiefe: number;
  holz: Holz;
  /** Fächer übereinander (nur Regal) */
  reihen: number;
  /** Felder nebeneinander (Regal und Sideboard) */
  spalten: number;
  /** unterste Reihe im Regal mit Schubladen */
  laden: boolean;
  front: Front;
  beine: Beine;
};

export type Achse = "x" | "y" | "z";
export type Vec = [number, number, number];

export type Teil = {
  id: string;
  name: string;
  /** Faserrichtung = Länge des Bretts */
  laengs: Achse;
  /** Richtung der Brettbreite */
  quer: Achse;
  mass: Vec;
  ort: Vec;
  /** Verschiebung in der Explosionsansicht */
  auszug: Vec;
  /** Reihenfolge beim Auseinanderfahren, 0 bis 1 */
  folge: number;
  saat: number;
  /** Maserung läuft über benachbarte Teile weiter */
  durchlaufend?: boolean;
  /** Verjüngung am unteren Ende (1 = keine) */
  konus?: number;
  /** Versatz des unteren Endes */
  neigung?: [number, number];
  fase?: number;
  /** dunkler Innenraum, z. B. Rückwand */
  ton?: number;
  innen?: boolean;
};

export type Duebel = { an: string; ort: Vec; richtung: Achse };

export const HOLZ: Record<
  Holz,
  { name: string; preis: number; dichte: number; kurz: string }
> = {
  eiche: { name: "Eiche", preis: 4200, dichte: 700, kurz: "hart und langlebig" },
  nussbaum: { name: "Nussbaum", preis: 7800, dichte: 640, kurz: "dunkel und ruhig" },
  esche: { name: "Esche", preis: 3600, dichte: 690, kurz: "hell und zäh" },
  fichte: { name: "Fichte", preis: 1900, dichte: 450, kurz: "leicht und günstig" },
};

export const TYP: Record<Typ, string> = {
  regal: "Regal",
  sideboard: "Sideboard",
  tisch: "Esstisch",
};
export const FRONT: Record<Front, string> = {
  tueren: "Türen",
  schubladen: "Schubladen",
  gemischt: "Beides",
};
export const BEINE: Record<Beine, string> = {
  gerade: "Gerade",
  konisch: "Schräg",
  wangen: "Wangen",
};

export type Mass = "breite" | "hoehe" | "tiefe";
export const GRENZEN: Record<Typ, Record<Mass, [number, number]>> = {
  regal: { breite: [40, 300], hoehe: [40, 240], tiefe: [20, 50] },
  sideboard: { breite: [90, 280], hoehe: [50, 110], tiefe: [35, 60] },
  tisch: { breite: [120, 300], hoehe: [70, 110], tiefe: [70, 120] },
};

export const STANDARD: Record<Typ, Plan> = {
  regal: {
    typ: "regal", breite: 180, hoehe: 190, tiefe: 34, holz: "eiche",
    reihen: 5, spalten: 3, laden: true, front: "gemischt", beine: "konisch",
  },
  sideboard: {
    typ: "sideboard", breite: 200, hoehe: 74, tiefe: 45, holz: "nussbaum",
    reihen: 5, spalten: 3, laden: true, front: "gemischt", beine: "konisch",
  },
  tisch: {
    typ: "tisch", breite: 210, hoehe: 75, tiefe: 95, holz: "esche",
    reihen: 5, spalten: 3, laden: true, front: "gemischt", beine: "konisch",
  },
};

/** Ein Brett aus Massivholz hängt über dieser Spannweite sichtbar durch. */
export const SPANNWEITE = 90;

const klemmen = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

export function spaltenGrenzen(p: Pick<Plan, "typ" | "breite">): [number, number] {
  const min = Math.max(p.typ === "sideboard" ? 2 : 1, Math.ceil(p.breite / SPANNWEITE));
  const max = Math.max(min, Math.min(6, Math.floor(p.breite / (p.typ === "sideboard" ? 42 : 28))));
  return [min, max];
}
export function reihenGrenzen(p: Pick<Plan, "hoehe">): [number, number] {
  return [Math.max(1, Math.ceil(p.hoehe / 75)), Math.max(1, Math.min(8, Math.floor(p.hoehe / 24)))];
}

/** Bringt jede Eingabe in einen Bereich, der sich so bauen lässt. */
export function bereinigen(p: Plan): Plan {
  const g = GRENZEN[p.typ];
  const mass = (k: Mass) =>
    klemmen(Math.round(Number.isFinite(p[k]) ? p[k] : STANDARD[p.typ][k]), ...g[k]);
  const q = { ...p, breite: mass("breite"), hoehe: mass("hoehe"), tiefe: mass("tiefe") };
  if (q.typ !== "tisch") q.spalten = klemmen(Math.round(q.spalten) || 1, ...spaltenGrenzen(q));
  if (q.typ === "regal") q.reihen = klemmen(Math.round(q.reihen) || 1, ...reihenGrenzen(q));
  return q;
}

/* ------------------------------------------------------------------ Teile */

const FUGE = 0.003;

function schublade(
  id: string, x: number, y: number, vorn: number, b: number, h: number, t: number,
  auszug: Vec, folge: number, saat: number, boden: number,
): Teil[] {
  const s = 0.012;
  const kh = Math.max(0.05, h - 0.045);
  const kb = b - 0.026;
  const kt = Math.max(0.12, t - 0.04);
  const kz = vorn - 0.02 - kt / 2;
  const ky = y - h / 2 + 0.012 + kh / 2;
  const kasten: Vec = [auszug[0], auszug[1], auszug[2] * 0.55];
  const teil = (n: string, name: string, laengs: Achse, quer: Achse, mass: Vec, ort: Vec): Teil => ({
    id: `${id}-${n}`, name, laengs, quer, mass, ort, auszug: kasten, folge, saat: saat + n.length, innen: true, fase: 0.001,
  });
  return [
    { id: `${id}-front`, name: "Schubladenfront", laengs: "x", quer: "y", mass: [b, h, 0.02], ort: [x, y, vorn - 0.01], auszug, folge, saat: boden, durchlaufend: true },
    teil("li", "Schubladenseite", "z", "y", [s, kh, kt], [x - kb / 2 + s / 2, ky, kz]),
    teil("re", "Schubladenseite", "z", "y", [s, kh, kt], [x + kb / 2 - s / 2, ky, kz]),
    teil("hi", "Schubladenrücken", "x", "y", [kb - 2 * s, kh, s], [x, ky, kz - kt / 2 + s / 2]),
    teil("boden", "Schubladenboden", "x", "z", [kb - 2 * s, 0.008, kt - s], [x, ky - kh / 2 + 0.012, kz + s / 2]),
  ];
}

function regal(p: Plan): Teil[] {
  const B = p.breite / 100, H = p.hoehe / 100, T = p.tiefe / 100;
  const seite = 0.025, t = 0.022, sockel = H > 0.7 ? 0.06 : 0.03;
  const innen = B - 2 * seite;
  const n = p.spalten, m = p.reihen;
  const feld = (innen - (n - 1) * t) / n;
  const unten = sockel + t, oben = H - t;
  const licht = oben - unten - (m - 1) * t;
  const mitLaden = p.laden && m > 1;
  const erste = mitLaden ? Math.min(0.24, licht / m) : licht / m;
  const rest = m > 1 ? (licht - erste) / (m - 1) : 0;
  const teile: Teil[] = [];
  const tz = T - 0.012;
  const feldX = (c: number) => -innen / 2 + feld / 2 + c * (feld + t);
  const xAus = (x: number) => (x / (B / 2)) * 0.1 * n;
  const lift = 0.085;

  for (const s of [-1, 1])
    teile.push({ id: `seite${s}`, name: "Seite", laengs: "y", quer: "z", mass: [seite, H, T], ort: [s * (B / 2 - seite / 2), H / 2, 0], auszug: [s * (0.24 + 0.1 * n), 0.02, 0], folge: 0, saat: 3 + s });
  teile.push({ id: "boden", name: "Boden", laengs: "x", quer: "z", mass: [innen, t, tz], ort: [0, sockel + t / 2, 0.006], auszug: [0, 0, 0], folge: 0.2, saat: 7 });
  teile.push({ id: "deckel", name: "Deckel", laengs: "x", quer: "z", mass: [innen, t, tz], ort: [0, H - t / 2, 0.006], auszug: [0, lift * (m + 1), 0], folge: 0.1, saat: 9 });
  teile.push({ id: "sockel", name: "Sockelblende", laengs: "x", quer: "y", mass: [innen, sockel, 0.018], ort: [0, sockel / 2, T / 2 - 0.035], auszug: [0, 0, 0.3], folge: 0.3, saat: 11 });
  teile.push({ id: "rueck", name: "Rückwand", laengs: "y", quer: "x", mass: [innen, H - sockel, 0.009], ort: [0, sockel + (H - sockel) / 2, -T / 2 + 0.0065], auszug: [0, lift, -0.42], folge: 0.15, saat: 13, ton: 0.94, fase: 0.0005 });
  for (let c = 1; c < n; c++) {
    const x = feldX(c) - feld / 2 - t / 2;
    teile.push({ id: `mitte${c}`, name: "Mittelseite", laengs: "y", quer: "z", mass: [t, oben - unten, tz - 0.004], ort: [x, (oben + unten) / 2, 0.004], auszug: [xAus(x), lift * (m / 2), 0], folge: 0.35, saat: 20 + c });
  }
  for (let r = 1; r < m; r++) {
    const y = unten + erste + (r - 1) * (rest + t) + t / 2;
    for (let c = 0; c < n; c++)
      teile.push({ id: `tablar${r}-${c}`, name: "Tablar", laengs: "x", quer: "z", mass: [feld, t, tz - 0.006], ort: [feldX(c), y, 0.003], auszug: [xAus(feldX(c)), lift * r, 0], folge: 0.3 + 0.4 * (r / m), saat: 40 + r * 7 + c });
  }
  if (mitLaden)
    for (let c = 0; c < n; c++)
      teile.push(...schublade(`lade${c}`, feldX(c), unten + (erste - 0.022) / 2 + FUGE / 2, T / 2 - 0.003, feld - 2 * FUGE, erste - 0.022 - FUGE, tz, [xAus(feldX(c)), 0.02, 0.42], 0.05 * c, 70 + c * 5, 1), griffleiste(`griff${c}`, feldX(c), unten + erste - 0.013, T / 2 - 0.034, feld, 0.026, [xAus(feldX(c)), lift * 0.5, 0.06]));
  return teile;
}

/** Zurückgesetzte Leiste hinter der Griffmulde. Sie macht aus der Lücke eine klare Schattenfuge. */
const griffleiste = (id: string, x: number, y: number, z: number, b: number, h: number, auszug: Vec): Teil => ({
  id, name: "Griffleiste", laengs: "x", quer: "y", mass: [b, h, 0.012], ort: [x, y, z], auszug, folge: 0.35, saat: 61, ton: 0.3, fase: 0.001, innen: true,
});

function feldArt(front: Front, c: number, n: number): "tuer" | "lade" {
  if (front === "tueren") return "tuer";
  if (front === "schubladen") return "lade";
  if (n === 2) return c === 0 ? "tuer" : "lade";
  return c === 0 || c === n - 1 ? "tuer" : "lade";
}

function sideboard(p: Plan): Teil[] {
  const B = p.breite / 100, H = p.hoehe / 100, T = p.tiefe / 100;
  const t = 0.022, deck = 0.026;
  const fuss = Math.min(0.17, H * 0.21);
  const n = p.spalten;
  const innen = B - 2 * t;
  const feld = (innen - (n - 1) * t) / n;
  const kh = H - deck - fuss;
  const unten = fuss + t, oben = H - deck;
  const licht = oben - unten;
  const teile: Teil[] = [];
  const feldX = (c: number) => -innen / 2 + feld / 2 + c * (feld + t);
  const xAus = (x: number) => (x / (B / 2)) * 0.1 * n;

  teile.push({ id: "deckel", name: "Deckblatt", laengs: "x", quer: "z", mass: [B, deck, T], ort: [0, H - deck / 2, 0], auszug: [0, 0.42, 0], folge: 0, saat: 5, fase: 0.0025 });
  for (const s of [-1, 1])
    teile.push({ id: `seite${s}`, name: "Seite", laengs: "y", quer: "z", mass: [t, kh, T - 0.006], ort: [s * (B / 2 - t / 2), fuss + kh / 2, 0], auszug: [s * (0.16 + 0.1 * n), 0.13, 0], folge: 0.1, saat: 3 + s });
  teile.push({ id: "boden", name: "Boden", laengs: "x", quer: "z", mass: [innen, t, T - 0.02], ort: [0, fuss + t / 2, 0], auszug: [0, 0.1, 0], folge: 0.2, saat: 7 });
  teile.push({ id: "rueck", name: "Rückwand", laengs: "x", quer: "y", mass: [innen, licht, 0.009], ort: [0, (oben + unten) / 2, -T / 2 + 0.012], auszug: [0, 0.2, -0.5], folge: 0.15, saat: 13, ton: 0.92, fase: 0.0005 });
  for (let c = 1; c < n; c++) {
    const x = feldX(c) - feld / 2 - t / 2;
    teile.push({ id: `mitte${c}`, name: "Mittelseite", laengs: "y", quer: "z", mass: [t, licht, T - 0.05], ort: [x, (oben + unten) / 2, -0.006], auszug: [xAus(x), 0.2, -0.06], folge: 0.3, saat: 20 + c });
  }
  const vorn = T / 2 - 0.006;
  const griff = 0.02;
  for (let c = 0; c < n; c++) {
    const x = feldX(c);
    if (feldArt(p.front, c, n) === "tuer") {
      const h = licht - griff - FUGE;
      teile.push({ id: `tuer${c}`, name: "Tür", laengs: "x", quer: "y", mass: [feld - 2 * FUGE, h, 0.02], ort: [x, unten + FUGE + h / 2, vorn - 0.01], auszug: [xAus(x), 0.13, 0.46], folge: 0.05 * c, saat: 1, durchlaufend: true });
      teile.push({ id: `tablar${c}`, name: "Tablar", laengs: "x", quer: "z", mass: [feld, 0.02, T - 0.07], ort: [x, unten + licht * 0.5, -0.01], auszug: [xAus(x), 0.2, 0.1], folge: 0.4, saat: 40 + c, innen: true });
      teile.push(griffleiste(`griff${c}`, x, oben - 0.014, vorn - 0.034, feld, 0.028, [xAus(x), 0.26, 0.04]));
    } else {
      const k = licht > 0.62 ? 4 : licht > 0.38 ? 3 : 2;
      const teilung = licht / k;
      for (let r = 0; r < k; r++) {
        const h = teilung - griff - FUGE;
        teile.push(...schublade(`lade${c}-${r}`, x, unten + r * teilung + FUGE + h / 2, vorn, feld - 2 * FUGE, h, T - 0.03, [xAus(x), 0.12 + 0.045 * r, 0.62 - (0.34 * r) / Math.max(1, k - 1)], 0.05 * (c + r), 70 + c * 9 + r * 3, 1));
        teile.push(griffleiste(`griff${c}-${r}`, x, unten + (r + 1) * teilung - 0.012, vorn - 0.034, feld, 0.028, [xAus(x), 0.2 + 0.03 * r, 0.0]));
      }
    }
  }
  const reihen = B > 2.1 ? [-1, 0, 1] : [-1, 1];
  for (const a of reihen)
    for (const b of [-1, 1])
      teile.push({ id: `fuss${a}${b}`, name: "Fuss", laengs: "y", quer: "x", mass: [0.042, fuss, 0.042], ort: [a * (B / 2 - 0.13), fuss / 2, b * (T / 2 - 0.075)], auszug: [a * 0.1, 0, b * 0.06], folge: 0.5, saat: 90 + a * 3 + b, konus: 0.6, neigung: [a * 0.028, b * 0.022] });
  return teile;
}

function tisch(p: Plan): Teil[] {
  const B = p.breite / 100, H = p.hoehe / 100, T = p.tiefe / 100;
  const blatt = 0.032;
  const teile: Teil[] = [
    { id: "blatt", name: "Tischblatt", laengs: "x", quer: "z", mass: [B, blatt, T], ort: [0, H - blatt / 2, 0], auszug: [0, 0.34, 0], folge: 0, saat: 5, fase: 0.004 },
  ];
  const h = H - blatt;
  if (p.beine === "wangen") {
    const w = 0.042, tiefe = T * 0.74, x = B / 2 - Math.min(0.38, B * 0.16);
    for (const s of [-1, 1])
      teile.push({ id: `bein${s}`, name: "Wange", laengs: "y", quer: "z", mass: [w, h, tiefe], ort: [s * x, h / 2, 0], auszug: [s * 0.26, 0, 0], folge: 0.2, saat: 3 + s, fase: 0.003 });
    const l = 2 * x - w;
    teile.push({ id: "steg", name: "Steg", laengs: "x", quer: "y", mass: [l, 0.15, 0.03], ort: [0, h - 0.075, 0], auszug: [0, 0.12, 0], folge: 0.35, saat: 31 });
    teile.push({ id: "steg2", name: "Steg", laengs: "x", quer: "y", mass: [l, 0.07, 0.03], ort: [0, 0.19, 0], auszug: [0, 0, 0], folge: 0.35, saat: 33 });
    return teile;
  }
  const schraeg = p.beine === "konisch";
  const bein = schraeg ? 0.066 : 0.075;
  const ex = schraeg ? 0.17 : 0.035 + bein / 2, ez = schraeg ? 0.13 : 0.035 + bein / 2;
  const x = B / 2 - ex, z = T / 2 - ez;
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      teile.push({ id: `bein${a}${b}`, name: "Tischbein", laengs: "y", quer: "x", mass: [bein, h, bein], ort: [a * x, h / 2, b * z], auszug: [a * 0.16, 0, b * 0.14], folge: 0.3, saat: 3 + a * 2 + b, fase: 0.003, ...(schraeg ? { konus: 0.55, neigung: [a * 0.085, b * 0.055] as [number, number] } : {}) });
  const zh = 0.088, zd = 0.022, lx = 2 * x - bein, lz = 2 * z - bein;
  for (const b of [-1, 1])
    teile.push({ id: `zargeL${b}`, name: "Zarge lang", laengs: "x", quer: "y", mass: [lx, zh, zd], ort: [0, h - zh / 2, b * z], auszug: [0, 0.1, b * 0.14], folge: 0.15, saat: 41 + b });
  for (const a of [-1, 1])
    teile.push({ id: `zargeQ${a}`, name: "Zarge quer", laengs: "z", quer: "y", mass: [zd, zh, lz], ort: [a * x, h - zh / 2, 0], auszug: [a * 0.16, 0.1, 0], folge: 0.15, saat: 51 + a });
  return teile;
}

export function teileVon(p: Plan): Teil[] {
  return p.typ === "regal" ? regal(p) : p.typ === "sideboard" ? sideboard(p) : tisch(p);
}

const IDX: Record<Achse, 0 | 1 | 2> = { x: 0, y: 1, z: 2 };

/** Dübel an den Stirnseiten der liegenden Bretter; sichtbar, wenn das Möbel offen ist. */
export function duebelVon(teile: Teil[]): Duebel[] {
  const d: Duebel[] = [];
  for (const t of teile) {
    if (!/^(tablar\d+-|boden|deckel|zarge|steg)/.test(t.id) || t.laengs === "y") continue;
    if (t.id === "deckel" && t.name === "Deckblatt") continue;
    const l = IDX[t.laengs], q = IDX[t.quer];
    const breit = t.mass[q];
    const n = breit > 0.3 ? 3 : 2;
    for (const s of [-1, 1])
      for (let i = 0; i < n; i++) {
        const ort: Vec = [...t.ort];
        ort[l] += s * (t.mass[l] / 2);
        ort[q] += breit * (-0.34 + (0.68 * i) / (n - 1));
        d.push({ an: t.id, ort, richtung: t.laengs });
      }
  }
  return d;
}

/* ----------------------------------------------------- Stückliste und Preis */

export type Posten = { name: string; anzahl: number; laenge: number; breite: number; dicke: number };

export function stueckliste(teile: Teil[]): Posten[] {
  const liste = new Map<string, Posten>();
  for (const t of teile) {
    const l = Math.round(t.mass[IDX[t.laengs]] * 1000);
    const b = Math.round(t.mass[IDX[t.quer]] * 1000);
    const rest = (["x", "y", "z"] as Achse[]).find((a) => a !== t.laengs && a !== t.quer)!;
    const d = Math.round(t.mass[IDX[rest]] * 1000);
    const k = `${t.name}|${l}|${b}|${d}`;
    const da = liste.get(k);
    if (da) da.anzahl++;
    else liste.set(k, { name: t.name, anzahl: 1, laenge: l, breite: b, dicke: d });
  }
  return [...liste.values()].sort((a, b) => b.laenge * b.breite - a.laenge * a.breite);
}

export type Preis = { holz: number; arbeit: number; oberflaeche: number; total: number; stunden: number; gewicht: number };

/** Beispielrechnung mit erfundenen Ansätzen. Kein Preis eines echten Betriebs. */
export function richtpreis(p: Plan, teile = teileVon(p)): Preis {
  let volumen = 0, flaeche = 0, laden = 0, tueren = 0, sichtbar = 0;
  for (const t of teile) {
    const [a, b, c] = t.mass;
    volumen += a * b * c;
    flaeche += 2 * (a * b + b * c + a * c);
    if (t.name === "Schubladenfront") laden++;
    else if (t.name === "Tür") tueren++;
    if (!t.innen) sichtbar++;
  }
  const auf10 = (n: number) => Math.round(n / 10) * 10;
  const stunden = Math.round((p.typ === "tisch" ? 9 : 7) + sichtbar * 0.38 + laden * 1.7 + tueren * 1.3 + (p.beine === "konisch" && p.typ === "tisch" ? 2 : 0));
  const holz = auf10(volumen * 1.4 * HOLZ[p.holz].preis);
  const arbeit = auf10(stunden * 108);
  const oberflaeche = auf10(flaeche * 34);
  const total = Math.round((holz + arbeit + oberflaeche) / 50) * 50;
  return { holz, arbeit, oberflaeche, total, stunden, gewicht: Math.round(volumen * HOLZ[p.holz].dichte) };
}

export const franken = (n: number) => `CHF ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "’")}`;

export const plaetze = (p: Plan) =>
  2 * Math.floor((p.breite - (p.beine === "wangen" ? 50 : 30)) / 60) + (p.tiefe >= 80 && p.beine !== "wangen" ? 2 : 0);

/** Ein Satz, der das geplante Möbel beschreibt. */
export function beschreibung(p: Plan): string {
  const mass = `${p.breite} × ${p.hoehe} × ${p.tiefe} cm`;
  const kopf = `${TYP[p.typ]} in ${HOLZ[p.holz].name}, ${mass}`;
  if (p.typ === "tisch") return `${kopf}, ${{ gerade: "gerade Beine", konisch: "schräge Beine", wangen: "Wangen statt Beine" }[p.beine]}`;
  if (p.typ === "sideboard") return `${kopf}, ${p.spalten} Felder, ${{ tueren: "mit Türen", schubladen: "mit Schubladen", gemischt: "mit Türen und Schubladen" }[p.front]}`;
  const n = p.spalten * p.reihen;
  return `${kopf}, ${n} ${n === 1 ? "Fach" : "Fächer"}${p.laden && p.reihen > 1 ? ", unterste Reihe mit Schubladen" : ""}`;
}

/* ---------------------------------------------------------------- Adresse */

export function alsAdresse(p: Plan): string {
  const q = new URLSearchParams({ m: p.typ, b: `${p.breite}`, h: `${p.hoehe}`, t: `${p.tiefe}`, holz: p.holz });
  if (p.typ === "regal") { q.set("r", `${p.reihen}`); q.set("s", `${p.spalten}`); q.set("l", p.laden ? "1" : "0"); }
  if (p.typ === "sideboard") { q.set("s", `${p.spalten}`); q.set("f", p.front); }
  if (p.typ === "tisch") q.set("x", p.beine);
  return q.toString();
}

export function ausAdresse(suche: string): Plan | null {
  const q = new URLSearchParams(suche);
  const holz = q.get("holz") as Holz | null;
  const typ = q.get("m") as Typ | null;
  if (!typ && !(holz && Object.hasOwn(HOLZ, holz))) return null;
  const basis = { ...STANDARD[typ && Object.hasOwn(TYP, typ) ? typ : "regal"] };
  const zahl = (k: string, d: number) => { const v = q.get(k); return v !== null && /^\d{1,3}$/.test(v) ? Number(v) : d; };
  basis.breite = zahl("b", basis.breite);
  basis.hoehe = zahl("h", basis.hoehe);
  basis.tiefe = zahl("t", basis.tiefe);
  basis.reihen = zahl("r", basis.reihen);
  basis.spalten = zahl("s", basis.spalten);
  if (q.has("l")) basis.laden = q.get("l") === "1";
  if (holz && Object.hasOwn(HOLZ, holz)) basis.holz = holz;
  const f = q.get("f"), x = q.get("x");
  if (f && Object.hasOwn(FRONT, f)) basis.front = f as Front;
  if (x && Object.hasOwn(BEINE, x)) basis.beine = x as Beine;
  return bereinigen(basis);
}
