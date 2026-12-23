import Link from "next/link";
import Bird from "./Bird";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <Link prefetch={false} href="/" className="brand" aria-label="Café Vogel: Startseite"><Bird /><span>Vogel</span></Link>
        <nav aria-label="Seitennavigation">
          <Link prefetch={false} href="/speisekarte">Speisekarte</Link>
          <Link prefetch={false} href="/ueber-uns">Backstube und Café</Link>
          <Link prefetch={false} href="/kontakt">Tisch anfragen</Link>
        </nav>
        <nav aria-label="Über dieses Beispiel">
          <a href="https://silvandigital.ch/work/cafe-vogel">Zurück zum Projekt bei SILVAN Digital Studio</a>
          <a href="https://silvandigital.ch/privacy">Datenschutz</a>
        </nav>
        <p className="photo-note">Symbolbilder: Fotos von Unsplash.</p>
      </div>
    </footer>
  );
}
