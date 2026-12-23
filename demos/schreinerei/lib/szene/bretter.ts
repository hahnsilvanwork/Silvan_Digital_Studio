/**
 * Alle Bretter eines Möbels in einer einzigen Geometrie.
 * Jedes Brett ist ein Quader mit feiner Fase; die Fase fängt das Licht und macht
 * aus einem Klotz eine Tischlerkante. Die Maserung folgt der Faserrichtung.
 */
import * as THREE from "three";
import type { Achse, Teil, Vec } from "../moebel";
import { FLAECHE } from "./holz";

const IDX: Record<Achse, number> = { x: 0, y: 1, z: 2 };
const zufall = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

export type Brett = Pick<Teil, "laengs" | "quer" | "saat" | "durchlaufend" | "konus" | "neigung" | "fase" | "ton"> & { mass: Vec; ort: Vec; ruhe?: Vec; /** Verjüngung quer zur Faser, z. B. für Zinken */ zinken?: { entlang: Achse; quer: Achse; auf: number } };

const E: [number, number, number][] = [];
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) E.push([x, y, z]);

export class Bretterwerk {
  geometrie = new THREE.BufferGeometry();
  private platz = 0;
  private pos = new Float32Array(0);
  private nor = new Float32Array(0);
  private uv = new Float32Array(0);
  private far = new Float32Array(0);
  private lang: number[] = [];
  private stirn: number[] = [];
  private v = 0;

  private reservieren(bretter: number) {
    if (bretter <= this.platz) return;
    this.platz = Math.ceil(bretter * 1.4) + 8;
    const n = this.platz * 96;
    this.pos = new Float32Array(n * 3); this.nor = new Float32Array(n * 3);
    this.uv = new Float32Array(n * 2); this.far = new Float32Array(n * 3);
    this.geometrie.dispose();
    this.geometrie = new THREE.BufferGeometry();
    for (const [k, a, s] of [["position", this.pos, 3], ["normal", this.nor, 3], ["uv", this.uv, 2], ["color", this.far, 3]] as const)
      this.geometrie.setAttribute(k, new THREE.BufferAttribute(a, s).setUsage(THREE.DynamicDrawUsage));
  }

  bauen(bretter: Brett[]): THREE.BufferGeometry {
    this.reservieren(bretter.length);
    this.v = 0; this.lang = []; this.stirn = [];
    for (const b of bretter) this.brett(b);
    const g = this.geometrie;
    const index = new Uint32Array(this.lang.length + this.stirn.length);
    index.set(this.lang); index.set(this.stirn, this.lang.length);
    g.setIndex(new THREE.BufferAttribute(index, 1));
    g.clearGroups();
    g.addGroup(0, this.lang.length, 0);
    g.addGroup(this.lang.length, this.stirn.length, 1);
    for (const k of ["position", "normal", "uv", "color"]) g.attributes[k].needsUpdate = true;
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
    return g;
  }

  private brett(b: Brett) {
    const l = IDX[b.laengs], q = IDX[b.quer], d = 3 - l - q;
    const h = [b.mass[0] / 2, b.mass[1] / 2, b.mass[2] / 2];
    const f = Math.min(b.fase ?? 0.0016, Math.min(h[0], h[1], h[2]) * 0.6);
    // Jedes Brett ist ein anderer Zuschnitt; durchlaufende Fronten kommen vom selben Brett.
    const r = b.ruhe ?? b.ort;
    const u0 = b.durchlaufend ? r[l] + 1.5 + b.saat * 0.37 : zufall(b.saat) * FLAECHE.laenge;
    const v0 = b.durchlaufend ? r[q] + b.saat * 0.13 : (Math.floor(zufall(b.saat + 9) * 11) / 11) * FLAECHE.breite + b.mass[q] / 2;
    const ton = (b.ton ?? 1) * (b.durchlaufend ? 1 : 0.965 + 0.07 * zufall(b.saat + 4));

    const punkt = (p: number[], n: number[], art: 0 | 1, flaeche: number): number => {
      const i = this.v++;
      let u: number, w: number;
      if (art === 1) { u = (v0 + p[q]) / FLAECHE.breite; w = (h[d] - p[d]) / FLAECHE.dicke; }
      else {
        u = (u0 + p[l]) / FLAECHE.laenge;
        // Schmalseiten sind um die Kante abgewickelt
        w = (flaeche === q ? v0 + Math.sign(n[q]) * h[q] + (h[d] - p[d]) : v0 + p[q]) / FLAECHE.breite;
      }
      const s = [p[0], p[1], p[2]];
      if (b.konus !== undefined || b.neigung) {
        const t = 0.5 - p[l] / (2 * h[l]);
        const k = 1 + ((b.konus ?? 1) - 1) * t;
        s[q] *= k; s[d] *= k;
        if (b.neigung) { s[0] += b.neigung[0] * t; s[2] += b.neigung[1] * t; }
      }
      if (b.zinken) {
        const e = IDX[b.zinken.entlang];
        s[IDX[b.zinken.quer]] *= 1 + (b.zinken.auf - 1) * (0.5 - p[e] / (2 * h[e]));
      }
      const lg = Math.hypot(n[0], n[1], n[2]);
      for (let a = 0; a < 3; a++) {
        this.pos[i * 3 + a] = s[a] + b.ort[a];
        this.nor[i * 3 + a] = n[a] / lg;
        this.far[i * 3 + a] = ton;
      }
      this.uv[i * 2] = u; this.uv[i * 2 + 1] = w;
      return i;
    };
    const dreieck = (ziel: number[], a: number, c: number, e: number) => {
      // Umlaufsinn aus den Normalen ableiten
      const P = this.pos, N = this.nor;
      const ax = P[c * 3] - P[a * 3], ay = P[c * 3 + 1] - P[a * 3 + 1], az = P[c * 3 + 2] - P[a * 3 + 2];
      const bx = P[e * 3] - P[a * 3], by = P[e * 3 + 1] - P[a * 3 + 1], bz = P[e * 3 + 2] - P[a * 3 + 2];
      const s = (ay * bz - az * by) * (N[a * 3] + N[c * 3] + N[e * 3]) + (az * bx - ax * bz) * (N[a * 3 + 1] + N[c * 3 + 1] + N[e * 3 + 1]) + (ax * by - ay * bx) * (N[a * 3 + 2] + N[c * 3 + 2] + N[e * 3 + 2]);
      if (s >= 0) ziel.push(a, c, e); else ziel.push(a, e, c);
    };
    const viereck = (ziel: number[], a: number, c: number, e: number, g: number) => { dreieck(ziel, a, c, e); dreieck(ziel, a, e, g); };
    const ecke = (s: number[], flaeche: number) => s.map((v, a) => v * (a === flaeche ? h[a] : h[a] - f));

    // sechs Flächen
    for (let a = 0; a < 3; a++) {
      const o = (a + 1) % 3, p = (a + 2) % 3;
      for (const s of [-1, 1]) {
        const n = [0, 0, 0]; n[a] = s;
        const art = a === l ? 1 : 0;
        const pk = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([m, k]) => { const v = [0, 0, 0]; v[a] = s; v[o] = m; v[p] = k; return punkt(ecke(v, a), n, art, a); });
        viereck(art ? this.stirn : this.lang, pk[0], pk[1], pk[2], pk[3]);
      }
    }
    // zwölf gefaste Kanten, Normalen laufen weich von Fläche zu Fläche
    for (let a = 0; a < 3; a++) {
      const o = (a + 1) % 3, p = (a + 2) % 3;
      for (const s of [-1, 1]) for (const t of [-1, 1]) {
        const haupt = o === l ? p : p === l ? o : d;
        const eck = (seite: number, m: number) => {
          const v = [0, 0, 0]; v[a] = m; v[o] = s; v[p] = t;
          const n = [0, 0, 0]; n[o] = seite === o ? s : s * 0.25; n[p] = seite === p ? t : t * 0.25;
          return punkt(ecke(v, seite), n, 0, haupt);
        };
        viereck(this.lang, eck(o, -1), eck(o, 1), eck(p, 1), eck(p, -1));
      }
    }
    for (const s of E) {
      const [a, c, e] = [0, 1, 2].map((k) => punkt(ecke(s, k), s, 0, d));
      dreieck(this.lang, a, c, e);
    }
  }

  frei() { this.geometrie.dispose(); }
}

/** Sammelt fertige Geometrien mit Farbe zu einem Netz (Bücher, Gefässe, Dübel). */
export function zusammen(liste: { g: THREE.BufferGeometry; farbe: string | THREE.Color; m?: THREE.Matrix4 }[]): THREE.BufferGeometry {
  let n = 0, i = 0;
  for (const t of liste) { n += t.g.attributes.position.count; i += t.g.index ? t.g.index.count : t.g.attributes.position.count; }
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), far = new Float32Array(n * 3), idx = new Uint32Array(i);
  let vo = 0, io = 0;
  const v = new THREE.Vector3(), nm = new THREE.Matrix3();
  for (const { g, farbe, m } of liste) {
    const c = new THREE.Color(farbe), p = g.attributes.position, q = g.attributes.normal;
    if (m) nm.getNormalMatrix(m);
    for (let k = 0; k < p.count; k++) {
      v.fromBufferAttribute(p, k); if (m) v.applyMatrix4(m); v.toArray(pos, (vo + k) * 3);
      v.fromBufferAttribute(q, k); if (m) v.applyMatrix3(nm).normalize(); v.toArray(nor, (vo + k) * 3);
      c.toArray(far, (vo + k) * 3);
    }
    if (g.index) for (let k = 0; k < g.index.count; k++) idx[io++] = g.index.getX(k) + vo;
    else for (let k = 0; k < p.count; k++) idx[io++] = k + vo;
    vo += p.count;
    g.dispose();
  }
  const o = new THREE.BufferGeometry();
  o.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  o.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  o.setAttribute("color", new THREE.BufferAttribute(far, 3));
  o.setIndex(new THREE.BufferAttribute(idx, 1));
  return o;
}
