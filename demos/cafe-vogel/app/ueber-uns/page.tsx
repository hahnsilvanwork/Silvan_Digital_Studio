import type { Metadata } from "next";
import Link from "next/link";
import Hours from "../components/Hours";
import Foto from "../components/Foto";

export const metadata: Metadata = {
  title: "Backstube und Café",
  description:
    "Die Idee hinter dem fiktiven Café Vogel: hinten wird gebacken, vorne getrunken. Ein Website-Beispiel von SILVAN Digital Studio.",
};

export default function About() {
  return (
    <>
      <section className="about-head">
        <div className="wrap">
          <h1>Hinten wird gebacken, vorne wird gegessen</h1>
          <p>Zwischen Backstube und Theke liegen acht Schritte. Darum sind die Gipfeli am Morgen noch warm.</p>
        </div>
      </section>
      <section className="wrap about-row">
        <figure className="photo"><Foto name="haende" eager alt="Hände formen Teigkugeln auf einem bemehlten Backtisch" sizes="(min-width: 900px) 58vw, 100vw" /></figure>
        <div>
          <h2>Die Backstube</h2>
          <p>Um vier Uhr früh geht das Licht an. Zuerst kommen Brot und Bürli in den Ofen, dann die Gipfeli, zuletzt die Torten. Was am Abend übrig ist, gibt es am nächsten Tag zum halben Preis.</p>
          <Link prefetch={false} href="/speisekarte#backwaren" className="cafe-link">Gebäck und Brot ansehen</Link>
        </div>
      </section>
      <section className="wrap about-row about-row-turned">
        <figure className="photo"><Foto name="laden" alt="Bäckereitheke mit Gebäck unter einer grünen Lampe am Fenster" sizes="(min-width: 900px) 42vw, 100vw" /></figure>
        <div>
          <h2>Das Café</h2>
          <p>Eine Theke, ein paar Tische und ein grosses Fenster zur Gasse. Bleiben Sie auf einen Espresso oder den ganzen Vormittag. Die Zeitung liegt an der Theke.</p>
          <Link prefetch={false} href="/kontakt" className="cafe-link">Tisch anfragen</Link>
        </div>
      </section>
      <section className="visit">
        <div className="wrap visit-grid">
          <Hours />
          <figure className="photo"><Foto name="cappuccino" alt="Cappuccino und ein Gipfeli am Fenster" sizes="(min-width: 900px) 50vw, 100vw" /></figure>
        </div>
      </section>
    </>
  );
}
