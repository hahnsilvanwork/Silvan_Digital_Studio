import type { Metadata } from "next";
import Link from "next/link";
import { menuSections } from "../data/menu";
import MenuItem from "../components/MenuItem";
import MenuNav from "../components/MenuNav";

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
        <section key={section.id} id={section.id} className={`menu-section tone-${section.id}`} aria-labelledby={`${section.id}-titel`}>
          <div className="wrap">
            <div className="menu-section-heading">
              <h2 id={`${section.id}-titel`}>{section.title}</h2>
              <p>{section.subtitle}</p>
            </div>
            <div className="menu-list">{section.items.map((item) => <MenuItem key={item.name} item={item} />)}</div>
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
