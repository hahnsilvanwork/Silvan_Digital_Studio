import type { Holz } from "./moebel";

export type Holzinfo = { id: Holz; name: string; satz: string; text: string; gut: string; weniger: string; licht: string; haerte: number };
/** Härte nach Brinell quer zur Faser, gerundete Richtwerte in N/mm² */
export const HOELZER: Holzinfo[] = [
  {
    id: "eiche", name: "Eiche", haerte: 34,
    satz: "Das Holz für alles, was täglich gebraucht wird.",
    text: "Eiche ist hart, schwer und verzeiht viel. Die feinen dunklen Striche sind Poren. Geölt fühlt sie sich leicht rau an und lässt sich jederzeit nachschleifen.",
    gut: "Esstische, Küchenabdeckungen, Türen, Bücherregale",
    weniger: "Wenn das Möbel leicht sein soll",
    licht: "Wird mit den Jahren wärmer und etwas dunkler.",
  },
  {
    id: "nussbaum", name: "Nussbaum", haerte: 26,
    satz: "Dunkel und ruhig, mit viel Zeichnung.",
    text: "Kein Brett gleicht dem anderen. Darum schneiden wir Fronten aus demselben Stück, damit die Maserung von Tür zu Schublade weiterläuft. Nussbaum ist das teuerste der vier Hölzer.",
    gut: "Sideboards, Schreibtische, einzelne besondere Stücke",
    weniger: "Kleine dunkle Räume und knappe Budgets",
    licht: "Wird an der Sonne etwas heller.",
  },
  {
    id: "esche", name: "Esche", haerte: 38,
    satz: "Hell, zäh und kaum kaputt zu bekommen.",
    text: "Aus Esche sind auch Werkzeugstiele. Sie ist noch härter als Eiche, aber deutlich heller. Die Jahrringe sieht man klar, das wirkt frisch und nicht rustikal.",
    gut: "Stühle, Tischbeine, helle Esstische, Treppen",
    weniger: "Feuchte Räume und draussen",
    licht: "Bekommt langsam einen gelblichen Ton.",
  },
  {
    id: "fichte", name: "Fichte", haerte: 12,
    satz: "Leicht, günstig und mit Ästen.",
    text: "Fichte wächst hier in jedem Wald. Sie ist weich, ein Schlüsselbund hinterlässt Dellen. Für Regale und Schränke ist das kein Problem, und das Geld reicht für ein grösseres Möbel.",
    gut: "Regale, Schuhmöbel, Kinderzimmer, Einbauten im Keller",
    weniger: "Tischblätter und Arbeitsflächen",
    licht: "Wird honiggelb, die Äste werden rötlich.",
  },
];
