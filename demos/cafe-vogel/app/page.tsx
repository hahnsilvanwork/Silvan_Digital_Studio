import Link from "next/link";
import Foto from "./components/Foto";
import Hours from "./components/Hours";
import Tag from "./components/Tag";
import Theke from "./components/Theke";
import Torte from "./components/Torte";

export default function Home() {
  return (
    <>
      <Theke />
      <Tag />
      <Torte />
      <section className="come">
        <figure><Foto name="theke" sizes="100vw" alt="Heller Verkaufsraum mit weiss-grün gekachelter Theke, Kaffeemaschine und Holzregalen" /></figure>
        <div className="wrap visit-grid">
          <Hours />
          <div className="visit-address">
            <h2>So finden Sie uns</h2>
            <address>Café &amp; Konditorei Vogel<br />Beispielgasse 7<br />8001 Zürich</address>
            <p>Für einen Kaffee zwischendurch brauchen Sie keine Reservation. Ab fünf Personen halten wir Ihnen gern einen Tisch frei.</p>
            <Link prefetch={false} href="/kontakt" className="cafe-button">Tisch anfragen</Link>
          </div>
        </div>
      </section>
    </>
  );
}
