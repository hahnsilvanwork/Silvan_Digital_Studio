import type { Locale } from "./types";
interface ProjectCopy {
 readonly category: string; readonly tagline: string; readonly seoTitle: string;
 readonly seoDescription: string; readonly challenge: string; readonly approach: string;
 readonly outcome: string; readonly imageAlt: string;
}
export interface Project {
 readonly slug: string; readonly name: string; readonly year: string;
 readonly image: Readonly<Record<Locale, string>>; readonly demoUrl: string;
 readonly demoUrlEn?: string;
 readonly status: "demo-concept";
 readonly copy: Readonly<Record<Locale, ProjectCopy>>;
}
export const projects: readonly Project[] = [
  {
    "slug": "schreinerei",
    "name": "Schreinerei Holzrain",
    "year": "2026",
    "image": {
      "de": "/images/projects/schreinerei-retina.webp?v=20261223",
      "en": "/images/projects/schreinerei-retina.webp?v=20261223"
    },
    "demoUrl": "https://silvan-demo-schreinerei.vercel.app",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Schreinerei",
        "seoTitle": "Schreinerei Holzrain: Beispiel-Website | SILVAN",
        "tagline": "Das eigene Möbel planen, bevor der Schreiner kommt.",
        "seoDescription": "Beispiel-Website für eine fiktive Schreinerei: Regal, Sideboard oder Tisch in 3D planen, Holz vergleichen, Richtpreis sehen und anfragen.",
        "challenge": "Wer ein Möbel nach Mass möchte, kann sich Grösse und Preis oft schwer vorstellen. Die Schreinerei wiederum braucht Masse und Holzart, bevor sie eine Anfrage beurteilen kann.",
        "approach": "Besucher ziehen am Meterstab und wählen das Holz. Das Möbel baut sich sofort in 3D um, ein Richtpreis rechnet mit. Wer lieber nur schreibt oder anruft, kommt ohne Planer zum Kontakt.",
        "outcome": "Besucher planen ein Regal, ein Sideboard oder einen Tisch und schicken den Plan samt Massen gleich mit der Anfrage mit.",
        "imageAlt": "Startseite der fiktiven Schreinerei Holzrain mit einem Sideboard aus Nussbaum über einem gelben Meterstab"
      },
      "en": {
        "category": "Joinery",
        "seoTitle": "Schreinerei Holzrain: Example Website | SILVAN",
        "tagline": "Plan your own furniture before the joiner visits.",
        "seoDescription": "An example website for a fictional joinery: plan a shelf, sideboard or table in 3D, compare woods, see a guide price and enquire. Demo in German.",
        "challenge": "People who want made-to-measure furniture often find it hard to picture the size and the price. The joinery, in turn, needs dimensions and the type of wood before it can judge an enquiry.",
        "approach": "Visitors drag along a folding rule and choose the wood. The furniture rebuilds itself in 3D straight away and a guide price updates with it. Anyone who would rather write or call can do so without the planner.",
        "outcome": "Visitors plan a shelf, a sideboard or a table and send the plan and its dimensions along with their enquiry.",
        "imageAlt": "German-language home page of the fictional Schreinerei Holzrain with a walnut sideboard above a yellow folding rule"
      }
    }
  },
  {
    "slug": "cafe-vogel",
    "name": "Café & Konditorei Vogel",
    "year": "2026",
    "image": {
      "de": "/images/projects/cafe-vogel-retina.webp?v=20261223",
      "en": "/images/projects/cafe-vogel-retina.webp?v=20261223"
    },
    "demoUrl": "https://silvan-demo-cafe-vogel.vercel.app",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Café & Konditorei",
        "seoTitle": "Café & Konditorei Vogel: Beispiel-Website | SILVAN",
        "tagline": "Die Speisekarte ist die Startseite.",
        "seoDescription": "Beispiel-Website für ein fiktives Café mit Konditorei: Speisekarte auf der Startseite, aktuelle Öffnungszeiten und eine Tischanfrage zum Ausprobieren.",
        "challenge": "Gäste wollen meistens zwei Dinge wissen: Was gibt es, und ist gerade offen? Beides soll ohne Suchen sichtbar sein, auch unterwegs auf dem Handy.",
        "approach": "Vier farbige Bänder führen direkt zu Frühstück, Gebäck, Torten und Kaffee. Darüber steht, ob das Café gerade offen ist. Eine gezeichnete Blaumeise sitzt dort, wo es zur Tageszeit passt.",
        "outcome": "Gäste sehen Karte, Preise und Öffnungszeiten sofort und können eine Tischanfrage vorbereiten.",
        "imageAlt": "Startseite des fiktiven Café Vogel mit vier farbigen Bändern für Frühstück, Gebäck, Torten und Kaffee und einer gezeichneten Blaumeise"
      },
      "en": {
        "category": "Café & patisserie",
        "seoTitle": "Café & Konditorei Vogel: Example Website | SILVAN",
        "tagline": "The menu is the home page.",
        "seoDescription": "An example website for a fictional café and patisserie: the menu on the home page, current opening hours and a table enquiry to try. Demo in German.",
        "challenge": "Guests usually want to know two things: what is on the menu, and is it open right now? Both should be visible without searching, including on a phone.",
        "approach": "Four coloured bands lead straight to breakfast, pastries, cakes and coffee. Above them the page says whether the café is open right now. A drawn blue tit sits wherever suits the time of day.",
        "outcome": "Guests see the menu, prices and opening hours straight away and can prepare a table enquiry.",
        "imageAlt": "German-language home page of the fictional Café Vogel with four coloured bands for breakfast, pastries, cakes and coffee and a drawn blue tit"
      }
    }
  },
  {
    "slug": "salon-lumiere",
    "name": "Salon Lumière",
    "year": "2026",
    "image": {
      "de": "/images/projects/salon-lumiere-retina.webp?v=20261223",
      "en": "/images/projects/salon-lumiere-retina.webp?v=20261223"
    },
    "demoUrl": "https://silvan-demo-salon-lumiere.vercel.app",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Coiffeur",
        "seoTitle": "Salon Lumière: Beispiel-Website | SILVAN",
        "tagline": "Haarfarbe bei Tageslicht ansehen.",
        "seoDescription": "Beispiel-Website für einen fiktiven Coiffeursalon: Haarfarben in verschiedenem Licht ansehen, Preise vergleichen und einen Termin anfragen.",
        "challenge": "Eine Haarfarbe wirkt am Fenster anders als unter Lampen. Die Website soll das zeigen und gleichzeitig schnell zu Preisen und Termin führen.",
        "approach": "Gezeichnetes Haar reagiert auf Farbton und Licht. Darunter steht eine grosse Preisliste, und jede Zeile führt direkt zur Anfrage mit der gewählten Leistung.",
        "outcome": "Besucher wählen Farbton, Leistung und einen der nächsten offenen Tage. Alles steht danach schon in der Anfrage.",
        "imageAlt": "Startseite des fiktiven Salon Lumière mit gezeichnetem kupferfarbenem Haar und Auswahl für Farbton und Licht"
      },
      "en": {
        "category": "Hair salon",
        "seoTitle": "Salon Lumière: Example Website | SILVAN",
        "tagline": "See hair colour in daylight.",
        "seoDescription": "An example website for a fictional hair salon: view hair colours in different light, compare prices and request an appointment. Demo in German.",
        "challenge": "A hair colour looks different by the window than under lamps. The website should show that, while leading quickly to prices and an appointment.",
        "approach": "Drawn hair responds to the shade and the light. Below it is a large price list, and every line leads straight to the enquiry with that service selected.",
        "outcome": "Visitors choose a shade, a service and one of the next open days. All of it is then already in the enquiry.",
        "imageAlt": "German-language home page of the fictional Salon Lumière with drawn copper hair and a choice of shade and light"
      }
    }
  },
  {
    "slug": "spurwerk",
    "name": "Spurwerk Veloatelier",
    "year": "2026",
    "image": {
      "de": "/images/projects/spurwerk-retina.webp?v=20261223",
      "en": "/images/projects/spurwerk-retina.webp?v=20261223"
    },
    "demoUrl": "https://silvan-demo-spurwerk.vercel.app/",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Veloatelier & Werkstatt",
        "seoTitle": "Spurwerk Veloatelier: Beispiel-Website | SILVAN",
        "tagline": "Das passende Velo. Der nächste Schritt ist klar.",
        "seoDescription": "Beispiel-Website für ein fiktives Veloatelier: Velokategorien vergleichen, Werkstattleistungen ansehen und eine Beratungs- oder Probefahrtanfrage vorbereiten.",
        "challenge": "Besucher sollen ein passendes Velo finden oder Hilfe für eine Reparatur anfragen können, auch ohne Fachwissen und auf dem Handy.",
        "approach": "Eigene Seiten führen durch Velokategorien, Werkstatt und Beratung. Grosse Velobilder, helle Flächen und dunkelgrüne Akzente prägen den Auftritt. Filter helfen bei der Auswahl. Bei den Werkstattleistungen stehen Richtpreise.",
        "outcome": "Besucher können eine Velokategorie auswählen und eine Beratungs- oder Probefahrtanfrage vorbereiten. Die gewählte Kategorie und die Art der Anfrage werden ins Formular übernommen. Das Beispiel ist keine echte Terminbuchung.",
        "imageAlt": "Startseite des fiktiven Spurwerk Veloateliers mit grünem Velo und hellen Flächen"
      },
      "en": {
        "category": "Bicycle shop & workshop",
        "seoTitle": "Spurwerk Veloatelier: Example Website | SILVAN",
        "tagline": "Find the right bike. See the next step.",
        "seoDescription": "An example website for a fictional bicycle shop: compare bike categories, explore workshop services and prepare an advice or test-ride enquiry. Demo in German.",
        "challenge": "Visitors need to find a suitable bike or ask about a repair, even without technical knowledge and when browsing on their phone.",
        "approach": "Dedicated pages introduce bike categories, workshop services and advice. Large bicycle images, light backgrounds and forest-green accents shape the design. Filters help visitors explore the range, while workshop services include guide prices.",
        "outcome": "Visitors can choose a bike category and prepare an advice or test-ride enquiry. Their chosen category and enquiry type carry through to the form. This example does not book a real appointment. The demo is in German.",
        "imageAlt": "German-language home page of the fictional Spurwerk Veloatelier with a green bicycle and light backgrounds"
      }
    }
  }
];
export function getProject(slug: string): Project | undefined { return projects.find(project => project.slug === slug); }
export function getAdjacentProject(slug: string): Project | undefined {
 const index = projects.findIndex(project => project.slug === slug);
 return index < 0 ? undefined : projects[(index + 1) % projects.length];
}
