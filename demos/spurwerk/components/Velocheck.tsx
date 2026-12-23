"use client";
import Link from "next/link";
import { useState } from "react";
import { ARBEITEN, rechnen, type Arbeit } from "@/lib/service";

/** Stelle am Velo in Prozent: [breites Bild], [hohes Bild am Handy]. */
const PUNKTE: { id: Arbeit; breit: [number, number]; hoch: [number, number] }[] = [
  { id: "platten-hinten", breit: [53.3, 79.7], hoch: [7, 75.3] },
  { id: "schaltung", breit: [59.5, 66.7], hoch: [20.4, 59.1] },
  { id: "kette", breit: [70.5, 69.6], hoch: [45.2, 62.8] },
  { id: "bremsen", breit: [81.7, 51], hoch: [70.4, 39.5] },
  { id: "licht", breit: [80.3, 29.8], hoch: [67.2, 13] },
  { id: "rad", breit: [85.3, 67], hoch: [78.5, 59.5] },
  { id: "platten-vorne", breit: [92, 79], hoch: [93, 74.4] },
];
const Haken = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength="1" d="m5 12.5 4.7 4.7L19.5 7" /></svg>;

/** Am Velo antippen, was klemmt. Bild und Liste gehören zusammen, die Summe läuft mit. */
export function Velocheck() {
  const [wahl, setWahl] = useState<Arbeit[]>([]);
  const { zeilen, preis, fertig } = rechnen(wahl);
  const kippen = (id: Arbeit) => setWahl((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  const name = (id: Arbeit) => ARBEITEN.find((a) => a.id === id)!;
  return (
    <div className="ablauf">
      <section className="check" aria-labelledby="t-check">
        <picture>
          <source media="(min-width: 900px)" srcSet="/demos/spurwerk/fotos/check-1300.webp 1300w, /demos/spurwerk/fotos/check-2200.webp 2200w" sizes="100vw" />
          <img src="/demos/spurwerk/fotos/check-hoch-800.webp" srcSet="/demos/spurwerk/fotos/check-hoch-800.webp 800w, /demos/spurwerk/fotos/check-hoch-1400.webp 1400w" sizes="100vw" width={800} height={548} alt="Mintgrünes Velo mit braunem Sattel an einer hellen Wand" fetchPriority="high" />
        </picture>
        <div className="breit check-text">
          <h1 id="t-check">Wo klemmt dein&nbsp;Velo?</h1>
          <p>Tippe die Stelle an und sieh sofort, was es kostet. Kleine Sachen flicken wir, während du wartest.</p>
          <p className="check-summe" aria-hidden="true" data-an={wahl.length > 0}><strong>CHF {preis}</strong><span>{fertig}</span></p>
        </div>
        <div className="punkte" role="group" aria-label="Stellen am Velo">
          {PUNKTE.map(({ id, breit, hoch }) => (
            <button key={id} type="button" aria-pressed={wahl.includes(id)} aria-label={`${name(id).name}, CHF ${name(id).preis}`} onClick={() => kippen(id)}
              style={{ "--bx": `${breit[0]}%`, "--by": `${breit[1]}%`, "--hx": `${hoch[0]}%`, "--hy": `${hoch[1]}%` } as React.CSSProperties}>
              <span className="punkt"><Haken /></span><span className="punkt-name" aria-hidden="true">{name(id).kurz}{wahl.includes(id) ? <b> CHF {name(id).preis}</b> : null}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="breit rechner" aria-labelledby="t-werkstatt">
        <div className="rechner-liste" id="werkstatt">
          <h2 id="t-werkstatt">Reparatur und Preis</h2>
          <fieldset>
            <legend className="nur-vorlesen">Was ist mit deinem Velo?</legend>
            {ARBEITEN.map((a) => {
              const dabei = zeilen.find((z) => z.id === a.id)?.dabei;
              return (
                <label key={a.id}>
                  <input type="checkbox" checked={wahl.includes(a.id)} onChange={() => kippen(a.id)} />
                  <span className="haken" aria-hidden="true"><Haken /></span>
                  <span className="was">{a.name}<small>{a.zusatz}</small></span>
                  <span className="preis">{dabei ? "dabei" : `CHF ${a.preis}`}</span>
                </label>
              );
            })}
          </fieldset>
        </div>
        <div className="summe" data-leer={wahl.length === 0}>
          <div aria-live="polite">
            <p className="summe-zahl"><span className="nur-vorlesen">Zusammen </span>CHF {preis}</p>
            <p>{fertig || "Noch nichts gewählt"}</p>
          </div>
          <Link prefetch={false} className="knopf" href={wahl.length ? `/anmelden/?arbeiten=${ARBEITEN.filter((a) => wahl.includes(a.id)).map((a) => a.id).join(",")}` : "/anmelden/"}>{wahl.length ? "Damit anmelden" : "Ohne Liste anmelden"}</Link>
          <p className="summe-hinweis">Material und Arbeit sind dabei. Finden wir mehr, rufen wir dich an, bevor wir etwas machen.</p>
        </div>
      </section>
    </div>
  );
}
