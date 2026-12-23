import Link from "next/link";
import Image from "next/image";
import { featuredMenu } from "./data/menu";
import MenuBands from "./components/MenuBands";
import MenuItem from "./components/MenuItem";
import Hours from "./components/Hours";

export default function Home() {
  return (
    <>
      <MenuBands />
      <section className="wrap counter" aria-labelledby="theke-titel">
        <figure className="photo"><Image src="/demos/cafe/mehl.webp" alt="Mehl rieselt aus einem Sieb auf den Backtisch" width={1400} height={1273} loading="lazy" /></figure>
        <div>
          <h2 id="theke-titel">Heute aus der Backstube</h2>
          <div className="menu-list">{featuredMenu.map((item) => <MenuItem key={item.name} item={item} />)}</div>
          <Link prefetch={false} href="/speisekarte" className="cafe-button">Ganze Speisekarte</Link>
        </div>
      </section>
      <section className="visit">
        <div className="wrap visit-grid">
          <Hours />
          <div className="visit-table">
            <h2>Einen Tisch am Fenster?</h2>
            <p>Sagen Sie uns, wann Sie kommen und wie viele Sie sind. Für einen Kaffee zwischendurch brauchen Sie keine Reservation.</p>
            <Link prefetch={false} href="/kontakt" className="cafe-button">Tisch anfragen</Link>
          </div>
        </div>
      </section>
    </>
  );
}
