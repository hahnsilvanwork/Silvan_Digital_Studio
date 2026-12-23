"use client";
import { bereinigen, franken, HOLZ, richtpreis, STANDARD, type Plan } from "@/lib/moebel";
import { bild } from "@/lib/pfad";
import { hin, planSetzen } from "@/lib/stand";
import { VORLAGEN } from "@/lib/vorlagen";

const REIHE: { id: keyof typeof VORLAGEN; name: string; datei: string; hoch: number; breit: number }[] = [
  { id: "buecherwand", name: "Bücherwand", datei: "vorlage-buecherwand-900.webp", breit: 900, hoch: 800 },
  { id: "lowboard", name: "Lowboard", datei: "vorlage-lowboard-700.webp", breit: 700, hoch: 367 },
  { id: "esstisch", name: "Esstisch", datei: "vorlage-esstisch-760.webp", breit: 760, hoch: 413 },
  { id: "schuhregal", name: "Schuhregal", datei: "vorlage-schuhregal-400.webp", breit: 400, hoch: 500 },
];

/** Alle Bilder zeigen Möbelbreite plus 30 cm. Gleiche Breite pro Zentimeter ergibt den gleichen Massstab. */
export function Vorlagen() {
  return (
    <ul className="vorlagen">
      {REIHE.map(({ id, name, datei, breit, hoch }) => {
        const p: Plan = bereinigen({ ...STANDARD[VORLAGEN[id].typ], ...VORLAGEN[id] });
        return (
          <li key={id} style={{ "--cm": p.breite + 30 } as React.CSSProperties}>
            <img src={bild(datei)} alt={`${name} in ${HOLZ[p.holz].name}, Ansicht von vorn`} width={breit} height={hoch} loading="lazy" />
            <div className="vorlage-text">
              <h3>{name}</h3>
              <p>{HOLZ[p.holz].name}, <span className="ganz">{p.breite} × {p.hoehe} × {p.tiefe} cm</span><br />Richtpreis {franken(richtpreis(p).total)}</p>
              <button type="button" className="textknopf" onClick={() => { planSetzen(p); hin("planer"); }}>Umbauen<span className="nur-vorlesen">: {name} im Planer öffnen</span></button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
