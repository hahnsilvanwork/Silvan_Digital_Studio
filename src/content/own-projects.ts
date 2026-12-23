import type { Locale } from './types';

export interface OwnProject {
  readonly id: 'rival' | 'dorfkarte';
  readonly name: string;
  readonly kind: Record<Locale, string>;
  readonly text: Record<Locale, string>;
  readonly points: Record<Locale, readonly string[]>;
  readonly picture: { readonly src: string; readonly width: number; readonly height: number; readonly alt: Record<Locale, string> };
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
    picture: { src: '/images/eigene/dorfkarte-geraete.webp', height: 2129, width: 3300, alt: { de: 'Laptop vor einer grünen Hecke mit der 3D-Karte von Boppelsen: Häuser von oben, Haltestellen und die nächsten Anlässe', en: 'Laptop in front of a green hedge with the 3D map of Boppelsen: houses from above, bus stops and upcoming events' } },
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
    picture: { src: '/images/eigene/rival-geraete.webp', height: 2133, width: 3200, alt: { de: 'Hand hält ein Handy mit der App RIVAL: Bergroute zweier Freunde und noch 10 Liegestütze bis zum Tagesziel', en: 'Hand holding a phone with the RIVAL app: the mountain route of two friends and 10 push-ups left for the daily goal' } },
    note: { de: 'Eigenes Projekt. Name und Zahlen im Bild sind Beispiele.', en: 'My own project. The name and numbers in the picture are examples.' },
  },
];
