import { Anfrage } from "./Anfrage";

export function Kontakt({ titel = "Schreiben Sie uns", text = "Ein Foto und ungefähre Masse genügen. Wir melden uns innert zwei Arbeitstagen und sagen auch, wenn ein Möbel ab Stange die bessere Lösung ist." }: { titel?: string; text?: string }) {
  return (
    <section className="anfrage-abschnitt" id="anfrage" aria-labelledby="t-anfrage">
      <div className="abschnitt anfrage">
        <div className="kontakt">
          <h2 id="t-anfrage">{titel}</h2>
          <p>{text}</p>
          <dl>
            <div><dt>Telefon</dt><dd>044 000 00 00</dd></div>
            <div><dt>E-Mail</dt><dd>holzrain@example.ch</dd></div>
            <div><dt>Werkstatt</dt><dd>Musterweg 1, 8000 Musterdorf</dd></div>
            <div><dt>Offen</dt><dd>Montag bis Freitag, 7 bis 12 und 13 bis 17 Uhr</dd></div>
          </dl>
          <p className="hinweis">Diese Angaben sind erfunden.</p>
        </div>
        <Anfrage />
      </div>
    </section>
  );
}
