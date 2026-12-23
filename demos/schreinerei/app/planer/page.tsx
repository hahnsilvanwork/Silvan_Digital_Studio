import type { Metadata } from "next";
import { Kontakt } from "@/components/Kontakt";
import { Planer } from "@/components/Planer";
import { Vorlagen } from "@/components/Vorlagen";

export const metadata: Metadata = { title: "Möbelplaner" };

export default function Planerseite() {
  return (
    <>
      <section className="abschnitt planer-abschnitt" id="planer" aria-labelledby="t-planer">
        <div className="titel"><h1 id="t-planer">Möbelplaner</h1><p>Masse einstellen, Holz wählen, drehen. Der Richtpreis rechnet mit.</p></div>
        <Planer />
      </section>
      <section className="abschnitt" aria-labelledby="t-vorlagen">
        <div className="titel"><h2 id="t-vorlagen">Mit einer Vorlage beginnen</h2><p>Alle vier sind im gleichen Massstab gezeichnet.</p></div>
        <Vorlagen />
      </section>
      <Kontakt titel="Plan prüfen lassen" text="Wir schauen, ob Ihr Plan so hält, und melden uns innert zwei Arbeitstagen mit einer Zeichnung und einem festen Preis." />
    </>
  );
}
