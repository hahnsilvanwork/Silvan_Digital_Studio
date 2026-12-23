import type { Metadata } from "next";
import Link from "@/components/Weg";
import { Bild } from "@/components/Bild";

export const metadata: Metadata = { title: "Leistungen" };

type L = { id: string; titel: string; bild: "zinken" | "kueche" | "tuer" | "stuhl"; alt: string; text: string[]; dazu: [string, string][]; knopf: string; ziel: string };
const LISTE: L[] = [
  {
    id: "moebel", titel: "Möbel nach Mass", bild: "zinken", alt: "Eckverbindung mit Schwalbenschwänzen aus Nussbaum und Esche",
    text: [
      "Ein Möbel nach Mass lohnt sich, wenn der Platz schwierig ist: unter der Dachschräge, in der Nische neben dem Kamin, über dem Heizkörper. Oder wenn es einfach lange halten soll.",
      "Wir arbeiten mit Massivholz und verbinden die Teile mit Dübeln, Zapfen oder Schwalbenschwänzen. So lässt sich das Möbel auch in zwanzig Jahren noch reparieren.",
    ],
    dazu: [["Das hilft uns", "Breite, Höhe und Tiefe des Platzes, ein Foto der Wand, und was hineinkommt"], ["Dauer im Beispiel", "Etwa neun Wochen von der Anfrage bis zur Montage"], ["Preis", "Den Richtpreis zeigt der Möbelplaner sofort"]],
    knopf: "Möbel in 3D planen", ziel: "/#planer",
  },
  {
    id: "kuechen", titel: "Küchen", bild: "kueche", alt: "Küche mit Schrankwand aus Eiche und dunkler Kochinsel mit offenem Regal",
    text: [
      "Zuerst fragen wir, wie Sie kochen: allein oder zu dritt, jeden Tag oder am Wochenende. Daraus ergibt sich, wo Herd, Wasser und Kühlschrank hingehören.",
      "Es muss nicht immer alles neu sein. Sind die Schränke noch gut, tauschen wir nur Fronten, Griffe und Abdeckung. Das spart Geld und eine Woche Baustelle.",
    ],
    dazu: [["Das hilft uns", "Ein Grundriss oder eine Skizze mit Fenstern und Anschlüssen, dazu Fotos"], ["Dauer im Beispiel", "Drei bis vier Monate, neue Fronten etwa sechs Wochen"], ["Mit dabei", "Wir sprechen Termine mit Sanitär und Elektriker ab"]],
    knopf: "Küche anfragen", ziel: "/?thema=K%C3%BCche#anfrage",
  },
  {
    id: "tueren", titel: "Türen", bild: "tuer", alt: "Zimmertüre aus Eiche mit zwei Füllungen und schwarzem Griff",
    text: [
      "In alten Häusern ist keine Öffnung gleich gross. Wir messen jede einzeln und bauen die Türe so, dass sie zu den vorhandenen passt, auch bei Profilen und Beschlägen.",
      "Klemmt eine Türe nur, hobeln wir sie nach oder richten die Bänder. Dafür braucht es keine neue.",
    ],
    dazu: [["Das hilft uns", "Lichte Breite und Höhe, Wandstärke, und ein Foto einer Türe, die bleibt"], ["Dauer im Beispiel", "Sechs bis acht Wochen, der Einbau dauert pro Türe einen halben Tag"], ["Auf Wunsch", "Mit Glas, besserem Schallschutz oder Katzenklappe"]],
    knopf: "Türe anfragen", ziel: "/?thema=T%C3%BCre#anfrage",
  },
  {
    id: "reparaturen", titel: "Reparaturen", bild: "stuhl", alt: "Stuhl aus Esche, ein Vorderbein ist ausgezogen, die Dübel sind sichtbar",
    text: [
      "Wacklige Stühle leimen wir neu, gebrochene Teile ersetzen wir im gleichen Holz. Tischblätter schleifen wir ab und ölen sie, danach sehen sie aus wie am ersten Tag.",
      "Vor der Arbeit sagen wir Ihnen, was es kostet. Lohnt es sich nicht, sagen wir das auch.",
    ],
    dazu: [["Das hilft uns", "Zwei Fotos: das ganze Möbel und die kaputte Stelle"], ["Dauer im Beispiel", "Kleines in einer Woche, ein Tischblatt in zwei bis drei"], ["Bringen oder holen", "Was ins Auto passt, können Sie bringen. Den Rest holen wir ab"]],
    knopf: "Reparatur anfragen", ziel: "/?thema=Reparatur#anfrage",
  },
];

export default function Leistungen() {
  return (
    <>
      <section className="abschnitt seitenkopf">
        <h1>Vom Büchergestell bis zur Küche</h1>
        <p>Vier Arbeiten, eine Werkstatt. Hier steht, was dahinter steckt und was wir von Ihnen brauchen.</p>
        <nav aria-label="Auf dieser Seite">{LISTE.map((l) => <a key={l.id} href={`#${l.id}`}>{l.titel}</a>)}</nav>
      </section>
      {LISTE.map((l) => (
        <section key={l.id} id={l.id} className={`abschnitt leistung leistung-${l.id}`} aria-labelledby={`t-${l.id}`}>
          <figure><Bild name={l.bild} alt={l.alt} sizes="(min-width: 900px) 55vw, 100vw" wichtig={l.id === "moebel"} /><figcaption>3D-Visualisierung</figcaption></figure>
          <div>
            <h2 id={`t-${l.id}`}>{l.titel}</h2>
            {l.text.map((t) => <p key={t}>{t}</p>)}
            <dl className="fakten">{l.dazu.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <Link className="knopf" href={l.ziel}>{l.knopf}</Link>
          </div>
        </section>
      ))}
    </>
  );
}
