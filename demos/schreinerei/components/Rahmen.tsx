"use client";
import Link from "@/components/Weg";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const WEGE = [["/#planer", "Möbelplaner"], ["/leistungen/", "Leistungen"], ["/holz/", "Holz"], ["/#anfrage", "Kontakt"]] as const;

const Zeichen = () => (
  <svg className="zeichen" viewBox="0 0 32 32" aria-hidden="true"><path d="M0 0h32v14h-7l-3 7H10l-3-7H0z" /><path d="M0 18h4.6l3 7h16.8l3-7H32v14H0z" /></svg>
);

export function Kopf() {
  const [auf, setAuf] = useState(false);
  const hier = usePathname();
  useEffect(() => {
    if (!auf) return;
    const zu = (e: KeyboardEvent) => { if (e.key === "Escape") { setAuf(false); document.getElementById("menue-knopf")?.focus(); } };
    window.addEventListener("keydown", zu);
    return () => window.removeEventListener("keydown", zu);
  }, [auf]);
  return (
    <>
      <div className="beispiel-leiste">
        <p>Beispiel von SILVAN Digital Studio. Diesen Betrieb gibt es nicht.</p>{" "}
        <a href="https://silvandigital.ch/contact?service=websites">So eine Website anfragen</a>
      </div>
      <header className="kopf">
        <Link href="/" className="marke" onClick={() => setAuf(false)}><Zeichen /><span>Schreinerei Holzrain</span></Link>
        <button id="menue-knopf" type="button" className="menue-knopf" aria-expanded={auf} aria-controls="menue" onClick={() => setAuf(!auf)}>{auf ? "Schliessen" : "Menü"}</button>
        <nav id="menue" aria-label="Hauptmenü" className={auf ? "auf" : ""}>
          {WEGE.map(([zu, name]) => <Link key={zu} href={zu} aria-current={hier.replace(/\/?$/, "/") === zu ? "page" : undefined} onClick={() => setAuf(false)}>{name}</Link>)}
        </nav>
      </header>
    </>
  );
}

export function Fuss() {
  return (
    <footer className="fuss">
      <div className="fuss-innen">
        <div>
          <p className="fuss-name">Schreinerei Holzrain</p>
          <p>Erfundener Betrieb im Zürcher Unterland. Texte, Preise und Kontaktangaben sind Beispiele, alle Bilder sind 3D-Visualisierungen.</p>
        </div>
        <ul>
          {WEGE.map(([zu, name]) => <li key={zu}><Link href={zu}>{name}</Link></li>)}
        </ul>
        <ul>
          <li><a href="https://silvandigital.ch/work/schreinerei">Zurück zu SILVAN Digital Studio</a></li>
          <li><a href="https://silvandigital.ch/contact?service=websites">So eine Website anfragen</a></li>
          <li><a href="https://silvandigital.ch/privacy">Datenschutz</a></li>
        </ul>
      </div>
    </footer>
  );
}
