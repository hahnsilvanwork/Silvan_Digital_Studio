import test from "node:test";
import assert from "node:assert/strict";
import { ARBEITEN, ausAdresse, rechnen } from "../lib/service.ts";
import { naechsteTage, pruefen } from "../lib/anmeldung.ts";
import { stand } from "../lib/offen.ts";
import { franken, passt, VELOS } from "../lib/velos.ts";

test("Summe und Dauer stimmen", () => {
  assert.deepEqual([rechnen([]).preis, rechnen([]).fertig], [0, ""]);
  assert.equal(rechnen(["platten-vorne", "bremsen"]).preis, 90);
  assert.equal(rechnen(["platten-vorne"]).fertig, "Du kannst darauf warten");
  assert.equal(rechnen(["platten-vorne", "bremsen"]).fertig, "Am gleichen Abend fertig");
});
test("«Einmal alles» rechnet Enthaltenes nicht doppelt", () => {
  assert.equal(rechnen(["service", "schaltung", "licht", "rad"]).preis, 149);
  assert.equal(rechnen(["service", "kette"]).preis, 214);
});
test("Adresse bringt nur bekannte Arbeiten mit", () => {
  assert.deepEqual(ausAdresse("?arbeiten=kette,<script>,bremsen"), ["bremsen", "kette"]);
  assert.deepEqual(ausAdresse(""), []);
  assert.equal(new Set(ARBEITEN.map((a) => a.id)).size, ARBEITEN.length);
});
test("Sonntag, Montag und Feiertage fehlen in der Auswahl", () => {
  const t = naechsteTage(new Date(2026, 11, 23), 5);
  assert.equal(t[0], "Donnerstag, 24. Dezember"); assert.equal(t[1], "Dienstag, 29. Dezember");
  assert.ok(!t.some((x) => /Sonntag|Montag|25\.|26\./.test(x)));
});
test("Formular verlangt das Nötige", () => {
  const leer = { name: "", telefon: "", tag: "", text: "" };
  assert.deepEqual(Object.keys(pruefen(leer, { liste: false, tag: true })), ["text", "tag", "name", "telefon"]);
  assert.deepEqual(pruefen({ name: "Mia", telefon: "079 000 00 00", tag: "Dienstag", text: "" }, { liste: true, tag: true }), {});
});
test("Velos", () => {
  assert.equal(franken(2450), "CHF 2’450"); assert.equal(franken(690), "CHF 690");
  assert.ok(passt(VELOS[0], null) && passt(VELOS[0], 160) && !passt(VELOS[0], 190));
});
test("Offen oder zu", () => {
  assert.deepEqual(stand(3, 600), { offen: true, text: "Jetzt offen bis 18.30 Uhr" });
  assert.equal(stand(6, 960).text, "Wieder offen am Dienstag ab 8 Uhr");
  assert.equal(stand(1, 600).text, "Wieder offen morgen ab 8 Uhr");
  assert.equal(stand(6, 400).text, "Heute ab 9 Uhr offen");
});
