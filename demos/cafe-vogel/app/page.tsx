import Link from "next/link";
import { featuredMenu, formatPrice } from "./data/menu";
import Door from "./components/Door";
import Foto from "./components/Foto";
import Hours from "./components/Hours";

const favourites = [
  { photo: "gipfeli", name: "Zwei Gipfeli und ein Kaffee", text: "Der beste Grund, etwas früher aufzustehen.", alt: "Zwei goldbraune Gipfeli auf Tellern, daneben eine Tasse Kaffee" },
  { photo: "torte", name: "Ein Stück Torte", text: "Jeden Tag drei Sorten, solange es hat.", alt: "Ein Stück Kuchen mit Rahm, Himbeere und Heidelbeere auf einem weissen Teller" },
  { photo: "cappuccino", name: "Cappuccino am Fenster", text: "Die Zeitung liegt schon da.", alt: "Cappuccino und ein Gipfeli auf einem Holztisch am Fenster" },
];

export default function Home() {
  return (
    <>
      <section className="opening" aria-labelledby="start-titel">
        <figure className="opening-photo"><Foto name="theke" eager sizes="(min-width: 900px) 60vw, 100vw" alt="Heller Verkaufsraum mit weiss-grün gekachelter Theke, Kaffeemaschine und Holzregalen" /></figure>
        <div className="opening-text">
          <h1 id="start-titel">Frisch gebacken, mitten in&nbsp;Zürich</h1>
          <Door />
          <h2>Heute in der Vitrine</h2>
          <ul className="card">{featuredMenu.map((item) => <li key={item.name}><span>{item.name}</span><span>{formatPrice(item.price)}</span></li>)}</ul>
          <Link prefetch={false} href="/speisekarte" className="cafe-button">Ganze Speisekarte</Link>
        </div>
      </section>
      <section className="wrap favourites" aria-labelledby="lieblinge">
        <h2 id="lieblinge">Dafür kommen unsere Gäste</h2>
        <div className="favourite-list">
          {favourites.map((item) => (
            <figure key={item.photo} className={`favourite-${item.photo}`}>
              <div className="photo"><Foto name={item.photo} alt={item.alt} sizes="(min-width: 900px) 50vw, 100vw" /></div>
              <figcaption><strong>{item.name}</strong>{item.text}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="wrap order" aria-labelledby="torte-titel">
        <figure className="photo"><Foto name="vitrine" alt="Vitrine mit ganzen Torten und kleinen Patisserie-Stücken" sizes="(min-width: 900px) 55vw, 100vw" /></figure>
        <div>
          <h2 id="torte-titel">Eine Torte zum Geburtstag?</h2>
          <p>Sagen Sie uns, für wie viele Personen und was das Geburtstagskind gern hat. Torten auf Bestellung gibt es {formatPrice("ab 55.00")}, am besten drei Tage im Voraus.</p>
          <Link prefetch={false} href="/kontakt" className="cafe-button">Anfrage schreiben</Link>
        </div>
      </section>
      <section className="visit">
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
