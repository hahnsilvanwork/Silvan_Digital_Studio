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
      "de": "/images/projects/schreinerei-retina.webp?v=20261223c",
      "en": "/images/projects/schreinerei-retina.webp?v=20261223c"
    },
    "demoUrl": "https://silvan-demo-schreinerei.vercel.app",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Schreinerei",
        "seoTitle": "Schreinerei Holzrain: Beispiel-Website | SILVAN",
        "tagline": "Das Möbel sehen und planen, bevor der Schreiner kommt.",
        "seoDescription": "Beispiel-Website für eine fiktive Schreinerei: Regal, Sideboard oder Tisch in 3D planen, Holz vergleichen, Richtpreis sehen und anfragen.",
        "challenge": "Wer ein Möbel nach Mass möchte, kann sich Grösse und Preis oft schwer vorstellen. Die Schreinerei wiederum braucht Masse und Holzart, bevor sie eine Anfrage beurteilen kann.",
        "approach": "Die Startseite ist ein bewohnter Raum: Tippt man auf ein Möbel, erscheinen Holz, Masse und Preis. Im Möbelplaner stellt man Regal, Sideboard oder Tisch selbst zusammen und dreht es in 3D.",
        "outcome": "Besucher planen ein Regal, ein Sideboard oder einen Tisch, sehen den Richtpreis und schicken den Plan gleich mit der Anfrage mit.",
        "imageAlt": "Startseite der fiktiven Schreinerei Holzrain mit einem Esszimmer, in dem sich die Möbel antippen lassen"
      },
      "en": {
        "category": "Joinery",
        "seoTitle": "Schreinerei Holzrain: Example Website | SILVAN",
        "tagline": "See and plan the furniture before the joiner visits.",
        "seoDescription": "An example website for a fictional joinery: plan a shelf, sideboard or table in 3D, compare woods, see a guide price and enquire. Demo in German.",
        "challenge": "People who want made-to-measure furniture often find it hard to picture the size and the price. The joinery, in turn, needs dimensions and the type of wood before it can judge an enquiry.",
        "approach": "The home page is a lived-in room: tap a piece of furniture to see its wood, size and price. In the planner, visitors put together a shelf, sideboard or table themselves and turn it in 3D.",
        "outcome": "Visitors plan a shelf, a sideboard or a table, see a guide price and send the plan along with their enquiry.",
        "imageAlt": "German-language home page of the fictional Schreinerei Holzrain with a dining room in which the furniture can be tapped"
      }
    }
  },
  {
    "slug": "cafe-vogel",
    "name": "Café & Konditorei Vogel",
    "year": "2026",
    "image": {
      "de": "/images/projects/cafe-vogel-retina.webp?v=20261223d",
      "en": "/images/projects/cafe-vogel-retina.webp?v=20261223d"
    },
    "demoUrl": "https://silvan-demo-cafe-vogel.vercel.app",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Café & Konditorei",
        "seoTitle": "Café & Konditorei Vogel: Beispiel-Website | SILVAN",
        "tagline": "Was gibt es, und ist gerade offen?",
        "seoDescription": "Beispiel-Website für ein fiktives Café mit Konditorei: Theke mit Preisen, aktuelle Öffnungszeiten, Tischanfrage und ein Tortenplaner zum Ausprobieren.",
        "challenge": "Gäste wollen meistens zwei Dinge wissen: Was gibt es, und ist gerade offen? Beides soll ohne Suchen sichtbar sein, auch unterwegs auf dem Handy.",
        "approach": "Die Startseite ist die Theke: Gipfeli, Brot und Torten stehen mit Preis auf dem Holzbrett. Tippt man etwas an, hüpft die Blaumeise hin. Oben steht, ob gerade offen ist, und im Tortenplaner stellt man die eigene Torte zusammen.",
        "outcome": "Gäste sehen Preise und Öffnungszeiten sofort. Sie fragen einen Tisch an oder planen eine Torte und schicken sie gleich mit.",
        "imageAlt": "Startseite des fiktiven Café Vogel mit Gipfeli, Brot, Cappuccino und Torten auf einer Theke, dazu die Preise und eine Blaumeise"
      },
      "en": {
        "category": "Café & patisserie",
        "seoTitle": "Café & Konditorei Vogel: Example Website | SILVAN",
        "tagline": "What is on the menu, and is it open now?",
        "seoDescription": "An example website for a fictional café and patisserie: a counter with prices, current opening hours, a table enquiry and a cake planner. Demo in German.",
        "challenge": "Guests usually want to know two things: what is on the menu, and is it open right now? Both should be visible without searching, including on a phone.",
        "approach": "The home page is the counter: croissants, bread and cakes stand on a wooden shelf with their prices. Tap one and the blue tit hops over to it. The top line says whether the café is open, and a planner lets guests put together their own cake.",
        "outcome": "Guests see prices and opening hours straight away. They ask for a table or plan a cake and send it along.",
        "imageAlt": "German-language home page of the fictional Café Vogel with a croissant, bread, cappuccino and cakes on a counter, their prices and a blue tit"
      }
    }
  },
  {
    "slug": "salon-lumiere",
    "name": "Salon Lumière",
    "year": "2026",
    "image": {
      "de": "/images/projects/salon-lumiere-retina.webp?v=20261223c",
      "en": "/images/projects/salon-lumiere-retina.webp?v=20261223c"
    },
    "demoUrl": "https://silvan-demo-salon-lumiere.vercel.app",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Coiffeur",
        "seoTitle": "Salon Lumière: Beispiel-Website | SILVAN",
        "tagline": "Welcher Schnitt gefällt Ihnen?",
        "seoDescription": "Beispiel-Website für einen fiktiven Coiffeursalon: Frisuren ansehen, Preis und Dauer vergleichen und einen Termin anfragen.",
        "challenge": "Wer zum Coiffeur geht, hat oft ein Bild im Kopf, kennt aber den Fachbegriff nicht. Preis und Dauer sollen trotzdem sofort klar sein.",
        "approach": "Grosse Fotos zeigen vier Frisuren. Wer eine antippt, sieht Leistung, Preis und Dauer dazu. Darunter steht die ganze Preisliste, und jede Zeile führt direkt zur Anfrage.",
        "outcome": "Besucher wählen eine Frisur oder Leistung und einen der nächsten offenen Tage. Alles steht danach schon in der Anfrage.",
        "imageAlt": "Startseite des fiktiven Salon Lumière mit vier Frisuren zur Auswahl"
      },
      "en": {
        "category": "Hair salon",
        "seoTitle": "Salon Lumière: Example Website | SILVAN",
        "tagline": "Which cut do you like?",
        "seoDescription": "An example website for a fictional hair salon: browse hairstyles, compare price and duration and request an appointment. Demo in German.",
        "challenge": "People often have a picture in mind when they go to the hairdresser, but not the technical term. Price and duration should still be clear at once.",
        "approach": "Large photographs show four hairstyles. Tap one to see the service, price and duration. The full price list follows, and every line leads straight to the enquiry.",
        "outcome": "Visitors choose a hairstyle or service and one of the next open days. Everything is then already filled in on the enquiry form.",
        "imageAlt": "German-language home page of the fictional Salon Lumière with four hairstyles to choose from"
      }
    }
  },
  {
    "slug": "spurwerk",
    "name": "Spurwerk Veloatelier",
    "year": "2026",
    "image": {
      "de": "/images/projects/spurwerk-retina.webp?v=20261223d",
      "en": "/images/projects/spurwerk-retina.webp?v=20261223d"
    },
    "demoUrl": "https://silvan-demo-spurwerk.vercel.app/",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Veloatelier & Werkstatt",
        "seoTitle": "Spurwerk Veloatelier: Beispiel-Website | SILVAN",
        "tagline": "Velo kaputt? Antippen, was klemmt, und der Preis steht da.",
        "seoDescription": "Beispiel-Website für ein fiktives Veloatelier: am Velo antippen, was klemmt, den Preis sehen und die Reparatur anmelden.",
        "challenge": "Wer ein kaputtes Velo hat, will wissen: Was kostet das, und wann ist es fertig? Fachwörter kennt kaum jemand.",
        "approach": "Die Startseite zeigt ein Velo. Man tippt an, was klemmt: Bremsen, Kette oder Reifen. Der Preis rechnet sofort mit. Darunter stehen aufgefrischte Occasionen mit der passenden Körpergrösse.",
        "outcome": "Besucher stellen ihre Reparatur zusammen, sehen den Preis und melden das Velo an. Die Auswahl steht schon in der Anmeldung.",
        "imageAlt": "Startseite des fiktiven Spurwerk Veloateliers mit einem mintgrünen Velo, an dem sich Bremsen, Kette und Reifen antippen lassen"
      },
      "en": {
        "category": "Bicycle shop & workshop",
        "seoTitle": "Spurwerk Veloatelier: Example Website | SILVAN",
        "tagline": "Broken bike? Tap what is wrong and see the price.",
        "seoDescription": "An example website for a fictional bicycle workshop: tap the faulty part, see the price and book the repair. Demo in German.",
        "challenge": "People with a broken bike want to know what it costs and when it is ready. Hardly anyone knows the technical terms.",
        "approach": "The home page shows a bicycle. Visitors tap what is wrong: brakes, chain or tyres. The price adds up straight away. Below are refurbished used bikes with the rider height they fit.",
        "outcome": "Visitors put together their repair, see the price and book the bike in. Their selection is already in the form.",
        "imageAlt": "German-language home page of the fictional Spurwerk Veloatelier with a mint green bicycle on which brakes, chain and tyres can be tapped"
      }
    }
  }
];
export function getProject(slug: string): Project | undefined { return projects.find(project => project.slug === slug); }
export function getAdjacentProject(slug: string): Project | undefined {
 const index = projects.findIndex(project => project.slug === slug);
 return index < 0 ? undefined : projects[(index + 1) % projects.length];
}
