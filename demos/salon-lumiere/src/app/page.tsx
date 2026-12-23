import Link from "next/link";
import Foto from "@/components/Foto";
import Looks from "@/components/Looks";
import PriceList from "@/components/PriceList";
import Visit from "@/components/Visit";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="start-titel">
        <div className="shell hero-copy">
          <h1 id="start-titel">Welcher Schnitt gefällt&nbsp;Ihnen?</h1>
          <p>Tippen Sie auf ein Bild. Oder kommen Sie ohne Idee, dann finden wir sie zusammen.</p>
        </div>
        <Looks />
      </section>
      <section className="shell room">
        <figure className="photo"><Foto name="raum" alt="Coiffeuse schneidet einer Kundin die Haare in einem hellen Salon mit grossem Fenster" hint="(min-width: 1000px) 45vw, 100vw" /></figure>
        <div className="room-copy">
          <h2>Farbe beurteilen wir am Fenster</h2>
          <p>Unter Lampen wirkt Kupfer schnell orange und Blond schnell gelb. Darum schauen wir vor dem Ausspülen mit Ihnen eine Strähne bei Tageslicht an.</p>
          <p>Vor jedem Termin nehmen wir uns zehn Minuten Zeit: Was gefällt Ihnen, wie viel Zeit haben Sie am Morgen, wie oft möchten Sie wiederkommen?</p>
          <Link prefetch={false} href="/ueber-uns" className="link">Salon und Team kennenlernen</Link>
        </div>
      </section>
      <section className="tinted" id="preise" aria-labelledby="preise-titel">
        <div className="shell prices-layout">
          <div className="prices-intro">
            <h2 id="preise-titel">Preise</h2>
            <p>Leistung antippen, Termin anfragen. Bei «ab» richtet sich der Preis nach Haarlänge und Aufwand.</p>
            <Link prefetch={false} href="/leistungen" className="link">Alle Leistungen im Detail</Link>
          </div>
          <PriceList />
        </div>
      </section>
      <section className="shell visit-section">
        <figure className="photo"><Foto name="empfang" alt="Empfang des Salons mit weisser Theke, Rundbogen und Pflegeprodukten im Regal" hint="(min-width: 1000px) 55vw, 100vw" /></figure>
        <Visit />
      </section>
    </>
  );
}
