import Link from "next/link";
import { Foto } from "@/components/Foto";
import { Offen } from "@/components/Offen";
import { Velocheck } from "@/components/Velocheck";
import { Velokarte } from "@/components/Veloliste";

export default function Start() {
  return (
    <>
      <Velocheck />
      <section className="breit" aria-labelledby="t-velos">
        <div className="titelzeile"><div><h2 id="t-velos">Occasionen, die wieder rollen</h2>
        <p className="unter">Wir kaufen alte Velos, zerlegen sie und bauen sie neu auf. Du bekommst ein Jahr Garantie.</p></div>
        <Link prefetch={false} className="knopf hell" href="/velos/">Alle 6 Velos ansehen</Link></div>
        <ul className="velos drei">{["blau", "creme", "himmel"].map((id) => <li key={id}><Velokarte id={id} /></li>)}</ul>
      </section>
      <section className="laden" id="laden" aria-labelledby="t-laden">
        <div className="laden-foto"><Foto name="laden" alt="Mechaniker mit Mütze arbeitet vor einer weissen Lochwand voller Werkzeuge an einem Velo" sizes="(min-width: 900px) 58vw, 100vw" /></div>
        <div className="laden-text">
          <h2 id="t-laden">Komm vorbei</h2>
          <Offen />
          <dl><div><dt>Dienstag bis Freitag</dt><dd>8 bis 18.30 Uhr</dd></div><div><dt>Samstag</dt><dd>9 bis 16 Uhr</dd></div><div><dt>Sonntag und Montag</dt><dd>zu</dd></div></dl>
          <p>Beispielstrasse 14, 8000 Musterstadt<br /><a href="tel:+41440000000">044 000 00 00</a></p>
          <p>Ausserhalb der Zeiten kannst du dein Velo in den Hof stellen. Häng einen Zettel mit deiner Nummer daran.</p>
          <Link prefetch={false} className="knopf" href="/anmelden/">Velo anmelden</Link>
        </div>
      </section>
    </>
  );
}
