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
      "de": "/images/projects/schreinerei-retina.webp?v=20261223b",
      "en": "/images/projects/schreinerei-retina.webp?v=20261223b"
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
      "de": "/images/projects/cafe-vogel-retina.webp?v=20261223b",
      "en": "/images/projects/cafe-vogel-retina.webp?v=20261223b"
    },
    "demoUrl": "https://silvan-demo-cafe-vogel.vercel.app",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Café & Konditorei",
        "seoTitle": "Café & Konditorei Vogel: Beispiel-Website | SILVAN",
        "tagline": "Was gibt es, und ist gerade offen?",
        "seoDescription": "Beispiel-Website für ein fiktives Café mit Konditorei: Speisekarte mit Preisen, aktuelle Öffnungszeiten und eine Tischanfrage zum Ausprobieren.",
        "challenge": "Gäste wollen meistens zwei Dinge wissen: Was gibt es, und ist gerade offen? Beides soll ohne Suchen sichtbar sein, auch unterwegs auf dem Handy.",
        "approach": "Ein Blick ins Café, daneben steht, ob es gerade offen ist. Direkt darunter führen Frühstück, Gebäck, Torten und Kaffee mit Preis zur Speisekarte. Die Blaumeise aus dem Namen sitzt mit im Bild.",
        "outcome": "Gäste sehen Karte, Preise und Öffnungszeiten sofort und können eine Tischanfrage vorbereiten.",
        "imageAlt": "Startseite des fiktiven Café Vogel mit Blick auf die Theke und den Preisen für Frühstück, Gebäck, Torten und Kaffee"
      },
      "en": {
        "category": "Café & patisserie",
        "seoTitle": "Café & Konditorei Vogel: Example Website | SILVAN",
        "tagline": "What is on the menu, and is it open now?",
        "seoDescription": "An example website for a fictional café and patisserie: a menu with prices, current opening hours and a table enquiry to try. Demo in German.",
        "challenge": "Guests usually want to know two things: what is on the menu, and is it open right now? Both should be visible without searching, including on a phone.",
        "approach": "A view into the café, and next to it whether it is open right now. Just below, breakfast, pastries, cakes and coffee lead to the menu with prices. The blue tit from the name sits in the picture.",
        "outcome": "Guests see the menu, prices and opening hours straight away and can prepare a table enquiry.",
        "imageAlt": "German-language home page of the fictional Café Vogel with a view of the counter and prices for breakfast, pastries, cakes and coffee"
      }
    }
  },
  {
    "slug": "salon-lumiere",
    "name": "Salon Lumière",
    "year": "2026",
    "image": {
      "de": "/images/projects/salon-lumiere-retina.webp?v=20261223b",
      "en": "/images/projects/salon-lumiere-retina.webp?v=20261223b"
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
        "outcome": "Visitors choose a hairstyle or service and one of the next open days. All of it is then already in the enquiry.",
        "imageAlt": "German-language home page of the fictional Salon Lumière with four hairstyles to choose from"
      }
    }
  },
  {
    "slug": "spurwerk",
    "name": "Spurwerk Veloatelier",
    "year": "2026",
    "image": {
      "de": "/images/projects/spurwerk-retina.webp?v=20261223b",
      "en": "/images/projects/spurwerk-retina.webp?v=20261223b"
    },
    "demoUrl": "https://silvan-demo-spurwerk.vercel.app/",
    "status": "demo-concept",
    "copy": {
      "de": {
        "category": "Veloatelier & Werkstatt",
        "seoTitle": "Spurwerk Veloatelier: Beispiel-Website | SILVAN",
        "tagline": "Velo kaputt? Der Preis steht nach drei Klicks da.",
        "seoDescription": "Beispiel-Website für ein fiktives Veloatelier: Reparaturpreis selbst ausrechnen, Occasionen ansehen und das Velo anmelden.",
        "challenge": "Wer ein kaputtes Velo hat, will wissen: Was kostet das, und wann ist es fertig? Fachwörter kennt kaum jemand.",
        "approach": "Die Startseite fragt in Alltagssprache, was nicht mehr geht. Beim Antippen rechnet der Preis mit. Darunter stehen aufgefrischte Occasionen mit der passenden Körpergrösse.",
        "outcome": "Besucher stellen ihre Reparatur zusammen, sehen den Preis und melden das Velo an. Die Auswahl steht schon in der Anmeldung.",
        "imageAlt": "Startseite des fiktiven Spurwerk Veloateliers in Orange mit einem Mechaniker an der Arbeit"
      },
      "en": {
        "category": "Bicycle shop & workshop",
        "seoTitle": "Spurwerk Veloatelier: Example Website | SILVAN",
        "tagline": "Broken bike? See the price in three clicks.",
        "seoDescription": "An example website for a fictional bicycle workshop: work out a repair price, browse used bikes and register a bike. Demo in German.",
        "challenge": "People with a broken bike want to know what it costs and when it is ready. Hardly anyone knows the technical terms.",
        "approach": "The home page asks in everyday words what no longer works. Each tap updates the price. Below it are refurbished used bikes with the body height they fit.",
        "outcome": "Visitors put together their repair, see the price and register the bike. Their selection is already in the form.",
        "imageAlt": "German-language home page of the fictional Spurwerk Veloatelier in orange with a mechanic at work"
      }
    }
  }
];
export function getProject(slug: string): Project | undefined { return projects.find(project => project.slug === slug); }
export function getAdjacentProject(slug: string): Project | undefined {
 const index = projects.findIndex(project => project.slug === slug);
 return index < 0 ? undefined : projects[(index + 1) % projects.length];
}
