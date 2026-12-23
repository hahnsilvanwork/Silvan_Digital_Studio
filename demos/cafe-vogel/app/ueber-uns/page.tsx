import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hours from "../components/Hours";

export const metadata: Metadata = {
  title: "Backstube und Café",
  description:
    "Die Idee hinter dem fiktiven Café Vogel: hinten wird gebacken, vorne getrunken. Ein Website-Beispiel von SILVAN Digital Studio.",
};

export default function About() {
  return (
    <>
      <section className="about-head tone-backwaren">
        <div className="wrap">
          <h1>Hinten wird gebacken, vorne wird gegessen</h1>
          <p>Zwischen Backstube und Theke liegen acht Schritte. Darum sind die Gipfeli am Morgen noch warm.</p>
        </div>
      </section>
      <section className="wrap about-row">
        <figure className="photo"><Image src="/demos/cafe/mehl.webp" width={1400} height={1273} alt="Eine Person mit gestreifter Schürze siebt Mehl auf den Backtisch" loading="eager" /></figure>
        <div>
          <h2>Die Backstube</h2>
          <p>Um vier Uhr früh geht das Licht an. Zuerst kommen Brot und Bürli in den Ofen, dann die Gipfeli, zuletzt die Torten. Was am Abend übrig ist, gibt es am nächsten Tag zum halben Preis.</p>
          <Link prefetch={false} href="/speisekarte#backwaren" className="cafe-link">Gebäck und Brot ansehen</Link>
        </div>
      </section>
      <section className="wrap about-row about-row-turned">
        <figure className="photo"><Image src="/demos/cafe/tisch.webp" width={1300} height={1092} alt="Runder Holztisch mit Stühlen vor einer grossen Fensterfront" loading="lazy" /></figure>
        <div>
          <h2>Das Café</h2>
          <p>Runde Tische, Holzstühle und eine Fensterfront zur Strasse. Bleiben Sie auf einen Espresso oder den ganzen Vormittag. Die Zeitung liegt an der Theke.</p>
          <Link prefetch={false} href="/kontakt" className="cafe-link">Tisch anfragen</Link>
        </div>
      </section>
      <section className="visit">
        <div className="wrap visit-grid">
          <Hours />
          <figure className="photo"><Image src="/demos/cafe/etagere.webp" width={1300} height={716} alt="Kleine Kuchen in goldenem Papier auf einer Glasetagere" loading="lazy" /></figure>
        </div>
      </section>
    </>
  );
}
