"use client";
import Link from "next/link";
import { useState } from "react";
import { ARBEITEN, rechnen, type Arbeit } from "@/lib/service";

/** Beschwerden antippen statt Fachwörter kennen. Die Summe läuft mit. */
export function Rechner() {
  const [wahl, setWahl] = useState<Arbeit[]>([]);
  const { zeilen, preis, fertig } = rechnen(wahl);
  const kippen = (id: Arbeit) => setWahl((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  return (
    <div className="rechner">
      <fieldset>
        <legend className="nur-vorlesen">Was ist mit deinem Velo?</legend>
        {ARBEITEN.map((a) => {
          const dabei = zeilen.find((z) => z.id === a.id)?.dabei;
          return (
            <label key={a.id}>
              <input type="checkbox" checked={wahl.includes(a.id)} onChange={() => kippen(a.id)} />
              <span className="haken" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path pathLength="1" d="m4 12.5 5.5 5.5L20 6.5" /></svg></span>
              <span className="was">{a.name}<small>{a.zusatz}</small></span>
              <span className="preis">{dabei ? "dabei" : a.preis}</span>
            </label>
          );
        })}
      </fieldset>
      <div className="summe" data-leer={wahl.length === 0}>
        <div aria-live="polite">
          <p className="summe-zahl"><span className="nur-vorlesen">Zusammen </span>CHF {preis}</p>
          <p>{fertig || "Tippe an, was nicht mehr geht."}</p>
        </div>
        <Link prefetch={false} className="knopf dunkel" href={wahl.length ? `/anmelden/?arbeiten=${ARBEITEN.filter((a) => wahl.includes(a.id)).map((a) => a.id).join(",")}` : "/anmelden/"}>{wahl.length ? "Damit anmelden" : "Ohne Liste anmelden"}</Link>
      </div>
    </div>
  );
}
