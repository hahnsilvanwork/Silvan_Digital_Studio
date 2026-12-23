export const menuSections = [
  {
    id: "fruehstueck",
    band: "Frühstück",
    title: "Frühstück",
    subtitle: "Ab Türöffnung bis 11 Uhr",
    items: [
      {
        name: "Frühstückskorb für zwei",
        desc: "Frisches Brot, Gipfeli, Butter, hausgemachte Konfitüre, Käse, Aufschnitt, Früchte der Saison und Orangensaft",
        price: "28.00",
      },
      {
        name: "Bürli & Butter",
        desc: "Drei frische Bürli mit Butter und Konfitüre",
        price: "6.50",
      },
      {
        name: "Rühreier auf Toast",
        desc: "Mit frischen Kräutern und Tomatensalat",
        price: "12.00",
      },
      {
        name: "Müesli der Saison",
        desc: "Mit Joghurt, frischen Früchten und Honig",
        price: "9.50",
      },
    ],
  },
  {
    id: "backwaren",
    band: "Gebäck",
    title: "Gebäck und Brot",
    subtitle: "Jeden Morgen frisch aus der Backstube",
    items: [
      {
        name: "Gipfeli",
        desc: "Mit viel Butter gebacken, aussen knusprig",
        price: "2.50",
      },
      {
        name: "Buttergebäck",
        desc: "Kleine Guetzli, am liebsten zum Kaffee",
        price: "2.80",
      },
      {
        name: "Sauerteigbrot",
        desc: "Aus dem Steinofen, halber Laib",
        price: "5.80",
      },
      {
        name: "Nussgipfel",
        desc: "Mit Haselnussfüllung, lauwarm serviert",
        price: "3.20",
      },
      {
        name: "Linzer Torte",
        desc: "Mit Johannisbeergelee und feinem Mürbteig",
        price: "6.50",
      },
      {
        name: "Éclair au Chocolat",
        desc: "Brandteig mit Schokoladencreme und Schokoladenglasur",
        price: "5.80",
      },
      {
        name: "Apfelstrudel",
        desc: "Knuspriger Blätterteig, Zimtäpfel, Puderzucker",
        price: "5.50",
      },
      {
        name: "Pralinés (6 Stück)",
        desc: "Hausgemacht, jede Woche eine andere Auswahl",
        price: "14.00",
      },
    ],
  },
  {
    id: "torten",
    band: "Torten",
    title: "Torten",
    subtitle: "Stückweise am Tisch oder ganz zum Mitnehmen",
    items: [
      {
        name: "Schwarzwälder Kirschtorte",
        desc: "Schokolade, Kirschen und Rahm",
        price: "7.50",
      },
      {
        name: "Käsekuchen",
        desc: "Cremig und leicht, auf einem Mürbteigboden",
        price: "6.50",
      },
      {
        name: "Geburtstagstorte",
        desc: "Auf Bestellung, nach Ihren Wünschen, für mindestens 6 Personen",
        price: "ab 55.00",
      },
      {
        name: "Hochzeitstorte",
        desc: "Auf Bestellung, nach einem Gespräch mit der Konditorin",
        price: "auf Anfrage",
      },
    ],
  },
  {
    id: "kaffee",
    band: "Kaffee",
    title: "Kaffee und Tee",
    subtitle: "Auf Wunsch mit Hafermilch",
    items: [
      {
        name: "Café Crème",
        desc: "Langer schwarzer Kaffee, mild geröstet",
        price: "4.50",
      },
      { name: "Espresso", desc: "Kurz und kräftig", price: "3.80" },
      {
        name: "Cappuccino",
        desc: "Doppelter Espresso, aufgeschäumte Vollmilch",
        price: "5.00",
      },
      {
        name: "Latte Macchiato",
        desc: "Viel Milch, in der grossen Tasse",
        price: "5.50",
      },
      {
        name: "Heisse Schokolade",
        desc: "Hausgemacht mit Guanaja-Kuvertüre",
        price: "5.80",
      },
      {
        name: "Tee (Auswahl)",
        desc: "Schwarztee, Kräutertee oder Grüntee, frisch zubereitet",
        price: "4.20",
      },
    ],
  },
];

// One spelling for every price on the site: «CHF 4.50», «ab CHF 55.00», «auf Anfrage».
export function formatPrice(price: string): string {
  return price.replace(/\d+\.\d{2}/, "CHF $&");
}

export const featuredMenu = [
  "Gipfeli",
  "Sauerteigbrot",
  "Cappuccino",
  "Schwarzwälder Kirschtorte",
  "Pralinés (6 Stück)",
  "Käsekuchen",
].map((name) => {
  const item = menuSections
    .flatMap((section) => section.items)
    .find((item) => item.name === name);
  if (!item) throw new Error("Missing featured menu item: " + name);
  return item;
});
