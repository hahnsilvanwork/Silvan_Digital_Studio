import type { Locale } from './types';

export interface OwnProject {
  readonly id: 'rival' | 'dorfkarte';
  readonly name: string;
  readonly kind: Record<Locale, string>;
  readonly text: Record<Locale, string>;
  readonly points: Record<Locale, readonly string[]>;
  readonly picture: { readonly src: string; readonly alt: Record<Locale, string> };
  readonly link?: { readonly href: string; readonly label: Record<Locale, string> };
  readonly note: Record<Locale, string>;
}

/** Things Silvan really built and uses. Approved for the website on 23 December 2026. */
export const ownProjects: readonly OwnProject[] = [
  {
    id: 'dorfkarte',
    name: '3D-Dorfkarte Boppelsen',
    kind: { de: 'Interaktive Karte im Browser', en: 'Interactive map in the browser' },
    text: {
      de: 'Mein Wohnort zum Drehen und Zoomen: Häuser und Wald in 3D, dazu Anlässe, Abfuhrtermine und Bushaltestellen an einem Ort.',
      en: 'The village I live in, to turn and zoom: houses and forest in 3D, plus events, waste collection dates and bus stops in one place.',
    },
    points: { de: ['3D direkt im Browser', 'Termine auf der Karte', 'Fürs Handy gemacht'], en: ['3D right in the browser', 'Dates on the map', 'Made for phones'] },
    picture: { src: '/images/eigene/dorfkarte-geraete.webp', alt: { de: '3D-Karte von Boppelsen auf Laptop und Handy, mit Häusern, Haltestellen und den nächsten Anlässen', en: '3D map of Boppelsen on a laptop and a phone, with houses, stops and upcoming events' } },
    link: { href: 'https://dorfkarte-boppelsen.vercel.app', label: { de: 'Dorfkarte öffnen', en: 'Open the village map' } },
    note: { de: 'Eigenes, unabhängiges Projekt. Kein Angebot der Gemeinde. Kartendaten: swisstopo, GIS-ZH.', en: 'My own independent project, not a service of the municipality. Map data: swisstopo, GIS-ZH.' },
  },
  {
    id: 'rival',
    name: 'RIVAL',
    kind: { de: 'Sport-App fürs Handy', en: 'Sports app for the phone' },
    text: {
      de: 'Zwei Freunde, ein Ziel pro Tag. Die App zeigt, wer weiter oben am Berg ist, wie viele Liegestütze heute noch fehlen und wie lange die Serie schon hält.',
      en: 'Two friends, one goal a day. The app shows who is higher up the mountain, how many push-ups are still missing today and how long the streak has lasted.',
    },
    points: { de: ['Läuft wie eine App', 'Fortschritt auf einen Blick', 'Eigene Gestaltung'], en: ['Runs like an app', 'Progress at a glance', 'Designed from scratch'] },
    picture: { src: '/images/eigene/rival-geraete.webp', alt: { de: 'RIVAL auf zwei Handys: Startansicht mit Bergroute und Tagesziel, daneben der Verlauf', en: 'RIVAL on two phones: start screen with the mountain route and daily goal, and the progress view' } },
    note: { de: 'Eigenes Projekt. Name und Zahlen im Bild sind Beispiele.', en: 'My own project. The name and numbers in the picture are examples.' },
  },
];
