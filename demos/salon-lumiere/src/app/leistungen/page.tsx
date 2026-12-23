import Image from "next/image";
import type { Metadata } from "next";
import { services } from "@/content/services";
import PriceList from "@/components/PriceList";

export const metadata: Metadata = {
  title: "Leistungen und Preise | Salon Lumière",
  description: "Zwölf Leistungen mit Preis und Dauer im fiktiven Salon Lumière: Schnitt, Farbe und Pflege vergleichen und eine Terminanfrage ausprobieren.",
};

export default function Leistungen() {
  return (
    <>
      <section className="dark dark-page">
        <div className="shell">
          <h1>Leistungen und Preise</h1>
          <nav className="jump" aria-label="Leistungsbereiche">{services.map(({ category, slug }) => <a key={slug} href={`#${slug}`}>{category}</a>)}</nav>
          <PriceList detailed />
        </div>
      </section>
      <section className="shell room">
        <figure className="photo"><Image src="/demos/salon/schere.webp" alt="Hände schneiden mit einer Schere die Spitzen von blondem Haar" width={540} height={330} loading="lazy" /></figure>
        <div className="room-copy">
          <h2>Gut zu wissen</h2>
          <details><summary>Was heisst «ab»?</summary><p>Der Preis hängt von Haarlänge, Haarstruktur und Aufwand ab. Den genauen Betrag vereinbaren wir mit Ihnen, bevor wir anfangen.</p></details>
          <details><summary>Ich weiss noch nicht, was ich möchte.</summary><p>Wählen Sie in der Anfrage «Bitte beraten Sie mich» und schreiben Sie kurz dazu, was Sie an Ihrer Frisur stört.</p></details>
          <details><summary>Ist mein Termin sofort fix?</summary><p>Nein. Sie nennen uns Ihren Wunsch. Fix wird ein Termin erst mit einer Bestätigung des Salons.</p></details>
        </div>
      </section>
    </>
  );
}
