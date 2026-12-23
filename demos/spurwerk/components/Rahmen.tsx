"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const WEGE = [["/#werkstatt", "Reparatur"], ["/velos/", "Velos"], ["/#laden", "Laden"]] as const;
const LEISTE = [
  ["/#werkstatt", "Reparatur", "M14.5 6.2a4.6 4.6 0 0 1 5.9-1.3l-3 3 1.7 1.7 3-3a4.6 4.6 0 0 1-6.3 5.7L7.5 20.6a2.2 2.2 0 0 1-3.1-3.1l8.3-8.3a4.6 4.6 0 0 1 1.8-3Z"],
  ["/velos/", "Velos", "M6 13a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm12 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM6 17l3.5-8h6L18 17M9.5 9l4 8H6m9.5-8L15 6h3M7.5 6.5h3.5"],
  ["/#laden", "Laden", "M12 21.5s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Zm0-8.7a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z"],
  ["/anmelden/", "Anmelden", "M5 4h14v17H5zM9 2.5v3m6-3v3M12 10v7m-3.5-3.5h7"],
] as const;
const Marke = () => (
  <svg viewBox="0 0 150 30" height="30" width="150" aria-hidden="true"><circle cx="13" cy="15" r="10.5" fill="none" stroke="currentColor" strokeWidth="4" /><path d="M13 15 20.5 7.5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /><text x="32" y="24.5" fill="currentColor" fontFamily="Barlow Condensed" fontWeight="600" fontSize="29">Spurwerk</text></svg>
);

export function Kopf() {
  const pfad = usePathname().replace(/\/?$/, "/");
  const hier = (zu: string) => (pfad.startsWith(zu) ? "page" as const : undefined);
  return (
    <>
      <aside className="studio" aria-label="Hinweis zu diesem Beispiel">
        <div className="breit"><p>Beispiel von SILVAN Digital Studio. <span>Diesen Betrieb gibt es nicht.</span></p><a href="https://silvandigital.ch/contact?service=websites">So eine Website anfragen</a></div>
      </aside>
      <header className="kopf">
        <Link prefetch={false} href="/" className="marke" aria-label="Spurwerk Veloatelier: Startseite"><Marke /></Link>
        <nav className="seitenwahl" aria-label="Hauptmenü">
          {WEGE.map(([zu, name]) => <Link prefetch={false} key={zu} href={zu} aria-current={hier(zu)}>{name}</Link>)}
          <Link prefetch={false} href="/anmelden/" className="knopf" aria-current={hier("/anmelden/")}>Velo anmelden</Link>
        </nav>
        <p className="kopf-info"><a href="/#laden">Di bis Fr 8 bis 18.30 Uhr<br />Sa 9 bis 16 Uhr</a><a className="kopf-tel" href="tel:+41440000000">044 000 00 00</a></p>
      </header>
      <nav className="tabs" aria-label="Schnellwahl">
        {LEISTE.map(([zu, name, d]) => <Link prefetch={false} key={zu} href={zu} aria-current={hier(zu)}><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>{name}</Link>)}
      </nav>
    </>
  );
}

export function Fuss() {
  return (
    <footer className="fuss">
      <div className="breit">
        <div><Marke /><p>Erfundenes Veloatelier. Preise, Velos und Kontaktangaben sind Beispiele. Symbolbilder: Fotos von Unsplash.</p></div>
        <nav aria-label="Fussnavigation">{WEGE.map(([zu, name]) => <Link prefetch={false} key={zu} href={zu}>{name}</Link>)}<Link prefetch={false} href="/anmelden/">Velo anmelden</Link></nav>
        <nav aria-label="Über dieses Beispiel"><a href="https://silvandigital.ch/work/spurwerk">Zurück zu SILVAN Digital Studio</a><a href="https://silvandigital.ch/privacy">Datenschutz</a></nav>
      </div>
    </footer>
  );
}
