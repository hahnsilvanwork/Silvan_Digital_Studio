"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Bird from "./Bird";
import { useStatus } from "./useStatus";

const links = [
  ["/speisekarte", "Speisekarte"],
  ["/ueber-uns", "Backstube"],
  ["/kontakt", "Tisch anfragen"],
];

// Logo, the three ways in, and what every guest wants to know first: is it open?
export default function Navbar() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const status = useStatus();
  return (
    <header className="site-header">
      <div className="wrap sign">
        <Link prefetch={false} className="brand" href="/" aria-label="Café Vogel: Startseite"><Bird asleep={status ? !status.open : false} /><span>Vogel</span></Link>
        <nav className="main-navigation" aria-label="Hauptnavigation">
          {links.map(([href, label]) => <Link prefetch={false} key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
        </nav>
        <p className="sign-info"><span className="sign-status" data-open={status?.open}>{status ? status.title : "Täglich geöffnet"}</span><span className="sign-address">Beispielgasse 7, Zürich</span></p>
      </div>
    </header>
  );
}
