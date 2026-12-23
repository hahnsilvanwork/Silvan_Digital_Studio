import type { Metadata } from "next";
import Link from "next/link";
import { menuSections } from "../data/menu";
import MenuItem from "../components/MenuItem";
import MenuNav from "../components/MenuNav";
import Foto from "../components/Foto";

const photos: Record<string, [string, string]> = {
  fruehstueck: ["gipfeli", "Gipfeli und Kaffee auf einem hellen Tisch"],
  backwaren: ["brot", "Frisches Gebäck auf Blechen"],
  torten: ["torte", "Ein Stück Kuchen mit Beeren"],
  kaffee: ["cappuccino", "Cappuccino mit Milchschaum auf einem Holztisch"],
};

export const metadata: Metadata = {
  title: "Speisekarte",
  description:
    "Frühstück, Gebäck, Torten und Kaffee: die Speisekarte des fiktiven Cafés Vogel mit Preisen in Schweizer Franken.",
};

export default function Menu() {
  return (
    <>
      <section className="wrap page-head">
        <h1>Speisekarte</h1>
        <p>Alle Preise in Schweizer Franken, inklusive Mehrwertsteuer.</p>
      </section>
      <MenuNav />
      {menuSections.map((section) => (
        <section key={section.id} id={section.id} className="menu-section" aria-labelledby={`${section.id}-titel`}>
          <div className="wrap menu-section-grid">
            <figure className="photo"><Foto name={photos[section.id][0]} alt={photos[section.id][1]} sizes="(min-width: 900px) 34vw, 100vw" /></figure>
            <div>
            <div className="menu-section-heading">
              <h2 id={`${section.id}-titel`}>{section.title}</h2>
              <p>{section.subtitle}</p>
            </div>
            <div className="menu-list">{section.items.map((item) => <MenuItem key={item.name} item={item} />)}</div>
            </div>
          </div>
        </section>
      ))}
      <section className="wrap menu-end">
        <div>
          <h2>Allergien?</h2>
          <p>Fragen Sie uns an der Theke. Wir sagen Ihnen gerne, was in jedem Gebäck steckt.</p>
        </div>
        <div>
          <h2>Sie kommen zu mehreren?</h2>
          <p>Mit einer Anfrage halten wir Ihnen den passenden Tisch frei.</p>
          <Link prefetch={false} href="/kontakt" className="cafe-button">Tisch anfragen</Link>
        </div>
      </section>
    </>
  );
}
