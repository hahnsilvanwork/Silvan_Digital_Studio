"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const WEGE = [["/#werkstatt", "Reparatur"], ["/velos/", "Velos"], ["/#laden", "Laden"]] as const;
const Marke = () => (
  <svg viewBox="0 0 150 30" height="30" width="150" aria-hidden="true"><circle cx="13" cy="15" r="10.5" fill="none" stroke="currentColor" strokeWidth="4" /><path d="M13 15 20.5 7.5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /><text x="32" y="24.5" fill="currentColor" fontFamily="Barlow Condensed" fontWeight="600" fontSize="29">Spurwerk</text></svg>
);

export function Kopf() {
  const [auf, setAuf] = useState(false);
  const pfad = usePathname();
  const zu = () => setAuf(false);
  return (
    <>
      <aside className="studio" aria-label="Hinweis zu diesem Beispiel">
        <div className="breit"><p>Beispiel von SILVAN Digital Studio. <span>Diesen Betrieb gibt es nicht.</span></p><a href="https://silvandigital.ch/contact?service=websites">So eine Website anfragen</a></div>
      </aside>
      <header className="kopf" onKeyDown={(e) => { if (e.key === "Escape" && auf) { zu(); document.getElementById("menue-knopf")?.focus(); } }}>
        <div className="breit">
          <Link prefetch={false} href="/" className="marke" aria-label="Spurwerk Veloatelier: Startseite" onClick={zu}><Marke /></Link>
          <button id="menue-knopf" type="button" aria-expanded={auf} aria-controls="menue" onClick={() => setAuf(!auf)}>{auf ? "Schliessen" : "Menü"}</button>
          <nav id="menue" className={auf ? "auf" : ""} aria-label="Hauptmenü">
            {WEGE.map(([zuSeite, name]) => <Link prefetch={false} key={zuSeite} href={zuSeite} onClick={zu} aria-current={pfad === zuSeite ? "page" : undefined}>{name}</Link>)}
            <Link prefetch={false} href="/anmelden/" className="knopf klein" onClick={zu}>Velo anmelden</Link>
          </nav>
        </div>
      </header>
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
