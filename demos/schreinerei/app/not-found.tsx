import Link from "@/components/Weg";
export default function Fehlt() {
  return <section className="abschnitt fehlt"><h1>Diese Seite gibt es nicht.</h1><p>Vielleicht wurde sie verschoben.</p><Link className="knopf" href="/">Zur Startseite</Link></section>;
}
