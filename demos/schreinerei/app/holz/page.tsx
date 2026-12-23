import type { Metadata } from "next";
import Link from "@/components/Weg";
import { Foto } from "@/components/Foto";
import { bild } from "@/lib/pfad";
import { HOELZER } from "@/lib/hoelzer";
import { HOLZ } from "@/lib/moebel";

export const metadata: Metadata = { title: "Holz" };

export default function Holzseite() {
  return (
    <>
      <section className="abschnitt holzkopf">
        <div><h1>Welches Holz passt zu Ihnen?</h1><p>Farbe ist Geschmackssache. Bei Härte, Gewicht und Preis gibt es klare Unterschiede. Legen Sie das Muster zu Hause auf den Boden, bevor Sie sich entscheiden.</p></div>
        <figure><Foto name="kante" wichtig alt="Abgerundete Tischkante aus Eiche im Streiflicht" sizes="(min-width: 900px) 40vw, 100vw" /></figure>
      </section>

      <section className="abschnitt" aria-label="Vier Hölzer im Vergleich">
        <ul className="hoelzer">
          {HOELZER.map((h) => (
            <li key={h.id} id={h.id}>
              <img src={bild(`muster-${h.id}.webp`)} alt="" loading="lazy" />
              <div><h2>{h.name}</h2><p>{h.text}</p><Link className="textknopf" href={`/planer/?holz=${h.id}#planer`}>In {h.name} planen</Link></div>
              <dl>
                <div><dt>Gut für</dt><dd>{h.gut}</dd></div>
                <div><dt>Weniger geeignet</dt><dd>{h.weniger}</dd></div>
                <div><dt>Mit der Zeit</dt><dd>{h.licht}</dd></div>
                <div><dt>Härte</dt><dd><span className="haerte" style={{ "--h": h.haerte / 40 } as React.CSSProperties} />{h.haerte} von 40 <span className="nur-vorlesen">N/mm² nach Brinell</span></dd></div>
                <div><dt>Gewicht</dt><dd>Etwa {HOLZ[h.id].dichte} kg pro Kubikmeter</dd></div>
              </dl>
            </li>
          ))}
        </ul>
        <p className="hinweis">Härte nach Brinell in N/mm², gerundete Richtwerte. Die Holzmuster sind Darstellungen aus dem Möbelplaner.</p>
      </section>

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
