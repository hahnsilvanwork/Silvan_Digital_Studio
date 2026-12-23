import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import PriceList from "@/components/PriceList";
import Visit from "@/components/Visit";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="dark" id="preise" aria-labelledby="preise-titel">
        <div className="shell prices-layout">
          <div className="prices-intro">
            <h2 id="preise-titel">Preise</h2>
            <p>Leistung antippen, Termin anfragen. Bei «ab» richtet sich der Preis nach Haarlänge und Aufwand.</p>
            <Link prefetch={false} href="/leistungen" className="link">Alle Leistungen im Detail</Link>
          </div>
          <PriceList />
        </div>
      </section>
      <section className="shell room">
        <figure className="photo"><Image src="/demos/salon/raum.webp" alt="Heller Salon mit Fensterfront, schwarzen Stühlen und runden Spiegeln" width={625} height={411} loading="lazy" /></figure>
        <div className="room-copy">
          <h2>Die Fenster sind unser wichtigstes Werkzeug</h2>
          <p>Unter Lampen wirkt Kupfer schnell orange und Blond schnell gelb. Darum gehen wir vor dem Ausspülen mit Ihnen ans Fenster und schauen uns eine Strähne an.</p>
          <Link prefetch={false} href="/ueber-uns" className="link">Salon und Team kennenlernen</Link>
        </div>
      </section>
      <section className="shell visit-section"><Visit /></section>
    </>
  );
}
