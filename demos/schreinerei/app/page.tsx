import Link from "@/components/Weg";
import { Foto } from "@/components/Foto";
import { Kontakt } from "@/components/Kontakt";
import { Raum } from "@/components/Raum";
import { bild } from "@/lib/pfad";

const ARBEITEN = [
  { ziel: "/leistungen/#schraenke", foto: "schrank", name: "Einbauschränke", text: "Von Wand zu Wand, bis unter die Decke.", alt: "Einbauschrank aus Eiche mit offener Türe" },
  { ziel: "/leistungen/#kuechen", foto: "kueche", name: "Küchen", text: "Neu gebaut oder nur mit neuen Fronten.", alt: "Kücheneck mit offenem Eichenregal, weissen Fronten und Backofen" },
  { ziel: "/leistungen/#tische", foto: "tisch", name: "Tische", text: "In der Länge, die Ihr Raum zulässt.", alt: "Gedeckter Esstisch aus Eiche von oben" },
];
const ABLAUF = [
  ["Sie schreiben uns", "Woche 1", "Ein Foto und ungefähre Masse genügen."],
  ["Wir messen aus", "Woche 2", "Und schauen, ob Wand und Boden gerade sind."],
  ["Sie sehen Zeichnung und Preis", "Woche 3", "Dazu ein Holzmuster für zu Hause. Der Preis ist fest."],
  ["Wir bauen", "Woche 4 bis 8", "Wenn Sie zuschauen möchten, melden Sie sich kurz an."],
  ["Wir montieren", "Woche 9", "Und nehmen die Verpackung wieder mit."],
];

export default function Start() {
  return (
    <>
      <section className="hero" aria-labelledby="t-hero">
        <div className="hero-text">
          <h1 id="t-hero">Möbel und Küchen, gebaut für Ihren Raum</h1>
          <p className="wege"><a className="knopf" href="#anfrage">Anfrage schreiben</a><Link className="textknopf" href="/planer/">Regal selbst planen</Link></p>
        </div>
        <Raum />
      </section>

      <section className="abschnitt" id="leistungen" aria-labelledby="t-arbeiten">
        <h2 id="t-arbeiten">Was wir bauen</h2>
        <ul className="arbeiten">
          {ARBEITEN.map((a) => (
            <li key={a.name}><Link href={a.ziel}>
              <span className="arbeit-foto"><Foto name={a.foto} alt={a.alt} sizes="(min-width: 800px) 40vw, 100vw" /></span>
              <h3>{a.name}</h3><p>{a.text}</p>
            </Link></li>
          ))}
        </ul>
        <p className="auch">Wir bauen auch Türen und reparieren, was wackelt oder klemmt. <Link href="/leistungen/">Alle Leistungen ansehen</Link></p>
      </section>

      <section className="abschnitt planer-teaser" aria-labelledby="t-teaser">
        <div>
          <h2 id="t-teaser">Planen Sie Ihr Regal selbst</h2>
          <p>Masse einstellen, Holz wählen, von allen Seiten anschauen. Der Richtpreis rechnet mit. Danach schicken Sie uns den Plan, und wir prüfen ihn.</p>
          <Link className="knopf" href="/planer/">Möbelplaner öffnen</Link>
        </div>
        <Link href="/planer/" className="teaser-bild" aria-label="Möbelplaner öffnen"><img src={bild("planer.webp")} width={1000} height={800} loading="lazy" alt="Regal in der 3D-Ansicht des Planers" /></Link>
      </section>

      <section className="werkstatt" aria-labelledby="t-ablauf">
        <div className="werkstatt-foto"><Foto name="werkstatt" alt="Hände hobeln eine Holzleiste, davor liegen frische Späne" /></div>
        <div className="abschnitt ablauf">
          <div><h2 id="t-ablauf">Neun Wochen bis zum fertigen Möbel</h2><p>So lange dauert ein Regal oder ein Sideboard. Wer bei Ihnen ausmisst, baut und montiert auch.</p></div>
          <ol>{ABLAUF.map(([titel, wann, text]) => <li key={titel}><h3>{titel}</h3><p>{text}</p><p className="wann">{wann}</p></li>)}</ol>
        </div>
      </section>
      <Kontakt />
    </>
  );
}
