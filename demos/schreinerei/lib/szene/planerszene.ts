/** Die bewegliche Szene im Möbelplaner. */
import * as THREE from "three";
import { duebelVon, teileVon, type Duebel, type Holz, type Plan, type Teil, type Vec } from "../moebel";
import { Bretterwerk, type Brett } from "./bretter";
import { deko, stuehle } from "./deko";
import { holzSchneiden, type Holzbild } from "./holz";
import { Studio } from "./studio";

export type Ansicht = "schraeg" | "vorne" | "seite" | "nah";
const WINKEL: Record<Ansicht, [number, number]> = { schraeg: [31, 15], vorne: [0, 7], seite: [84, 9], nah: [34, 24] };
const RAD = Math.PI / 180;

export type Schild = { k: "breite" | "hoehe" | "tiefe"; x: number; y: number; da: boolean };

type Stand = { teil: Teil; mass: Vec; ort: Vec; geht: boolean };

/** Doppelmeter als Textur: 3 Meter mit Teilung in Zentimetern. */
function meterstab(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 4096; c.height = 56;
  const x = c.getContext("2d")!, cm = c.width / 300;
  x.fillStyle = "#ffc61a"; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = "#15191b";
  for (let i = 1; i < 300; i++) {
    const h = i % 10 === 0 ? 56 : i % 5 === 0 ? 24 : 14;
    x.fillRect(i * cm - 0.9, 0, i % 10 === 0 ? 2.4 : 1.8, h);
  }
  x.font = "800 34px Archivo, Arial, sans-serif"; x.textAlign = "right"; x.textBaseline = "alphabetic";
  for (let i = 10; i < 300; i += 10) x.fillText(String(i), i * cm - 5, 51);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export class PlanerSzene {
  studio: Studio;
  private brett = new Bretterwerk();
  private stuhl = new Bretterwerk();
  private netz: THREE.Mesh;
  private stuhlNetz: THREE.Mesh;
  private dekoNetz: THREE.Mesh | null = null;
  private duebelNetz: THREE.InstancedMesh;
  private duebel: Duebel[] = [];
  private stoffe: [THREE.MeshStandardMaterial, THREE.MeshStandardMaterial];
  private farbig = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, shadowSide: THREE.DoubleSide });
  private hoelzer = new Map<Holz, Holzbild>();
  private massStab: { m: THREE.Mesh; t: THREE.Texture; l: number }[] = [];
  private staende = new Map<string, Stand>();
  private plan: Plan;
  private offen = 0; private offenZiel = 0;
  private az = WINKEL.schraeg[0] * RAD; private azZiel = this.az;
  private el = WINKEL.schraeg[1] * RAD; private elZiel = this.el;
  private nah = 0; private nahZiel = 0;
  private abstand = 0; private blick = new THREE.Vector3();
  private seiteX = 1; private seiteZ = 1;
  private laeuft = 0; private zuletzt = 0; private sichtbar = true;
  private schmutzig = true; private dekoDran = 0; private dekoAn = true;
  private kosten = 16; private stufe = 1;
  private weg = false;
  private ruhig: boolean;
  private fein: boolean;
  private gewaehlt: Ansicht | null = "schraeg";
  schilder?: (s: Schild[]) => void;

  constructor(canvas: HTMLCanvasElement, plan: Plan, opt: { ruhig: boolean; eingeraeumt: boolean; genug?: number; bewahren?: boolean }) {
    this.plan = plan;
    this.ruhig = opt.ruhig;
    this.dekoAn = opt.eingeraeumt;
    this.fein = !window.matchMedia("(pointer: coarse)").matches;
    this.studio = new Studio(canvas, { genug: opt.genug ?? (this.fein ? 72 : 48), bewahren: opt.bewahren });
    const holz = this.holz(plan.holz);
    const stoff = (map: THREE.Texture, r: number) => new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.2, roughness: r, vertexColors: true, shadowSide: THREE.DoubleSide });
    this.stoffe = [stoff(holz.laengs, holz.rauheit), stoff(holz.stirn, 0.78)];
    const s = this.studio.szene;
    this.netz = new THREE.Mesh(this.brett.geometrie, this.stoffe);
    const gebeizt = new THREE.MeshStandardMaterial({ color: "#23282b", roughness: 0.55, shadowSide: THREE.DoubleSide });
    this.stuhlNetz = new THREE.Mesh(this.stuhl.geometrie, [gebeizt, gebeizt]);
    this.duebelNetz = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.005, 0.005, 0.046, 12), new THREE.MeshStandardMaterial({ color: "#d8b98a", roughness: 0.7 }), 400);
    this.duebelNetz.count = 0;
    for (const m of [this.netz, this.stuhlNetz, this.duebelNetz]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; s.add(m); }

    const bild = meterstab();
    const gelb = new THREE.MeshStandardMaterial({ color: "#ffc61a", roughness: 0.6 });
    for (let i = 0; i < 3; i++) {
      const t = i ? bild.clone() : bild;
      const oben = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 });
      const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.004, 0.036).translate(0.5, 0.002, 0), [gelb, gelb, oben, gelb, gelb, gelb]);
      m.castShadow = m.receiveShadow = true;
      s.add(m);
      this.massStab.push({ m, t, l: 0 });
    }
    this.setzen(plan, true);
  }

  private holz(h: Holz): Holzbild {
    let b = this.hoelzer.get(h);
    if (!b) {
      // höchstens zwei Hölzer gleichzeitig im Grafikspeicher
      if (this.hoelzer.size >= 2) { const [alt, bild] = [...this.hoelzer].find(([k]) => k !== this.plan.holz)!; bild.frei(); this.hoelzer.delete(alt); }
      b = holzSchneiden(this.studio.renderer, h, this.fein ? 4096 : 2048);
      this.hoelzer.set(h, b);
    }
    return b;
  }

  setzen(plan: Plan, sofort = false) {
    const alt = this.plan;
    if (plan.holz !== alt.holz) {
      this.studio.festhalten();
      const b = this.holz(plan.holz);
      this.stoffe[0].map = this.stoffe[0].bumpMap = b.laengs; this.stoffe[0].roughness = b.rauheit;
      this.stoffe[1].map = this.stoffe[1].bumpMap = b.stirn;
    }
    this.plan = plan;
    const nurHolz = !sofort && (Object.keys(plan) as (keyof Plan)[]).every((k) => k === "holz" || plan[k] === alt[k]);
    if (nurHolz) { this.wecken(); return; }
    if (this.gewaehlt) { this.elZiel = this.hoehenwinkel(this.gewaehlt) * RAD; if (sofort || this.ruhig) this.el = this.elZiel; }
    const teile = teileVon(plan);
    const ids = new Set(teile.map((t) => t.id));
    const direkt = sofort || this.ruhig;
    for (const t of teile) {
      const da = this.staende.get(t.id);
      const l = t.laengs === "x" ? 0 : t.laengs === "y" ? 1 : 2;
      if (!da || direkt || da.teil.laengs !== t.laengs) {
        const mass: Vec = [...t.mass];
        if (!direkt) mass[l] *= 0.02;
        this.staende.set(t.id, { teil: t, mass, ort: [...t.ort], geht: false });
      } else { da.teil = t; da.geht = false; }
    }
    for (const [id, s] of this.staende) if (!ids.has(id)) { if (direkt) this.staende.delete(id); else s.geht = true; }
    this.duebel = duebelVon(teile);
    this.dekoWeg();
    this.schmutzig = true;
    this.wecken();
  }

  eingeraeumt(an: boolean) { this.dekoAn = an; if (!an) this.dekoWeg(); else this.dekoDran = 1; this.schmutzig = true; this.wecken(); }
  oeffnen(an: boolean) {
    this.offenZiel = an ? 1 : 0;
    if (an) this.dekoWeg();
    if (an && this.nahZiel) this.ansicht("schraeg");
    if (this.gewaehlt) { this.elZiel = this.hoehenwinkel(this.gewaehlt) * RAD; if (this.ruhig) this.el = this.elZiel; }
    if (this.ruhig) this.offen = this.offenZiel;
    this.schmutzig = true; this.wecken();
  }
  /** Hohe Möbel zeigt die Kamera fast auf Augenhöhe, niedrige von leicht oben. */
  private hoehenwinkel(a: Ansicht) {
    const e = WINKEL[a][1];
    if (a === "nah") return e;
    return Math.max(4, e - Math.max(0, this.plan.hoehe - 80) * 0.055) + (this.offenZiel ? 7 : 0);
  }
  ansicht(a: Ansicht) {
    this.gewaehlt = a;
    const [z] = WINKEL[a];
    const e = this.hoehenwinkel(a);
    // auf dem kürzesten Weg drehen
    const voll = Math.PI * 2, d = ((((z * RAD - this.azZiel) % voll) + voll * 1.5) % voll) - Math.PI;
    this.azZiel += d; this.elZiel = e * RAD; this.nahZiel = a === "nah" ? 1 : 0;
    if (this.ruhig) { this.az = this.azZiel; this.el = this.elZiel; this.nah = this.nahZiel; this.abstand = 0; }
    this.schmutzig = true; this.wecken();
  }
  drehen(dx: number, dy: number) {
    this.gewaehlt = null;
    this.azZiel -= dx; this.elZiel = Math.min(1.25, Math.max(0.03, this.elZiel + dy));
    this.schmutzig = true; this.wecken();
  }

  private dekoWeg() {
    if (this.dekoNetz) { this.studio.szene.remove(this.dekoNetz); this.dekoNetz.geometry.dispose(); this.dekoNetz = null; }
    this.stuhlNetz.visible = false;
    this.dekoDran = this.dekoAn ? 1 : 0;
  }
  private dekoHin() {
    this.dekoDran = 0;
    const g = deko(this.plan, teileVon(this.plan));
    if (g) {
      this.dekoNetz = new THREE.Mesh(g, this.farbig);
      this.dekoNetz.castShadow = this.dekoNetz.receiveShadow = true;
      this.studio.szene.add(this.dekoNetz);
    }
    const st = stuehle(this.plan);
    this.stuhlNetz.visible = st.length > 0;
    if (st.length) this.stuhlNetz.geometry = this.stuhl.bauen(st);
  }

  groesse(b: number, h: number) {
    if (b < 2 || h < 2) return;
    this.studio.groesse(b, h, Math.min(2, window.devicePixelRatio || 1));
    this.schmutzig = true; this.abstand = 0; this.wecken();
  }
  zeigen(an: boolean) { this.sichtbar = an; if (an) this.wecken(); else { cancelAnimationFrame(this.laeuft); this.laeuft = 0; } }
  wecken() { if (!this.laeuft && this.sichtbar && !this.weg) { this.zuletzt = 0; this.laeuft = requestAnimationFrame(this.takt); } }

  private takt = (jetzt: number) => {
    this.laeuft = 0;
    if (this.weg) return;
    const roh = this.zuletzt ? jetzt - this.zuletzt : 16;
    const dt = Math.min(0.05, roh / 1000);
    const erstes = !this.zuletzt;
    this.zuletzt = jetzt;
    let weiter: boolean;
    if (this.bewegen(dt)) {
      if (!erstes) {
        this.kosten += (Math.min(120, roh) - this.kosten) * 0.12;
        if (this.kosten > 30 && this.stufe > 0.5) { this.stufe = Math.max(0.5, this.stufe - 0.18); this.kosten = 20; }
        this.studio.bewegtAufloesung(this.stufe);
      }
      this.studio.bewegt();
      weiter = true;
    } else weiter = this.studio.ruhe();
    if (weiter) this.laeuft = requestAnimationFrame(this.takt);
  };

  /** Rechnet einen Schritt weiter. true, solange sich etwas bewegt. */
  bewegen(dt: number): boolean {
    let regt = this.schmutzig;
    this.schmutzig = false;
    const f = this.ruhig ? 1 : 1 - Math.exp(-dt * 10);
    let bauen = regt;
    for (const [id, s] of this.staende) {
      const l = s.teil.laengs === "x" ? 0 : s.teil.laengs === "y" ? 1 : 2;
      let rest = 0;
      for (let a = 0; a < 3; a++) {
        const zm = s.geht && a === l ? 0 : s.teil.mass[a];
        const dm = zm - s.mass[a], dp = s.teil.ort[a] - s.ort[a];
        rest = Math.max(rest, Math.abs(dm), Math.abs(dp));
        s.mass[a] += dm * (s.geht ? Math.min(1, f * 2) : f); s.ort[a] += dp * f;
      }
      // Wegfallende Bretter verschwinden, bevor sie als Stummel in der Luft hängen
      if (s.geht && s.mass[l] < 0.12 * s.teil.mass[l]) { this.staende.delete(id); regt = bauen = true; continue; }
      if (rest > 0.0004) { regt = bauen = true; }
      else if (rest > 0) { s.mass = [...s.teil.mass]; s.ort = [...s.teil.ort]; bauen = true; if (s.geht) this.staende.delete(id); else if (rest > 0.00005) regt = true; }
    }
    if (this.offen !== this.offenZiel) {
      // Zeitgeber statt Feder, damit das Auffahren ein klares Ende hat
      const schritt = dt / 1.15;
      this.offen = this.offenZiel > this.offen ? Math.min(1, this.offen + schritt) : Math.max(0, this.offen - schritt);
      regt = bauen = true;
    }
    if (!bauen && this.dekoDran && this.offen === 0) { this.dekoHin(); regt = true; }
    if (bauen) this.bretterBauen();
    if (this.kameraFuehren(f)) regt = true;
    if (regt) this.masseLegen();
    return regt;
  }

  private bretterBauen() {
    const liste: Brett[] = [];
    const versatz = new Map<string, Vec>();
    const o = this.offen;
    for (const [id, s] of this.staende) {
      if (Math.min(...s.mass) <= 0.0005) continue;
      const e = o === 0 ? 0 : THREE.MathUtils.smootherstep(o * 1.45 - s.teil.folge * 0.45, 0, 1);
      const v: Vec = [s.teil.auszug[0] * e, s.teil.auszug[1] * e, s.teil.auszug[2] * e];
      versatz.set(id, v);
      liste.push({ ...s.teil, mass: s.mass, ort: [s.ort[0] + v[0], s.ort[1] + v[1], s.ort[2] + v[2]], ruhe: s.teil.ort });
    }
    this.netz.geometry = this.brett.bauen(liste);
    let n = 0;
    if (o > 0) {
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), eins = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
      for (const d of this.duebel.slice(0, 400)) {
        const v = versatz.get(d.an);
        if (!v) continue;
        q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.richtung === "x" ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1));
        m.compose(p.set(d.ort[0] + v[0], d.ort[1] + v[1], d.ort[2] + v[2]), q, eins);
        this.duebelNetz.setMatrixAt(n++, m);
      }
      this.duebelNetz.instanceMatrix.needsUpdate = true;
    }
    this.duebelNetz.count = n;
    this.duebelNetz.visible = n > 0;
  }

  private huelle(): THREE.Box3 {
    const { breite, hoehe, tiefe } = this.plan;
    const B = breite / 100, H = hoehe / 100, T = tiefe / 100;
    const zu = new THREE.Box3(new THREE.Vector3(-B / 2 - 0.09, 0, -T / 2 - 0.12), new THREE.Vector3(B / 2 + 0.09, H, T / 2 + 0.12));
    if (this.offen > 0 || this.offenZiel > 0) {
      const auf = new THREE.Box3(), v = new THREE.Vector3();
      for (const s of this.staende.values()) for (const a of [-1, 1]) auf.expandByPoint(v.set(...([0, 1, 2].map((k) => s.teil.ort[k] + s.teil.auszug[k] + (a * s.teil.mass[k]) / 2) as Vec)));
      const e = THREE.MathUtils.smoothstep(this.offen, 0, 0.8);
      zu.min.lerp(auf.min, e); zu.max.lerp(auf.max, e);
    } else if (this.stuhlNetz.visible || (this.dekoDran && this.plan.typ === "tisch" && this.plan.hoehe <= 82)) {
      zu.expandByPoint(new THREE.Vector3(B / 2 + 0.24, 0.8, T / 2 + 0.3)); zu.expandByPoint(new THREE.Vector3(-B / 2 - 0.24, 0, -T / 2 - 0.3));
    } else if (this.plan.typ === "sideboard" && this.dekoAn) zu.max.y += 0.26;
    return zu;
  }

  private kameraFuehren(f: number): boolean {
    const g = this.ruhig ? 1 : f * 0.9;
    const da = this.azZiel - this.az, de = this.elZiel - this.el, dn = this.nahZiel - this.nah;
    this.az += da * g; this.el += de * g; this.nah += dn * g;
    const k = this.studio.kamera, h = this.huelle();
    const mitte = h.getCenter(new THREE.Vector3());
    const r = new THREE.Vector3(Math.sin(this.az) * Math.cos(this.el), Math.sin(this.el), Math.cos(this.az) * Math.cos(this.el));
    const rechts = new THREE.Vector3(Math.cos(this.az), 0, -Math.sin(this.az)), hoch = new THREE.Vector3().crossVectors(r, rechts);
    const tv = Math.tan((k.fov * RAD) / 2), th = tv * k.aspect;
    let D = 0; const p = new THREE.Vector3();
    // Rand für die Beschriftung der Masse, in Bildpunkten gedacht
    const { clientWidth: bw, clientHeight: bh } = this.studio.renderer.domElement;
    const rh = this.offen > 0.5 ? 0.94 : Math.max(0.7, 1 - 84 / Math.max(1, bw)), rv = Math.max(0.8, 1 - 44 / Math.max(1, bh));
    for (const x of [h.min.x, h.max.x]) for (const y of [h.min.y, h.max.y]) for (const z of [h.min.z, h.max.z]) {
      p.set(x, y, z).sub(mitte);
      const tief = p.dot(r);
      D = Math.max(D, Math.abs(p.dot(rechts)) / (th * rh) + tief, Math.abs(p.dot(hoch)) / (tv * rv) + tief);
    }
    const B = this.plan.breite / 100, H = this.plan.hoehe / 100, T = this.plan.tiefe / 100;
    if (this.nah > 0.001) {
      const ecke = new THREE.Vector3(Math.min(B / 2, B / 2 - 0.12) * this.seiteX, H - 0.12, (T / 2 - 0.05) * this.seiteZ);
      const n = THREE.MathUtils.smoothstep(this.nah, 0, 1);
      mitte.lerp(ecke, n);
      D = THREE.MathUtils.lerp(D, Math.max(0.95, 0.62 / Math.min(1, k.aspect) + 0.35), n);
    }
    let regt = Math.abs(da) > 0.0006 || Math.abs(de) > 0.0006 || Math.abs(dn) > 0.001;
    if (!this.abstand) { this.abstand = D; this.blick.copy(mitte); regt = true; }
    const dd = D - this.abstand;
    this.abstand += dd * Math.min(1, g * 1.6);
    if (Math.abs(dd) > 0.0015 * D || this.blick.distanceTo(mitte) > 0.0012) regt = true;
    this.blick.lerp(mitte, Math.min(1, g * 1.6));
    k.position.copy(r).multiplyScalar(this.abstand).add(this.blick);
    k.lookAt(this.blick);
    k.near = Math.max(0.05, this.abstand - 5); k.far = this.abstand + 25;
    k.updateProjectionMatrix(); k.updateMatrixWorld();
    this.studio.drehung = this.az - 0.12;
    const kugel = h.getBoundingSphere(new THREE.Sphere());
    this.studio.rahmen(kugel.center, kugel.radius + 0.05);
    return regt;
  }

  private masseLegen() {
    const s = Math.sin(this.az), c = Math.cos(this.az);
    if (Math.abs(s) > 0.06) this.seiteX = Math.sign(s);
    if (Math.abs(c) > 0.06) this.seiteZ = Math.sign(c);
    const { seiteX: sx, seiteZ: sz } = this;
    // laufende Masse lesen, damit der Meterstab mit dem Brett mitwächst
    const seite = this.staende.get("seite1"), blatt = this.staende.get("blatt");
    const p = this.plan;
    const B = seite ? 2 * (seite.ort[0] + seite.mass[0] / 2) : blatt ? blatt.mass[0] : p.breite / 100;
    const deckel = this.staende.get("deckel") ?? blatt;
    const H = p.typ === "regal" && seite ? seite.mass[1] : deckel ? deckel.ort[1] + deckel.mass[1] / 2 : p.hoehe / 100;
    const T = p.tiefe / 100;
    const rest = Math.max(0, 1 - this.offen * 5) * (1 - THREE.MathUtils.smoothstep(this.nah, 0.1, 0.5));
    const achsen = (x: Vec, y: Vec, z: Vec) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(...x), new THREE.Vector3(...y), new THREE.Vector3(...z)));
    const lagen: [number, THREE.Vector3, THREE.Quaternion, THREE.Vector3][] = [
      [B, new THREE.Vector3((-sz * B) / 2, 0, sz * (T / 2 + 0.075)), achsen([sz, 0, 0], [0, 1, 0], [0, 0, sz]), new THREE.Vector3(0, 0, sz * (T / 2 + 0.095))],
      [H, new THREE.Vector3(-sx * (B / 2 + 0.028), 0, sz * (T / 2 - 0.006)), achsen([0, 1, 0], [0, 0, sz], [sz, 0, 0]), new THREE.Vector3(-sx * (B / 2 + 0.05), H / 2, (sz * T) / 2)],
      [T, new THREE.Vector3(sx * (B / 2 + 0.05), 0, (sx * T) / 2), achsen([0, 0, -sx], [0, 1, 0], [sx, 0, 0]), new THREE.Vector3(sx * (B / 2 + 0.07), 0, 0)],
    ];
    const v = new THREE.Vector3();
    const { clientWidth: w, clientHeight: h } = this.studio.renderer.domElement;
    const aus: Schild[] = lagen.map(([l, ort, dreh, anker], i) => {
      const m = this.massStab[i];
      const L = Math.max(0.0001, l * rest);
      m.m.visible = rest > 0.01;
      m.m.position.copy(ort); m.m.quaternion.copy(dreh); m.m.scale.x = L;
      m.t.repeat.x = L / 3;
      v.copy(anker).project(this.studio.kamera);
      return { k: (["breite", "hoehe", "tiefe"] as const)[i], x: THREE.MathUtils.clamp(((v.x + 1) / 2) * w + [0, -sx * sz * 36, sx * sz * 34][i], 37, w - 37), y: THREE.MathUtils.clamp(((1 - v.y) / 2) * h + [17, 0, 12][i], 14, h - 14), da: rest > 0.9 };
    });
    this.schilder?.(aus);
  }

  frei() {
    this.weg = true;
    cancelAnimationFrame(this.laeuft);
    this.brett.frei(); this.stuhl.frei();
    for (const b of this.hoelzer.values()) b.frei();
    this.dekoWeg();
    this.studio.frei();
  }
}
