import Link from "next/link";
import { Foto } from "@/components/Foto";
import { Rechner } from "@/components/Rechner";
import { Velokarte } from "@/components/Veloliste";

export default function Start() {
  return (
    <>
      <section className="hero">
        <div className="hero-foto"><Foto name="werkstatt" wichtig alt="Mechaniker richtet in der Werkstatt einen mintgrünen Rahmen" /></div>
        <div className="hero-text">
          <h1>Velo kaputt? Bring&nbsp;es&nbsp;vorbei.</h1>
          <div><p>Kleine Sachen flicken wir, während du wartest. Alles andere ist meist am gleichen Abend fertig.</p>
          <p className="wege"><a className="knopf" href="#werkstatt">Preis ausrechnen</a><Link prefetch={false} className="wortlink" href="/velos/">Velo kaufen</Link></p></div>
        </div>
      </section>
      <section className="breit werkstatt" id="werkstatt" aria-labelledby="t-werkstatt">
        <div><h2 id="t-werkstatt">Was ist mit deinem Velo?</h2><p>Du musst keine Fachwörter kennen. Tippe an, was stört. Der Preis gilt mit Material und Arbeit.</p><p>Finden wir mehr, rufen wir dich an, bevor wir etwas machen.</p></div>
        <Rechner />
      </section>
      <section className="breit" aria-labelledby="t-velos">
        <h2 id="t-velos">Occasionen, die wieder rollen</h2>
        <p className="unter">Wir kaufen alte Velos, zerlegen sie und bauen sie neu auf. Du bekommst ein Jahr Garantie.</p>
        <ul className="velos">{["petrol", "blau"].map((id) => <li key={id}><Velokarte id={id} /></li>)}</ul>
        <p className="alle"><Link prefetch={false} className="knopf dunkel" href="/velos/">Alle 6 Velos ansehen</Link></p>
      </section>
      <section className="laden" id="laden" aria-labelledby="t-laden">
        <div className="laden-foto"><Foto name="werkbank" alt="Werkbank mit Lochwand voller Werkzeuge" sizes="(min-width: 900px) 55vw, 100vw" /></div>
        <div className="laden-text">
          <h2 id="t-laden">Komm vorbei</h2>
          <dl><div><dt>Dienstag bis Freitag</dt><dd>8 bis 18.30 Uhr</dd></div><div><dt>Samstag</dt><dd>9 bis 16 Uhr</dd></div><div><dt>Sonntag und Montag</dt><dd>zu</dd></div></dl>
          <p>Beispielstrasse 14, 8000 Musterstadt<br />044 000 00 00</p>
          <p>Ausserhalb der Zeiten kannst du dein Velo in den Hof stellen. Häng einen Zettel mit deiner Nummer daran.</p>
          <Link prefetch={false} className="knopf" href="/anmelden/">Velo anmelden</Link>
        </div>
      </section>
    </>
  );
}
