import type { Locale } from './types';
import type { CardColour, CardPurpose, CardShape } from '../lib/card3d/card-art';

interface CardCopy {
  readonly placeholder: string;
  readonly studioLabel: string;
  readonly name: string; readonly nameHint: string;
  readonly colour: string; readonly colourNote: string; readonly colours: Record<CardColour, string>;
  readonly shape: string; readonly shapes: Record<CardShape, string>;
  readonly logo: string; readonly logoRemove: string; readonly logoLocal: string; readonly logoError: string;
  readonly request: string;
  readonly preview: string;
  readonly noteLead: string; readonly noteLogo: string;
  readonly purpose: string; readonly purposes: Record<CardPurpose, string>;
  readonly studioTitle: string; readonly studioIntro: string;
  readonly examplesTitle: string; readonly examplesIntro: string;
  readonly examples: readonly { readonly id: string; readonly opens: string; readonly business: string; readonly alt: string }[];
  readonly endingsLabel: string; readonly endings: Record<'review' | 'menu' | 'book', string>;
  readonly storyTitle: string; readonly storyIntro: string;
  readonly chapters: readonly { readonly title: string; readonly text: string; readonly alt: string }[];
  readonly layers: Record<'cover' | 'print' | 'inlay' | 'back', string>;
}

export const cardCopy: Record<Locale, CardCopy> = {
  de: {
    placeholder: 'Ihr Firmenname',
    studioLabel: 'Karte mit Ihrem Namen ansehen',
    name: 'Name Ihres Betriebs', nameHint: 'z. B. Café Sonne',
    colour: 'Farbe', colourNote: 'Schwarz und Weiss CHF\u00a069, andere Farben CHF\u00a099', colours: { black: 'Schwarz', white: 'Weiss', navy: 'Dunkelblau', green: 'Dunkelgrün', wine: 'Weinrot', orange: 'Orange', sky: 'Hellblau', rose: 'Rosa' },
    shape: 'Form', shapes: { round: 'Rund', square: 'Eckig' },
    logo: 'Logo laden', logoRemove: 'Logo entfernen', logoLocal: 'Nur für die Vorschau. Ihr Logo bleibt auf Ihrem Gerät.', logoError: 'Dieses Bild lässt sich nicht öffnen. Bitte nehmen Sie eine PNG-, JPG- oder SVG-Datei bis 8 MB.',
    request: 'Diese Karte anfragen',
    preview: 'Vorschau. Die genaue Gestaltung stimmen wir vor dem Druck ab.',
    noteLead: 'Karte aus der Vorschau', noteLogo: 'Mein Logo schicke ich Ihnen.',
    purpose: 'Was soll sich öffnen?', purposes: { review: 'Google-Bewertung', menu: 'Speisekarte', booking: 'Terminbuchung', wifi: 'WLAN' },
    studioTitle: 'Gestalten Sie Ihre Karte', studioIntro: 'Zweck, Name, Farbe und Form wählen. Die Karte ändert sich sofort.',
    examplesTitle: 'So kann Ihre Karte aussehen', examplesIntro: 'Sechs Entwürfe für erfundene Betriebe. Ihre Karte bekommt Ihr eigenes Gesicht.',
    examples: [
      { id: 'vogel', opens: 'Speisekarte', business: 'Café', alt: 'Runde weisse Karte mit Blaumeise und dem Text Speisekarte' },
      { id: 'spurwerk', opens: 'Google-Bewertung', business: 'Velowerkstatt', alt: 'Quadratische Karte in Petrol und Weiss mit der Frage Läuft dein Velo wieder?' },
      { id: 'lumiere', opens: 'Terminbuchung', business: 'Coiffeursalon', alt: 'Runde weinrote Karte mit dem Text Termin buchen' },
      { id: 'holzrain', opens: 'Kontakt speichern', business: 'Schreinerei', alt: 'Quadratische dunkle Karte mit goldenen Jahrringen und dem Text Kontakt speichern' },
      { id: 'wlan', opens: 'WLAN für Gäste', business: 'Praxis oder Pension', alt: 'Runde hellblaue Karte mit WLAN-Zeichen und QR-Code' },
      { id: 'insta', opens: 'Instagram', business: 'Laden', alt: 'Quadratische rosa Karte mit Instagram-Zeichen und dem Text Folgen Sie uns' },
    ],
    endingsLabel: 'Was sich öffnet', endings: { review: 'Bewertung', menu: 'Speisekarte', book: 'Termin' },
    storyTitle: 'So funktioniert die Karte', storyIntro: 'Hinlegen, Handy hinhalten, fertig. Mehr braucht es nicht.',
    chapters: [
      { title: 'Sie legen die Karte hin', text: 'An die Kasse, auf den Tisch oder an den Empfang. Eingerichtet ist sie schon, wenn sie bei Ihnen ankommt.', alt: 'Weisse runde NFC-Karte eines Cafés mit Google-Zeichen, Sternen und QR-Code' },
      { title: 'Innen steckt ein Chip, kein Akku', text: 'Eine feine Antenne und ein winziger Chip. Den Strom liefert das Handy beim Antippen. Die Karte müssen Sie nie laden.', alt: 'Karte in vier Schichten zerlegt: Schutzschicht, Druck, Antenne mit Chip und Rückseite' },
      { title: 'Ihr Kunde hält das Handy hin', text: 'Auf dem Bildschirm erscheint ein Hinweis, einmal darauf tippen genügt. Eine App braucht es nicht. Wer lieber scannt, nimmt den QR-Code.', alt: 'Hellblaues Handy an der Karte, auf dem Sperrbildschirm erscheint der Hinweis zum Öffnen der Google-Seite' },
      { title: 'Ihre Seite ist offen', text: 'Kein Suchen, kein Abtippen. Welche Seite sich öffnet, bestimmen Sie. Probieren Sie es aus:', alt: 'Handy mit offener Bewertungsseite und fünf leeren Sternen' },
    ],
    layers: { cover: 'Schutzschicht', print: 'Druck mit Logo', inlay: 'Antenne und Chip', back: 'Rückseite' },
  },
  en: {
    placeholder: 'Your business',
    studioLabel: 'See the card with your name',
    name: 'Name of your business', nameHint: 'e.g. Café Sonne',
    colour: 'Colour', colourNote: 'Black and white CHF\u00a069, other colours CHF\u00a099', colours: { black: 'Black', white: 'White', navy: 'Dark blue', green: 'Dark green', wine: 'Wine red', orange: 'Orange', sky: 'Light blue', rose: 'Pink' },
    shape: 'Shape', shapes: { round: 'Round', square: 'Square' },
    logo: 'Add logo', logoRemove: 'Remove logo', logoLocal: 'For the preview only. Your logo stays on your device.', logoError: 'This image cannot be opened. Please use a PNG, JPG or SVG file of up to 8 MB.',
    request: 'Enquire about this card',
    preview: 'Preview. We agree the exact design before printing.',
    noteLead: 'Card from the preview', noteLogo: 'I will send you my logo.',
    purpose: 'What should open?', purposes: { review: 'Google review', menu: 'Menu', booking: 'Booking', wifi: 'Wi-Fi' },
    studioTitle: 'Design your card', studioIntro: 'Choose purpose, name, colour and shape. The card changes straight away.',
    examplesTitle: 'What your card could look like', examplesIntro: 'Six designs for invented businesses. Your card gets a look of its own.',
    examples: [
      { id: 'vogel', opens: 'Menu', business: 'Café', alt: 'Round white card with a blue tit and the word Menu' },
      { id: 'spurwerk', opens: 'Google review', business: 'Bicycle workshop', alt: 'Square teal and white card asking whether the bike is rolling again' },
      { id: 'lumiere', opens: 'Booking', business: 'Hair salon', alt: 'Round wine-red card inviting customers to book an appointment' },
      { id: 'holzrain', opens: 'Save contact', business: 'Joinery', alt: 'Square dark card with golden growth rings and the text Save contact' },
      { id: 'wlan', opens: 'Guest Wi-Fi', business: 'Practice or guest house', alt: 'Round light blue card with a Wi-Fi symbol and a QR code' },
      { id: 'insta', opens: 'Instagram', business: 'Shop', alt: 'Square pink card with the Instagram symbol and the text Follow us' },
    ],
    endingsLabel: 'What opens', endings: { review: 'Review', menu: 'Menu', book: 'Booking' },
    storyTitle: 'How the card works', storyIntro: 'Put it down, hold up a phone, done. That is all it takes.',
    chapters: [
      { title: 'You put the card down', text: 'At the till, on the table or at reception. It is already set up when it reaches you.', alt: 'Round white NFC card of a café with the Google mark, stars and a QR code' },
      { title: 'Inside is a chip, not a battery', text: 'A fine antenna and a tiny chip. The phone supplies the power when it is held close. You never have to charge the card.', alt: 'Card taken apart into four layers: protective layer, print, antenna with chip, and back' },
      { title: 'Your customer holds up the phone', text: 'A notice appears on the screen and one tap opens the page. No app needed. Anyone who prefers to scan can use the QR code.', alt: 'Light blue phone at the card, a notice on the lock screen offers to open the Google page' },
      { title: 'Your page is open', text: 'No searching, no typing. You decide which page opens. Try it:', alt: 'Phone with an open review page and five empty stars' },
    ],
    layers: { cover: 'Protective layer', print: 'Print with logo', inlay: 'Antenna and chip', back: 'Back' },
  },
};
