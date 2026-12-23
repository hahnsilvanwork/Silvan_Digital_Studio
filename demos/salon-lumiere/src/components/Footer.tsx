import Link from "next/link";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <Link prefetch={false} href="/" className="brand" aria-label="Salon Lumière: Startseite"><Brand /></Link>
        <nav aria-label="Fussnavigation">
          <Link prefetch={false} href="/leistungen">Leistungen und Preise</Link>
          <Link prefetch={false} href="/ueber-uns">Salon und Team</Link>
          <Link prefetch={false} href="/kontakt">Termin anfragen</Link>
        </nav>
        <nav aria-label="Über dieses Beispiel">
          <a href="https://silvandigital.ch/work/salon-lumiere">Zurück zum Projekt bei SILVAN Digital Studio</a>
          <a href="https://silvandigital.ch/privacy">Datenschutz</a>
        </nav>
        <p className="photo-note">Symbolbilder: Fotos von Unsplash. Die abgebildeten Personen haben nichts mit diesem Beispiel zu tun.</p>
      </div>
    </footer>
  );
}
