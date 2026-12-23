import type { Locale } from './types';
import type { CardColour, CardShape } from '../lib/card3d/card-art';
import type { StoryLayer } from '../lib/card3d/stage';

interface CardCopy {
  readonly placeholder: string;
  readonly studioLabel: string;
  readonly name: string; readonly nameHint: string;
  readonly colour: string; readonly colours: Record<CardColour, string>;
  readonly shape: string; readonly shapes: Record<CardShape, string>;
  readonly logo: string; readonly logoRemove: string; readonly logoLocal: string; readonly logoError: string;
  readonly request: string;
  readonly preview: string;
  readonly noteLead: string; readonly noteLogo: string;
  readonly storyTitle: string; readonly storyIntro: string; readonly storyNote: string;
  readonly chapters: readonly { readonly title: string; readonly text: string; readonly alt: string }[];
  readonly layers: Record<StoryLayer, string>;
}

export const cardCopy: Record<Locale, CardCopy> = {
  de: {
    placeholder: 'Ihr Firmenname',
    studioLabel: 'Karte mit Ihrem Namen ansehen',
    name: 'So sieht Ihre Karte aus', nameHint: 'Name Ihres Betriebs eintippen',
    colour: 'Farbe', colours: { black: 'Schwarz', white: 'Weiss', navy: 'Dunkelblau', green: 'Dunkelgrün' },
    shape: 'Form', shapes: { round: 'Rund', square: 'Eckig' },
    logo: 'Logo laden', logoRemove: 'Logo entfernen', logoLocal: 'Nur für die Vorschau. Ihr Logo bleibt auf Ihrem Gerät.', logoError: 'Dieses Bild lässt sich nicht öffnen. Bitte nehmen Sie eine PNG-, JPG- oder SVG-Datei bis 8 MB.',
    request: 'Diese Karte anfragen',
    preview: 'Vorschau. Die genaue Gestaltung stimmen wir vor dem Druck ab.',
    noteLead: 'Karte aus der Vorschau', noteLogo: 'Mein Logo schicke ich Ihnen.',
    storyTitle: 'So funktioniert die Karte', storyIntro: 'Hinlegen, antippen, bewerten. Mehr braucht es nicht.', storyNote: 'Die Karte ist vereinfacht dargestellt.',
    chapters: [
      { title: 'Sie legen die Karte hin', text: 'An die Kasse, auf den Tisch oder an den Empfang. Eingerichtet ist sie schon, wenn sie bei Ihnen ankommt.', alt: 'Schwarze runde NFC-Karte mit Google-Zeichen, Sternen und QR-Code' },
      { title: 'Innen steckt ein Chip, kein Akku', text: 'Eine feine Antenne und ein winziger Chip. Den Strom liefert das Handy beim Antippen. Die Karte müssen Sie nie laden.', alt: 'Karte in vier Schichten zerlegt: Schutzschicht, Druck, Antenne mit Chip und Rückseite' },
      { title: 'Ihr Kunde hält das Handy hin', text: 'Auf dem Handy erscheint ein Hinweis, einmal darauf tippen genügt. Eine App braucht es nicht. Wer lieber scannt, nimmt den QR-Code.', alt: 'Handy an der Karte, auf dem Bildschirm steht der Hinweis Bewertungsseite öffnen' },
      { title: 'Ihre Bewertungsseite ist offen', text: 'Kein Suchen, kein Tippen. Was der Kunde schreibt und wie viele Sterne er gibt, entscheidet er selbst. Statt der Bewertungsseite kann sich auch Ihre Speisekarte oder Terminbuchung öffnen.', alt: 'Handy mit offener Bewertungsseite und fünf leeren Sternen' },
    ],
    layers: { cover: 'Schutzschicht', print: 'Druck mit Logo', inlay: 'Antenne und Chip', back: 'Rückseite' },
  },
  en: {
    placeholder: 'Your business',
    studioLabel: 'See the card with your name',
    name: 'See your card', nameHint: 'Type your business name',
    colour: 'Colour', colours: { black: 'Black', white: 'White', navy: 'Dark blue', green: 'Dark green' },
    shape: 'Shape', shapes: { round: 'Round', square: 'Square' },
    logo: 'Add logo', logoRemove: 'Remove logo', logoLocal: 'For the preview only. Your logo stays on your device.', logoError: 'This image cannot be opened. Please use a PNG, JPG or SVG file of up to 8 MB.',
    request: 'Enquire about this card',
    preview: 'Preview. We agree the exact design before printing.',
    noteLead: 'Card from the preview', noteLogo: 'I will send you my logo.',
    storyTitle: 'How the card works', storyIntro: 'Put it down, tap, review. That is all it takes.', storyNote: 'The card is shown in simplified form.',
    chapters: [
      { title: 'You put the card down', text: 'At the till, on the table or at reception. It is already set up when it reaches you.', alt: 'Round black NFC card with the Google mark, stars and a QR code' },
      { title: 'Inside is a chip, not a battery', text: 'A fine antenna and a tiny chip. The phone supplies the power when it taps. You never have to charge the card.', alt: 'Card taken apart into four layers: protective layer, print, antenna with chip, and back' },
      { title: 'Your customer holds up the phone', text: 'A notice appears on the phone and one tap opens it. No app needed. Anyone who prefers to scan can use the QR code.', alt: 'Phone at the card, the screen shows the notice Open review page' },
      { title: 'Your review page is open', text: 'No searching, no typing. What customers write and how many stars they give is up to them. The card can also open your menu or booking page instead.', alt: 'Phone with an open review page and five empty stars' },
    ],
    layers: { cover: 'Protective layer', print: 'Print with logo', inlay: 'Antenna and chip', back: 'Back' },
  },
};
