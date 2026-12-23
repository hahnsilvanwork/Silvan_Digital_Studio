"use client";
import { useState } from "react";
import Link from "@/components/Weg";
import { Foto } from "./Foto";

/** Punkte im Bild: x und y im Originalfoto, umgerechnet auf den breiten und den hohen Ausschnitt. */
const STUECKE = [
  { id: "tisch", name: "Esstisch", x: 0.36, y: 0.657, text: "Tischblatt in Ulme, geölt. 240 × 95 cm, Platz für acht.", preis: "ab CHF 4’800", ziel: "/leistungen/#tische" },
  { id: "kueche", name: "Küche", x: 0.585, y: 0.372, text: "Fronten in Eiche, Abdeckung in Kunststein. Griffe aus Aluminium.", preis: "ab CHF 24’000", ziel: "/leistungen/#kuechen" },
  { id: "tuere", name: "Türe", x: 0.222, y: 0.43, text: "Schwarz lackiert, bündig mit der Wand. Auch für alte Rahmen.", preis: "ab CHF 1’900", ziel: "/leistungen/#tueren" },
];
const ort = (x: number, y: number) => ({ "--x": x, "--y": (y - 0.2) / 0.68, "--xh": (x - 0.14) / 0.79, "--yh": (y - 0.16) / 0.8 }) as React.CSSProperties;

export function Raum() {
  const [i, setI] = useState(0);
  const s = STUECKE[i];
  return (
    <div className="raum">
      <div className="raum-bild">
        <Foto name="raum" hoch="raum-hoch" wichtig alt="Heller Wohnraum mit langem Holztisch, kleiner Küche mit Holzfronten und schwarzer Türe" />
        {STUECKE.map((p, k) => (
          <button key={p.id} type="button" className="punkt" style={ort(p.x, p.y)} aria-pressed={k === i} aria-label={`${p.name} im Bild zeigen`} onClick={() => setI(k)}><span /></button>
        ))}
      </div>
      <div className="raum-info" aria-live="polite">
        <div key={s.id}>
          <h2>{s.name}</h2>
          <p>{s.text}</p>
          <p className="raum-preis"><strong>{s.preis}</strong><Link href={s.ziel}>Mehr dazu</Link></p>
        </div>
      </div>
    </div>
  );
}
