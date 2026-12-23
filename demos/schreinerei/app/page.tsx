import Link from "@/components/Weg";
import { Anfrage } from "@/components/Anfrage";
import { Bild } from "@/components/Bild";
import { Holzlager } from "@/components/Holzlager";
import { Meterstab } from "@/components/Meterstab";
import { Planer } from "@/components/Planer";
import { Vorlagen } from "@/components/Vorlagen";
import { bild } from "@/lib/pfad";

const ABLAUF = [
  { ab: 0, dauer: 1, titel: "Anfrage", text: "Sie schreiben oder rufen an. Ein Foto und ungefähre Masse genügen." },
  { ab: 1, dauer: 1, titel: "Ausmessen", text: "Wir kommen vorbei, messen genau und schauen, ob Wand und Boden gerade sind." },
  { ab: 2, dauer: 1, titel: "Zeichnung und Offerte", text: "Sie bekommen eine Zeichnung, ein Holzmuster und einen festen Preis." },
  { ab: 3, dauer: 5, titel: "Bauen", text: "Jetzt entsteht Ihr Möbel in der Werkstatt. Wenn Sie zuschauen möchten, melden Sie sich kurz an." },
  { ab: 8, dauer: 1, titel: "Montage", text: "Wir liefern, stellen auf und nehmen die Verpackung wieder mit." },
];

export default function Start() {
  return (
    <>
      <div className="hero-huelle"><section className="hero">
        <div className="hero-text">
          <h1>Möbel, die auf den Zentimeter passen.</h1>
          <div>
            <p>Regale, Küchen und Türen aus Massivholz, gebaut für Ihre Wand. Planen Sie Ihr Möbel hier in 3D und sehen Sie gleich den Richtpreis.</p>
            <p className="hero-wege"><a className="knopf" href="#planer">Möbel planen</a><a className="textknopf" href="#anfrage">Anfrage schreiben</a></p>
          </div>
        </div>
        <figure className="hero-bild">
          <Bild name="hero" wichtig sizes="(min-width: 1500px) 1400px, 100vw" alt="Sideboard aus Nussbaum mit Türen und Schubladen, 220 cm breit" />
          <Meterstab bis={460} marke={220} />
          <figcaption>Sideboard in Nussbaum, 220 cm breit. <span className="ganz">3D-Visualisierung.</span></figcaption>
        </figure>
      </section></div>

      <section className="abschnitt planer-abschnitt" id="planer" aria-labelledby="t-planer">
        <div className="titel">
          <h2 id="t-planer">Planen Sie Ihr Möbel</h2>
          <p>Ziehen Sie an den Massen und wählen Sie das Holz. Das Möbel baut sich sofort um, der Richtpreis rechnet mit.</p>
        </div>
        <Planer />
      </section>

      <section className="abschnitt" aria-labelledby="t-vorlagen">
        <div className="titel">
          <h2 id="t-vorlagen">Vier Möbel im gleichen Massstab</h2>
          <p>Nehmen Sie eines als Anfang und bauen Sie es im Planer um, bis es zu Ihrem Platz passt.</p>
        </div>
        <Vorlagen />
      </section>

      <section className="abschnitt" id="leistungen" aria-labelledby="t-leistungen">
        <div className="titel">
          <h2 id="t-leistungen">Was wir machen</h2>
          <p>Alles aus einer Werkstatt. Wer bei Ihnen ausmisst, baut und montiert auch.</p>
        </div>
        <div className="leistungen">
          <Link href="/leistungen/#kuechen" className="l-kueche">
            <Bild name="kueche" sizes="(min-width: 900px) 62vw, 100vw" alt="Küche mit Schrankwand aus Eiche und dunkler Kochinsel" />
            <h3>Küchen</h3><p>Geplant um Ihre Geräte und Ihre Wege. Auch einzelne Fronten oder eine neue Abdeckung.</p>
          </Link>
          <Link href="/leistungen/#tueren" className="l-tuer">
            <Bild name="tuer" sizes="(min-width: 700px) 32vw, 45vw" alt="Zimmertüre aus Eiche, einen Spalt offen" />
            <h3>Türen</h3><p>Neue Zimmertüren, passend zu den alten im Haus.</p>
          </Link>
          <Link href="/leistungen/#reparaturen" className="l-stuhl">
            <Bild name="stuhl" sizes="(min-width: 700px) 36vw, 45vw" alt="Stuhl aus Esche, ein Bein ist zum Reparieren ausgezogen" />
            <h3>Reparaturen</h3><p>Wacklige Stühle, klemmende Schubladen, zerkratzte Tischblätter.</p>
          </Link>
          <Link href="/leistungen/#moebel" className="l-moebel">
            <Bild name="zinken" sizes="(min-width: 900px) 45vw, 100vw" alt="Eckverbindung mit Schwalbenschwänzen aus Nussbaum und Esche, leicht auseinandergezogen" />
            <h3>Möbel nach Mass</h3><p>Verbindungen, die ohne Schrauben halten. Für schräge Wände, tiefe Nischen und hohe Räume.</p>
          </Link>
        </div>
      </section>

      <section className="holz-abschnitt" id="holz" aria-labelledby="t-holz">
        <div className="abschnitt">
          <div className="titel">
            <h2 id="t-holz">Welches Holz passt?</h2>
            <p>Tippen Sie auf ein Brett. Mehr zu Härte und Pflege steht auf der Seite <Link href="/holz/">Holz</Link>.</p>
          </div>
          <Holzlager />
        </div>
      </section>

      <section className="abschnitt ablauf" aria-labelledby="t-ablauf">
        <div className="titel">
          <h2 id="t-ablauf">Etwa neun Wochen bis zum fertigen Möbel</h2>
          <p>So lange dauert ein Regal oder ein Sideboard im Beispiel. Eine Küche braucht länger, eine Reparatur oft nur Tage.</p>
        </div>
        <ol>
          {ABLAUF.map((s) => (
            <li key={s.titel} style={{ "--dauer": s.dauer } as React.CSSProperties}>
              <div className="wochen" aria-hidden="true">{Array.from({ length: s.dauer }, (_, i) => <span key={i}>{s.ab + i + 1}</span>)}</div>
              <div className="schritt">
                <h3>{s.titel}</h3>
                <p className="wann">{s.dauer > 1 ? `Woche ${s.ab + 1} bis ${s.ab + s.dauer}` : `Woche ${s.ab + 1}`}</p>
                <p>{s.text}</p>
                {s.dauer > 1 && <img src={bild("aufbau.webp")} width={1000} height={775} loading="lazy" alt="Sideboard aus Nussbaum, in seine Einzelteile zerlegt. 3D-Visualisierung." />}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="anfrage-abschnitt" id="anfrage" aria-labelledby="t-anfrage">
        <div className="abschnitt anfrage">
          <div className="kontakt">
            <h2 id="t-anfrage">Schreiben Sie uns</h2>
            <p>Wir melden uns innert zwei Arbeitstagen und sagen auch ehrlich, wenn ein Möbel ab Stange die bessere Lösung ist.</p>
            <dl>
              <div><dt>Telefon</dt><dd>044 000 00 00</dd></div>
              <div><dt>E-Mail</dt><dd>holzrain@example.ch</dd></div>
              <div><dt>Werkstatt</dt><dd>Musterweg 1<br />8000 Musterdorf</dd></div>
              <div><dt>Offen</dt><dd>Montag bis Freitag<br />7 bis 12 und 13 bis 17 Uhr</dd></div>
            </dl>
            <p className="hinweis">Diese Angaben sind erfunden.</p>
          </div>
          <Anfrage />
        </div>
      </section>
    </>
  );
}
