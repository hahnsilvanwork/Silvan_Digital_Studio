import test from "node:test";
import assert from "node:assert/strict";
import { alsAdresse, ausAdresse, bereinigen, duebelVon, GRENZEN, richtpreis, spaltenGrenzen, STANDARD, stueckliste, teileVon, reihenGrenzen, plaetze } from "../lib/moebel.ts";
import { kontaktGueltig, LEER, pruefen } from "../lib/anfrage.ts";

const alle = function* () {
  for (const typ of ["regal", "sideboard", "tisch"]) for (const b of [0, 0.5, 1]) for (const h of [0, 0.5, 1]) for (const t of [0, 1]) for (const n of [1, 9]) {
    const g = GRENZEN[typ], m = (k, a) => Math.round(g[k][0] + a * (g[k][1] - g[k][0]));
    for (const laden of [true, false]) for (const front of ["tueren", "schubladen", "gemischt"]) for (const beine of ["gerade", "konisch", "wangen"])
      yield bereinigen({ ...STANDARD[typ], breite: m("breite", b), hoehe: m("hoehe", h), tiefe: m("tiefe", t), reihen: n, spalten: n, laden, front, beine });
  }
};

test("jedes erlaubte Möbel ist baubar und bleibt in seinen Massen", () => {
  let n = 0;
  for (const p of alle()) {
    n++;
    const teile = teileVon(p), ids = new Set(teile.map((t) => t.id));
    assert.equal(ids.size, teile.length, "doppelte Teile " + JSON.stringify(p));
    const max = [0, 0, 0];
    for (const t of teile) {
      assert.ok(t.mass.every((m) => m > 0.0005 && Number.isFinite(m)), `${t.id} ${t.mass} ${JSON.stringify(p)}`);
      for (let a = 0; a < 3; a++) max[a] = Math.max(max[a], Math.abs(a === 1 ? t.ort[1] : t.ort[a]) + t.mass[a] / 2);
      assert.ok(t.ort[1] - t.mass[1] / 2 > -0.001, `${t.id} im Boden`);
    }
    assert.ok(Math.abs(max[0] * 2 - p.breite / 100) < 0.002, `Breite ${max[0] * 2} ${JSON.stringify(p)}`);
    assert.ok(Math.abs(max[1] - p.hoehe / 100) < 0.002, `Höhe ${max[1]}`);
    assert.ok(max[2] * 2 < p.tiefe / 100 + 0.002, `Tiefe ${max[2] * 2}`);
    assert.ok(duebelVon(teile).length < 400);
    const r = richtpreis(p, teile);
    assert.ok(r.total > 300 && r.total < 40000, `${r.total} ${JSON.stringify(p)}`);
  }
  assert.ok(n > 500);
});
test("Tablare werden nie länger als 90 cm", () => {
  for (let b = 40; b <= 300; b++) for (const t of teileVon(bereinigen({ ...STANDARD.regal, breite: b, spalten: 1 }))) if (t.name === "Tablar") assert.ok(t.mass[0] <= 0.9);
});
test("Grenzen sind nie verkehrt", () => {
  for (const typ of ["regal", "sideboard"]) for (let b = 40; b <= 300; b++) { const [a, c] = spaltenGrenzen({ typ, breite: b }); assert.ok(a <= c); }
  for (let h = 40; h <= 240; h++) { const [a, c] = reihenGrenzen({ hoehe: h }); assert.ok(a <= c); }
});
test("Adresse hin und zurück", () => {
  for (const p of Object.values(STANDARD)) assert.deepEqual(ausAdresse("?" + alsAdresse(p)), p);
  assert.equal(ausAdresse(""), null);
  assert.equal(ausAdresse("?m=toString&holz=constructor").typ, "regal");
  assert.equal(ausAdresse("?m=regal&b=999").breite, 300);
  assert.equal(ausAdresse("?holz=nussbaum").holz, "nussbaum");
});
test("mehr Holz kostet mehr", () => {
  const p = (x) => richtpreis(bereinigen({ ...STANDARD.regal, ...x })).total;
  assert.ok(p({ breite: 260 }) > p({ breite: 120 }));
  assert.ok(p({ holz: "nussbaum" }) > p({ holz: "fichte" }));
});
test("Stückliste zählt alle Teile", () => {
  for (const p of Object.values(STANDARD)) { const t = teileVon(p); assert.equal(stueckliste(t).reduce((s, x) => s + x.anzahl, 0), t.length); }
  assert.equal(plaetze(STANDARD.tisch), 8);
});
test("Anfrage prüft Kontakt und Nachricht", () => {
  for (const k of ["a@b.ch", "079 123 45 67", "+41 79 123 45 67"]) assert.ok(kontaktGueltig(k), k);
  for (const k of ["a@b", "hallo", "123", "@x.ch"]) assert.ok(!kontaktGueltig(k), k);
  assert.deepEqual(Object.keys(pruefen(LEER, false)), ["name", "kontakt", "nachricht"]);
  assert.deepEqual(Object.keys(pruefen({ ...LEER, name: "A", kontakt: "a@b.ch" }, true)), []);
});
