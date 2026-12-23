"use client";
import Link from "@/components/Weg";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const WEGE = [["/leistungen/", "Leistungen", "Küchen, Schränke, Tische"], ["/holz/", "Holz", "Vier Arten im Vergleich"], ["/planer/", "Möbelplaner", "Regal selbst zeichnen"], ["/#anfrage", "Kontakt", "044 000 00 00"]] as const;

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
      <aside className="beispiel-leiste" aria-label="Hinweis zu diesem Beispiel">
        <p>Beispiel von SILVAN Digital Studio. Diesen Betrieb gibt es nicht.</p>{" "}
        <a href="https://silvandigital.ch/contact?service=websites">So eine Website anfragen</a>
      </aside>
      <header className="kopf">
        <Link href="/" className="marke" onClick={() => setAuf(false)}>Holzrain <span>Schreinerei</span></Link>
        <button id="menue-knopf" type="button" className="menue-knopf" aria-expanded={auf} aria-controls="menue" onClick={() => setAuf(!auf)}>{auf ? "Schliessen" : "Menü"}</button>
        <nav id="menue" aria-label="Hauptmenü" className={auf ? "auf" : ""}>
          {WEGE.map(([zu, name, dazu]) => <Link key={zu} href={zu} aria-current={hier.replace(/\/?$/, "/") === zu ? "page" : undefined} onClick={() => setAuf(false)}><strong>{name}</strong><span>{dazu}</span></Link>)}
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
          <p>Erfundener Betrieb im Zürcher Unterland. Texte, Preise und Kontaktangaben sind Beispiele. Symbolbilder: Fotos von Unsplash.</p>
        </div>
        <ul>
          {WEGE.map(([zu, name]) => <li key={zu}><Link href={zu}>{name}</Link></li>)}
        </ul>
        <ul>
          <li><a href="https://silvandigital.ch/work">Zurück zu SILVAN Digital Studio</a></li>
          <li><a href="https://silvandigital.ch/contact?service=websites">So eine Website anfragen</a></li>
          <li><a href="https://silvandigital.ch/privacy">Datenschutz</a></li>
        </ul>
      </div>
    </footer>
  );
}
