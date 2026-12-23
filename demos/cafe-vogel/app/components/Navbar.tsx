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

// Shop sign on top, below it three wide doors into the café. Nothing hides behind a menu button.
export default function Navbar() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const status = useStatus();
  return (
    <header className="site-header">
      <div className="wrap sign">
        <Link prefetch={false} className="brand" href="/" aria-label="Café Vogel: Startseite"><Bird asleep={status ? !status.open : false} /><span>Vogel</span></Link>
        <p className="sign-info"><span className="sign-status" data-open={status?.open}>{status ? status.title : "Täglich geöffnet"}</span><span className="sign-address">Beispielgasse 7, Zürich</span></p>
      </div>
      <nav className="main-navigation" aria-label="Hauptnavigation">
        <div className="wrap">
          {links.map(([href, label]) => <Link prefetch={false} key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
        </div>
      </nav>
    </header>
  );
}
