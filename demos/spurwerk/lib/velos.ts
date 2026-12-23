export type Velo = {
  id: string; name: string; art: "Stadt" | "Sport"; preis: number; von: number; bis: number; farbe: string; hell?: boolean;
  satz: string; text: string; gemacht: string[]; daten: [string, string][]; alt: string;
};
/** `von` und `bis`: passende Körpergrösse in cm. Alle Angaben sind Beispiele. */
export const VELOS: Velo[] = [
  { id: "blau", name: "Tiefeinsteiger in Taubenblau", art: "Stadt", preis: 690, von: 155, bis: 172, farbe: "#0f5fd0", hell: true, alt: "Taubenblaues Damenvelo mit Korb vor einer leuchtend blauen Wand",
    satz: "Für die Stadt, mit Korb und Gepäckträger.", text: "Du steigst tief ein und sitzt aufrecht. Das hilft im Verkehr, weil du über die Autos siehst.",
    gemacht: ["Neue Pneus und Schläuche", "Bremsbeläge ersetzt", "Ledersattel gefettet"], daten: [["Gänge", "8, Kettenschaltung"], ["Räder", "28 Zoll"], ["Gewicht", "15 kg"]] },
  { id: "petrol", name: "Einkaufsvelo mit Kiste", art: "Stadt", preis: 780, von: 170, bis: 188, farbe: "#f08a1c", alt: "Petrolfarbenes Velo mit Korb vorne und Holzkiste hinten vor einer orangen Wand",
    satz: "Korb vorne, Kiste hinten, Platz für den Wocheneinkauf.", text: "Die Kiste ist verschraubt und hält 20 Kilo. Dank der breiten Pneus spürst du die Tramschienen kaum.",
    gemacht: ["Kette und Ritzel neu", "Räder zentriert", "Holzkiste in der Werkstatt gebaut"], daten: [["Gänge", "21, Kettenschaltung"], ["Räder", "28 Zoll"], ["Gewicht", "14 kg"]] },
  { id: "himmel", name: "Stadtvelo in Himmelblau", art: "Stadt", preis: 590, von: 160, bis: 178, farbe: "#a9d9d8", alt: "Himmelblaues Stadtvelo mit hellen Pneus an einem Pfosten vor einem alten Haus",
    satz: "Einfach, robust und schnell wieder startklar.", text: "Ein Velo für jeden Tag, das auch draussen stehen darf. Schutzbleche und Kettenschutz halten die Hosen sauber.",
    gemacht: ["Schaltung neu eingestellt", "Bremskabel ersetzt", "Lack ausgebessert"], daten: [["Gänge", "6, Kettenschaltung"], ["Räder", "28 Zoll"], ["Gewicht", "16 kg"]] },
  { id: "minze", name: "Klassiker in Mintgrün", art: "Stadt", preis: 850, von: 158, bis: 174, farbe: "#cfe0cd", alt: "Mintgrünes Retrovelo mit braunem Sattel an einer weissen Wand",
    satz: "Stahlrahmen aus den Siebzigern, komplett zerlegt.", text: "Wir haben jedes Teil gereinigt und wieder zusammengebaut. So eines siehst du an der Ampel kein zweites Mal.",
    gemacht: ["Komplett zerlegt und gefettet", "Tretlager neu", "Griffe und Sattel aus Leder"], daten: [["Gänge", "5, Kettenschaltung"], ["Räder", "28 Zoll"], ["Gewicht", "13 kg"]] },
  { id: "rennvelo", name: "Rennvelo in Bronze", art: "Sport", preis: 2450, von: 174, bis: 186, farbe: "#8f3514", hell: true, alt: "Bronzefarbenes Rennvelo mit gelben Pneuflanken vor einem Holztor",
    satz: "Leicht und direkt, mit Scheibenbremsen.", text: "Für lange Runden am Feierabend. Wir stellen Sattel und Lenker im Laden genau auf dich ein, das ist im Preis dabei.",
    gemacht: ["Neue Pneus", "Bremsen entlüftet", "Lager geprüft"], daten: [["Gänge", "22, Kettenschaltung"], ["Räder", "28 Zoll"], ["Gewicht", "7,9 kg"]] },
  { id: "gravel", name: "Gravelvelo in Silber", art: "Sport", preis: 1980, von: 176, bis: 192, farbe: "#33572b", hell: true, alt: "Person fährt auf einem Kiesweg durch den Wald",
    satz: "Fährt auf Asphalt schnell und auf Kies sicher.", text: "Wenn du nicht jedes Mal umdrehen willst, wo die Strasse aufhört. Schutzbleche lassen sich nachrüsten.",
    gemacht: ["Kette neu", "Pneus fast neu, 38 mm breit", "Bremsbeläge ersetzt"], daten: [["Gänge", "11, Kettenschaltung"], ["Räder", "28 Zoll"], ["Gewicht", "9,2 kg"]] },
];
export const franken = (n: number) => `CHF ${n >= 1000 ? `${Math.floor(n / 1000)}’${String(n % 1000).padStart(3, "0")}` : n}`;
export const passt = (v: Pick<Velo, "von" | "bis">, cm: number | null) => cm === null || (cm >= v.von && cm <= v.bis);
