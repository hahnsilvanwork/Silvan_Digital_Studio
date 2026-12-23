import type { Metadata } from "next";
import Link from "@/components/Weg";
import { Bild } from "@/components/Bild";
import { HOELZER } from "@/lib/hoelzer";
import { HOLZ } from "@/lib/moebel";

export const metadata: Metadata = { title: "Holz" };

export default function Holzseite() {
  return (
    <>
      <section className="abschnitt seitenkopf">
        <h1>Vier Hölzer und was sie können</h1>
        <p>Farbe ist Geschmackssache. Bei Härte, Gewicht und Preis gibt es klare Unterschiede.</p>
      </section>

      <section className="abschnitt haerte" aria-labelledby="t-haerte">
        <h2 id="t-haerte">So hart ist das Holz</h2>
        <p>Je länger der Stab, desto weniger Dellen gibt es im Alltag. Gemessen nach Brinell in N/mm², gerundete Richtwerte.</p>
        <dl>
          {[...HOELZER].sort((a, b) => b.haerte - a.haerte).map((h) => (
            <div key={h.id}><dt>{h.name}</dt><dd><span className="balken" style={{ width: `${(h.haerte / 40) * 100}%`, "--teile": h.haerte / 2 } as React.CSSProperties}><b>{h.haerte}</b></span></dd></div>
          ))}
        </dl>
      </section>

      {HOELZER.map((h) => (
        <section key={h.id} id={h.id} className="abschnitt holzart" aria-labelledby={`t-${h.id}`}>
          <figure><Bild name={`holz-${h.id}`} alt={`Brett aus ${h.name} mit sichtbarem Stirnholz`} sizes="(min-width: 900px) 58vw, 100vw" /><figcaption>3D-Visualisierung</figcaption></figure>
          <div>
            <h2 id={`t-${h.id}`}>{h.name}</h2>
            <p>{h.text}</p>
            <dl className="fakten">
              <div><dt>Gut für</dt><dd>{h.gut}</dd></div>
              <div><dt>Weniger geeignet</dt><dd>{h.weniger}</dd></div>
              <div><dt>Mit der Zeit</dt><dd>{h.licht}</dd></div>
              <div><dt>Gewicht</dt><dd>Etwa {HOLZ[h.id].dichte} kg pro Kubikmeter. Ein Tablar von 90 × 30 cm wiegt rund {(0.9 * 0.3 * 0.022 * HOLZ[h.id].dichte).toFixed(1).replace(".", ",")} kg.</dd></div>
            </dl>
            <Link className="knopf" href={`/?holz=${h.id}#planer`}>In {h.name} planen</Link>
          </div>
        </section>
      ))}

      <section className="abschnitt pflege" aria-labelledby="t-pflege">
        <h2 id="t-pflege">Geöltes Holz pflegen</h2>
        <div>
          <div><h3>Jeden Tag</h3><p>Mit einem feuchten Tuch abwischen und trocken nachreiben. Wasser nie stehen lassen.</p></div>
          <div><h3>Einmal im Jahr</h3><p>Dünn nachölen, eine Viertelstunde warten, den Rest abreiben. Für einen Esstisch reicht eine Stunde. Öllappen danach ausgebreitet trocknen lassen, sie können sich selbst entzünden.</p></div>
          <div><h3>Bei Flecken und Dellen</h3><p>Flecken mit feinem Schleifpapier in Faserrichtung wegschleifen und nachölen. Dellen gehen oft mit einem feuchten Tuch und dem Bügeleisen zurück.</p></div>
        </div>
      </section>
    </>
  );
}
