/** Aufnahmestudio für die vorproduzierten Bilder. Läuft nur über scripts/bilder.mjs. */
import * as THREE from "three";
import { bereinigen, STANDARD, type Holz, type Plan, type Vec } from "../lib/moebel";
import { Bretterwerk, zusammen } from "../lib/szene/bretter";
import { holzSchneiden } from "../lib/szene/holz";
import { PlanerSzene } from "../lib/szene/planerszene";
import { Studio } from "../lib/szene/studio";
import { motive, type Motiv } from "./motive";

declare global { interface Window { aufnahme: typeof aufnahme; planer: typeof planer; api?: PlanerSzene } }

function leinwand(b: number, h: number) {
  document.body.innerHTML = "";
  const c = document.createElement("canvas");
  c.style.cssText = `display:block;width:${b}px;height:${h}px`;
  document.body.append(c);
  return c;
}

/** Möbel genau so, wie es der Planer zeigt. */
async function planer(b: number, h: number, teil: Partial<Plan> & { typ: Plan["typ"] }, opt: { eingeraeumt?: boolean; offen?: boolean; ansicht?: "schraeg" | "vorne" | "seite" | "nah"; genug?: number } = {}) {
  await document.fonts.load("800 34px Archivo");
  const c = leinwand(b, h);
  const s = new PlanerSzene(c, bereinigen({ ...STANDARD[teil.typ], ...teil }), { ruhig: true, eingeraeumt: opt.eingeraeumt ?? true, genug: opt.genug ?? 160, bewahren: true });
  window.api = s;
  s.zeigen(false);
  s.groesse(b, h);
  if (opt.ansicht) s.ansicht(opt.ansicht);
  if (opt.offen) s.oeffnen(true);
  for (let i = 0; i < 6; i++) s.bewegen(0.05);
  s.studio.bewegt();
  while (s.studio.ruhe());
  const bild = c.toDataURL("image/png");
  s.frei();
  return bild;
}

async function aufnahme(name: string, b: number, h: number, genug = 200) {
  const m: Motiv = motive[name]();
  const c = leinwand(b, h);
  const st = new Studio(c, { genug, bewahren: true, bodenKraft: m.boden ?? 0.74 });
  const werke: Bretterwerk[] = [];
  const gruppen = new Map<string, Motiv["bretter"]>();
  for (const t of m.bretter) { const k = t.holz + (t.lage ? `|${t.lage.elements.join()}` : ""); gruppen.set(k, [...(gruppen.get(k) ?? []), t]); }
  for (const liste of gruppen.values()) {
    const k = liste[0].holz;
    const w = new Bretterwerk();
    let stoffe: THREE.Material[];
    if (k.startsWith("#")) { const s = new THREE.MeshStandardMaterial({ color: k, roughness: 0.6, shadowSide: THREE.DoubleSide }); stoffe = [s, s]; }
    else {
      const holz = holzSchneiden(st.renderer, k as Holz, m.fein ? 8192 : 4096);
      const s = (map: THREE.Texture, r: number) => new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.2, roughness: r, vertexColors: true, shadowSide: THREE.DoubleSide });
      stoffe = [s(holz.laengs, holz.rauheit), s(holz.stirn, 0.78)];
    }
    const netz = new THREE.Mesh(w.bauen(liste), stoffe);
    netz.castShadow = netz.receiveShadow = true; netz.frustumCulled = false;
    if (liste[0].lage) { netz.matrixAutoUpdate = false; netz.matrix.copy(liste[0].lage); }
    st.szene.add(netz); werke.push(w);
  }
  for (const g of m.fertig ?? []) {
    const n = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, shadowSide: THREE.DoubleSide }));
    n.castShadow = n.receiveShadow = true; st.szene.add(n);
  }
  if (m.farbig?.length) {
    const n = new THREE.Mesh(zusammen(m.farbig), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: m.rauheit ?? 0.55, shadowSide: THREE.DoubleSide }));
    n.castShadow = n.receiveShadow = true; st.szene.add(n);
  }
  if (m.metall?.length) {
    const n = new THREE.Mesh(zusammen(m.metall), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 1 }));
    n.castShadow = n.receiveShadow = true; st.szene.add(n);
  }
  if (m.ohneBoden) st.boden.visible = false;
  const k = st.kamera;
  k.fov = m.fov ?? 24;
  st.groesse(b, h, 1);
  const v = (a: Vec) => new THREE.Vector3(...a);
  k.position.copy(v(m.kamera)); k.lookAt(v(m.blick)); k.near = 0.05; k.far = 60; k.updateProjectionMatrix(); k.updateMatrixWorld();
  st.drehung = m.licht ?? Math.atan2(m.kamera[0] - m.blick[0], m.kamera[2] - m.blick[2]) - 0.12;
  st.rahmen(v(m.mitte ?? m.blick), m.radius ?? 1.6);
  st.bewegt();
  while (st.ruhe());
  const bild = c.toDataURL("image/png");
  st.frei();
  return bild;
}
window.aufnahme = aufnahme;
window.planer = planer;
