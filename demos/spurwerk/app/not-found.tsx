import Link from "next/link";
export default function Fehlt() {
  return <section className="breit seite fehlt"><h1>Hier hört der Weg auf</h1><p>Diese Seite gibt es nicht. Dreh um, der Laden ist gleich da vorne.</p><Link prefetch={false} className="knopf" href="/">Zur Startseite</Link></section>;
}
