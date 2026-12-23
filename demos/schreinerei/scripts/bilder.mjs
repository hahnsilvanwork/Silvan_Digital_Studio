// Rechnet alle Bilder der Website aus dem eigenen 3D-System: npm run bilder [name ...]
import path from "node:path";
import { mkdir } from "node:fs/promises";
import { sharp, studio, wurzel } from "./aufnahme.mjs";

const ziel = path.join(wurzel, "public/bilder");
await mkdir(ziel, { recursive: true });
const nur = process.argv.slice(2);
// name, Breite, Höhe, ausgelieferte Breiten
const auftrag = [
  ["hero", 2600, 1200, [2000, 1000]],
  ["kueche", 2000, 1440, [1400, 760]],
  ["tuer", 1200, 1560, [900, 520]],
  ["zinken", 1600, 1280, [1200, 640]],
  ["stuhl", 1300, 1480, [900, 520]],
  ...["eiche", "nussbaum", "esche", "fichte"].flatMap((h) => [[`bohle-${h}`, 660, 2000, [420]], [`holz-${h}`, 2000, 980, [1400, 720]]]),
  ["vorlage-buecherwand", 1620, 1440, [900]], ["vorlage-lowboard", 1260, 660, [700]], ["vorlage-esstisch", 1380, 750, [760]], ["vorlage-schuhregal", 720, 900, [400]],
].filter(([n]) => !nur.length || nur.includes(n));

const s = await studio();
for (const [name, b, h, breiten] of auftrag) {
  const png = await s.aufnahme(name, b, h, 256);
  for (const w of breiten) {
    const info = await sharp(png).resize({ width: w }).webp({ quality: 82, alphaQuality: 88, effort: 6 }).toFile(path.join(ziel, `${name}-${w}.webp`));
    console.log(name, w, info.height, Math.round(info.size / 1024) + " KB");
  }
}
const planer = [
  ["planer", 1400, 1120, { typ: "regal" }, { masse: true, eingeraeumt: true }],
  ["aufbau", 1600, 1240, { typ: "sideboard" }, { offen: true }],
];
for (const [name, b, h, plan, opt] of planer) {
  if (nur.length && !nur.includes(name)) continue;
  const info = await sharp(await s.planer(b, h, plan, { ...opt, genug: 256 })).resize({ width: 1000 }).webp({ quality: 80, alphaQuality: 85, effort: 6 }).toFile(path.join(ziel, `${name}.webp`));
  console.log(name, info.height, Math.round(info.size / 1024) + " KB");
}
// Holzmuster für die Auswahl, flächig aus der Bohle geschnitten
for (const h of ["eiche", "nussbaum", "esche", "fichte"]) {
  if (nur.length && !nur.includes("muster")) break;
  await sharp(await s.aufnahme(`bohle-${h}`, 660, 2000, 96)).extract({ left: 90, top: 500, width: 480, height: 320 }).flatten().resize({ width: 240 }).webp({ quality: 80 }).toFile(path.join(ziel, `muster-${h}.webp`));
}
await s.ende();
