import type { Metadata } from "next";
import Link from "@/components/Weg";
import { Foto } from "@/components/Foto";

export const metadata: Metadata = { title: "Leistungen" };

type L = { id: string; titel: string; foto: string; alt: string; text: string[]; dazu: [string, string][]; knopf: string; ziel: string };
const LISTE: L[] = [
  {
    id: "schraenke", titel: "Einbauschränke", foto: "schrank", alt: "Einbauschrank aus Eiche mit offener Türe",
    text: [
      "Unter der Dachschräge, in der Nische neben dem Kamin, über dem Heizkörper: Dort passt kein Schrank ab Stange. Wir bauen ihn von Wand zu Wand.",
      "Innen teilen wir ihn nach dem ein, was hineinkommt. Zählen Sie vorher Ihre Mäntel, Schuhe und Koffer.",
    ],
    dazu: [["Das hilft uns", "Breite, Höhe und Tiefe des Platzes und ein Foto der Wand"], ["Dauer", "Etwa neun Wochen von der Anfrage bis zur Montage"], ["Preis", "Ein Regal rechnet Ihnen der Möbelplaner sofort aus"]],
    knopf: "Schrank anfragen", ziel: "/?thema=M%C3%B6bel%20nach%20Mass#anfrage",
  },
  {
    id: "kuechen", titel: "Küchen", foto: "kueche", alt: "Kücheneck mit offenem Eichenregal, weissen Fronten und Backofen",
    text: [
      "Zuerst fragen wir, wie Sie kochen: allein oder zu dritt, jeden Tag oder am Wochenende. Daraus ergibt sich, wo Herd, Wasser und Kühlschrank hingehören.",
      "Es muss nicht immer alles neu sein. Sind die Schränke noch gut, tauschen wir nur Fronten, Griffe und Abdeckung. Das spart Geld und eine Woche Baustelle.",
    ],
    dazu: [["Das hilft uns", "Ein Grundriss oder eine Skizze mit Fenstern und Anschlüssen, dazu Fotos"], ["Dauer", "Drei bis vier Monate, neue Fronten etwa sechs Wochen"], ["Mit dabei", "Wir sprechen Termine mit Sanitär und Elektriker ab"]],
    knopf: "Küche anfragen", ziel: "/?thema=K%C3%BCche#anfrage",
  },
  {
    id: "tische", titel: "Tische und Bänke", foto: "tischecke", alt: "Ecke eines Eichentischs am Fenster mit Tassen und Tüchern",
    text: [
      "Ein guter Tisch hält Jahrzehnte. Wir bauen ihn aus massivem Holz und ölen ihn, dann lassen sich Flecken und Kratzer später wegschleifen.",
      "Pro Person rechnen wir mit 60 cm Breite. Wer oft Gäste hat, nimmt eine Bank dazu.",
    ],
    dazu: [["Das hilft uns", "Länge und Breite des Raums, und wie viele am Tisch sitzen"], ["Dauer", "Sechs bis acht Wochen"], ["Holz", "Eiche, Nussbaum, Esche oder Ulme"]],
    knopf: "Tisch im Planer öffnen", ziel: "/planer/",
  },
  {
    id: "tueren", titel: "Türen", foto: "garderobe", alt: "Eingang mit Türe, Sitznische und Wandschrank",
    text: [
      "In alten Häusern ist keine Öffnung gleich gross. Wir messen jede einzeln und bauen die Türe so, dass sie zu den vorhandenen passt, auch bei Profilen und Beschlägen.",
      "Klemmt eine Türe nur, hobeln wir sie nach oder richten die Bänder. Dafür braucht es keine neue.",
    ],
    dazu: [["Das hilft uns", "Lichte Breite und Höhe, Wandstärke, und ein Foto einer Türe, die bleibt"], ["Dauer", "Sechs bis acht Wochen, der Einbau dauert pro Türe einen halben Tag"], ["Auf Wunsch", "Mit Glas, besserem Schallschutz oder Katzenklappe"]],
    knopf: "Türe anfragen", ziel: "/?thema=T%C3%BCre#anfrage",
  },
  {
    id: "reparaturen", titel: "Reparaturen", foto: "haende", alt: "Schreiner bearbeitet ein Holzstück in der dunklen Werkstatt",
    text: [
      "Wacklige Stühle leimen wir neu, gebrochene Teile ersetzen wir im gleichen Holz. Tischblätter schleifen wir ab und ölen sie, danach sehen sie aus wie am ersten Tag.",
      "Vor der Arbeit sagen wir Ihnen, was es kostet. Lohnt es sich nicht, sagen wir das auch.",
    ],
    dazu: [["Das hilft uns", "Zwei Fotos: das ganze Möbel und die kaputte Stelle"], ["Dauer", "Kleines in einer Woche, ein Tischblatt in zwei bis drei"], ["Bringen oder holen", "Was ins Auto passt, können Sie bringen. Den Rest holen wir ab"]],
    knopf: "Reparatur anfragen", ziel: "/?thema=Reparatur#anfrage",
  },
];

export default function Leistungen() {
  return (
    <>
      <section className="abschnitt seitenkopf">
        <h1>Leistungen</h1>
        
        <nav aria-label="Auf dieser Seite">{LISTE.map((l) => <a key={l.id} href={`#${l.id}`}>{l.titel}</a>)}</nav>
      </section>
      {LISTE.map((l) => (
        <section key={l.id} id={l.id} className={`abschnitt leistung`} aria-labelledby={`t-${l.id}`}>
          <figure><Foto name={l.foto} alt={l.alt} sizes="(min-width: 900px) 45vw, 100vw" wichtig={l.id === "schraenke"} /></figure>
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
