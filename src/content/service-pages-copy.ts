import type { Locale } from './types';

interface TitledText { readonly title: string; readonly text: string }
interface Fact { readonly value: string; readonly label: string }

/** Shared wording for the navy opening and closing contact on service pages. */
export const serviceCommon = {
  de: {
    callLabel: 'Anrufen',
    bylineName: 'Silvan Hahn · Boppelsen bei Zürich',
    bylineRole: 'Persönlich erreichbar, Antwort innert 24 Stunden',
    contactIntro: 'Erstgespräch kostenlos und unverbindlich. Antwort innert 24 Stunden.',
    contactLink: 'Anfrage schreiben',
    stickyCall: 'Anrufen',
    stickyEnquiry: 'Anfrage schreiben',
    exampleAction: 'Beispiel ansehen',
    allExamples: 'Alle Beispiele ansehen',
  },
  en: {
    callLabel: 'Call',
    bylineName: 'Silvan Hahn · Boppelsen, near Zurich',
    bylineRole: 'You talk to me directly, reply within 24 hours',
    contactIntro: 'Free first consultation, no obligation. Reply within 24 hours.',
    contactLink: 'Send an enquiry',
    stickyCall: 'Call',
    stickyEnquiry: 'Send enquiry',
    exampleAction: 'View example',
    allExamples: 'See all examples',
  },
} as const satisfies Record<Locale, Record<string, string>>;

interface WebsitesPageCopy {
  readonly heroAlt: string;
  readonly facts: readonly Fact[];
  readonly includedTitle: string;
  readonly includedIntro: string;
  readonly included: readonly TitledText[];
  readonly packagesIntro: string;
  readonly vat: string;
  readonly fitLabel: string;
  readonly includesLabel: string;
  readonly fits: Readonly<Record<'simple' | 'standard' | 'premium' | 'custom', string>>;
  readonly packageLink: string;
  readonly runningTitle: string;
  readonly runningText: string;
  readonly processIntro: string;
  readonly examplesTitle: string;
  readonly examplesIntro: string;
  readonly contactTitle: string;
}

export const websitesPageCopy = {
  de: {
    heroAlt: 'Laptop mit der Website des Cafés Vogel auf einem Holztisch, dahinter Kuchen und ein Eiskaffee',
    facts: [{ value: 'ab CHF 300', label: 'einmalig, Endpreis' }, { value: '2–4 Wochen', label: 'für eine kompakte Website, sobald Texte und Bilder bereit sind' }],
    includedTitle: 'Das ist bei jeder Website dabei',
    includedIntro: 'Egal welches Paket: Diese vier Dinge sind immer Teil der Arbeit.',
    included: [
      { title: 'Aufbau und Gestaltung', text: 'Ich plane, welche Inhalte wohin gehören, und gestalte die Website passend zu Ihrem Betrieb.' },
      { title: 'Gemacht fürs Handy', text: 'Ich teste jede Seite auf dem Handy und am Computer. Texte, Menü und Kontakt sind gut lesbar und einfach zu bedienen.' },
      { title: 'Direkter Weg zu Ihnen', text: 'Kunden rufen Sie mit einem Antippen an oder schreiben Ihnen direkt.' },
      { title: 'Erst prüfen, dann online', text: 'Sie sehen sich alles in Ruhe an. Erst nach Ihrer Freigabe stelle ich die Website online.' },
    ],
    packagesIntro: 'Einmalig, als Fixpreis in Ihrer Offerte. Der Preis ab CHF 300 ist mein Einführungspreis für die ersten drei Betriebe, weil mein Studio neu ist.',
    vat: 'Endpreise in CHF. Es wird keine MWST erhoben.',
    fitLabel: 'Passt zum Beispiel für',
    includesLabel: 'Enthalten',
    fits: {
      simple: 'ein Café, einen Coiffeursalon oder eine selbständige Fachperson.',
      standard: 'einen Handwerksbetrieb mit Seiten für Leistungen, ausgeführte Arbeiten und Kontakt.',
      premium: 'ein Unternehmen mit mehreren Abteilungen oder vielen ausgeführten Projekten.',
      custom: 'einen geschützten Kundenbereich oder eine Verbindung zu Ihrer Verwaltungssoftware.',
    },
    packageLink: 'Dieses Paket besprechen',
    runningTitle: 'Was jedes Jahr dazukommt',
    runningText: 'Internetadresse und Hosting kosten jährlich zusätzlich, je nach Grösse. Der Betrag steht in Ihrer Offerte.',
    processIntro: 'Sie kennen Ihren Betrieb, ich kümmere mich um die Technik. Bei jedem Schritt wissen Sie, was als Nächstes kommt.',
    examplesTitle: 'Beispiele zum Ausprobieren',
    examplesIntro: 'Diese Websites habe ich für erfundene Betriebe entwickelt. Klicken Sie sich durch und sehen Sie, wie Kunden ein Angebot finden und eine Anfrage vorbereiten.',
    contactTitle: 'Sprechen wir über Ihre Website',
  },
  en: {
    heroAlt: 'Laptop with the Café Vogel website on a wooden table, with cake and an iced coffee behind it',
    facts: [{ value: 'from CHF 300', label: 'one-off, final price' }, { value: '2–4 weeks', label: 'for a compact website, once text and images are ready' }],
    includedTitle: 'Included with every website',
    includedIntro: 'Whichever package you choose, these four things are always part of the work.',
    included: [
      { title: 'Structure and design', text: 'I plan where each piece of content belongs and design the website to suit your business.' },
      { title: 'Made for phones', text: 'I test every page on phones and computers. Text, menu and contact details are easy to read and use.' },
      { title: 'A direct way to reach you', text: 'Customers can call you with one tap or write to you directly.' },
      { title: 'Check first, then go live', text: 'You review everything at your own pace. I only publish the website once you approve it.' },
    ],
    packagesIntro: 'One-off, as a fixed price in your quote. The price from CHF 300 is my introductory price for the first three businesses, because my studio is new.',
    vat: 'Final prices in CHF. No VAT is charged.',
    fitLabel: 'Good for',
    includesLabel: 'Included',
    fits: {
      simple: 'a café, a hair salon or a self-employed professional.',
      standard: 'a trades business with pages for services, completed work and contact.',
      premium: 'a company with several departments or many completed projects.',
      custom: 'a secure customer area or a connection to the software you run your business with.',
    },
    packageLink: 'Discuss this package',
    runningTitle: 'What you pay each year',
    runningText: 'Web address and hosting cost extra each year, depending on size. The amount is in your quote.',
    processIntro: 'You know your business, I take care of the technology. At every step you know what comes next.',
    examplesTitle: 'Examples you can try',
    examplesIntro: 'I built these websites for fictional businesses. Click through them and see how customers find a service and prepare an enquiry.',
    contactTitle: "Let's talk about your website",
  },
} as const satisfies Record<Locale, WebsitesPageCopy>;

interface PresencePageCopy {
  readonly heroAlt: string; readonly exampleTitle: string; readonly exampleIntro: string;
  readonly facts: readonly Fact[];
  readonly packagesTitle: string;
  readonly packagesIntro: string;
  readonly vat: string;
  readonly box: TitledText;
  readonly packageLink: string;
  readonly processIntro: string;
  readonly ownershipTitle: string;
  readonly ownershipIntro: string;
  readonly ownership: readonly TitledText[];
  readonly googleLinksLabel: string;
  readonly contactTitle: string;
}

export const presencePageCopy = {
  de: {
    facts: [{ value: 'ab CHF 249', label: 'für meine Arbeit, Endpreis' }, { value: 'Kostenlos', label: 'ist das Profil selbst bei Google' }],
    heroAlt: 'Hand hält ein Handy mit dem Google-Eintrag eines Cafés: Fotos, Öffnungszeiten, Adresse, Telefon und Website',
    exampleTitle: 'Der gleiche Betrieb, zweimal auf Google',
    exampleIntro: 'Vorher weiss niemand, ob offen ist. Nachher rufen Kunden direkt an.',
    packagesTitle: 'Was ich für Sie mache',
    packagesIntro: 'Für einen neuen oder einen vorhandenen Eintrag.',
    vat: 'Fixpreis in der schriftlichen Offerte. Es wird keine MWST erhoben.',
    box: { title: 'Was niemand versprechen kann', text: 'Die Reihenfolge in der Google-Suche bestimmt Google. Ich sorge dafür, dass Ihre Angaben stimmen.' },
    packageLink: 'Dieses Angebot besprechen',
    processIntro: 'Sie bestätigen die Angaben, ich trage sie ein. Bei jedem Schritt wissen Sie, was als Nächstes kommt.',
    ownershipTitle: 'Ihr Profil bleibt Ihres',
    ownershipIntro: 'Ich arbeite nur mit dem Zugriff, den Sie mir geben.',
    ownership: [
      { title: 'Sie bleiben Inhaber', text: 'Das Profil gehört Ihnen. Sie laden mich als Administrator ein, also als Person, die bearbeiten darf. Haben Sie selbst keinen Zugang, klären wir zuerst, wem das Profil gehört.' },
      { title: 'Ihr Passwort bleibt bei Ihnen', text: 'Sie geben mir kein Passwort. Meinen Zugriff können Sie jederzeit selbst wieder entfernen.' },
      { title: 'Wenn Google nachfragt', text: 'Manchmal will Google prüfen, ob der Betrieb wirklich Ihnen gehört. Ich begleite Sie dabei. Den Code geben Sie selbst bei Google ein. Wann Google das Profil freigibt, entscheidet Google.' },
    ],
    googleLinksLabel: 'Mehr dazu direkt bei Google:',
    contactTitle: 'Sprechen wir über Ihren Google-Eintrag',
  },
  en: {
    facts: [{ value: 'from CHF 249', label: 'for my work, final price' }, { value: 'Free', label: 'is the profile itself on Google' }],
    heroAlt: 'Hand holding a phone with the Google listing of a café: photos, opening hours, address, phone and website',
    exampleTitle: 'The same business on Google, twice',
    exampleIntro: 'Before, nobody knows whether it is open. After, customers call straight away.',
    packagesTitle: 'What I do for you',
    packagesIntro: 'For a new or an existing listing.',
    vat: 'Fixed price in a written quote. No VAT is charged.',
    box: { title: 'What nobody can promise', text: 'Google decides the order in search. I make sure your details are correct.' },
    packageLink: 'Discuss this service',
    processIntro: 'You confirm the details, I enter them. At every step you know what comes next.',
    ownershipTitle: 'Your profile stays yours',
    ownershipIntro: 'I only work with the access you give me.',
    ownership: [
      { title: 'You remain the owner', text: 'The profile belongs to you. You invite me as a manager, which means someone who is allowed to make changes. If you cannot access it yourself, we first find out who owns it.' },
      { title: 'Your password stays with you', text: 'You never give me a password. You can remove my access yourself at any time.' },
      { title: 'If Google asks for verification', text: 'Sometimes Google checks that the business really is yours. I guide you through it. You enter the code at Google yourself. Google decides when the profile is approved.' },
    ],
    googleLinksLabel: 'More from Google:',
    contactTitle: "Let's talk about your Google listing",
  },
} as const satisfies Record<Locale, PresencePageCopy>;

interface AutomationCase { readonly title: string; readonly today: string; readonly automated: string; readonly yours: string }
interface AutomationPageCopy {
  readonly facts: readonly Fact[];
  readonly casesIntro: string;
  readonly todayLabel: string; readonly yoursLabel: string;
  readonly automatedLabel: string;
  readonly cases: readonly AutomationCase[];
  readonly moreTitle: string;
  readonly more: readonly TitledText[];
  readonly casesNote: string;
  readonly demoTitle: string;
  readonly demoIntro: string;
  readonly demoSteps: readonly { readonly title: string; readonly description: string }[];
  readonly fitTitle: string;
  readonly fitIntro: string;
  readonly fitNote: string;
  readonly processIntro: string;
  readonly cost: TitledText;
  readonly contactTitle: string;
}

export const automationPageCopy = {
  de: {
    facts: [{ value: 'Kostenlos', label: 'ist das Erstgespräch' }, { value: 'Fixpreis', label: 'in der schriftlichen Offerte' }],
    casesIntro: 'So sieht eine Automation im Alltag aus.',
    todayLabel: 'Heute',
    automatedLabel: 'Danach',
    yoursLabel: 'Sie machen noch',
    cases: [
      { title: 'Anfragen landen von selbst in Ihrer Liste', today: 'Sie kopieren Name, Telefon und Anliegen von Hand aus jeder E-Mail.', automated: 'Jede Anfrage steht als neue Zeile in Ihrer Liste. Sie sehen sofort, wer noch auf Antwort wartet.', yours: 'Zurückrufen oder antworten.' },
      { title: 'Termin bestätigen mit einem Tippen', today: 'Sie schreiben zurück, tragen den Termin ein und hoffen, dass der Kunde daran denkt.', automated: 'Antwort, Kalendereintrag und Erinnerung entstehen von selbst.', yours: 'Einmal auf «Termin bestätigen» tippen. Probieren Sie es aus.' },
      { title: 'Offene Offerten gehen nicht vergessen', today: 'Sie merken erst Wochen später, dass sich ein Kunde auf Ihre Offerte nie gemeldet hat.', automated: 'Ist eine Offerte seit einer Woche offen, erhalten Sie Bescheid. Die Nachfrage liegt schon als Entwurf bereit.', yours: 'Kurz lesen und senden, oder gleich anrufen.' },
      { title: 'Rechnungsangaben nur einmal tippen', today: 'Sie übertragen Adresse und Positionen aus der Offerte von Hand in die Rechnung.', automated: 'Aus der angenommenen Offerte entsteht die Rechnung mit QR-Zahlteil als Entwurf.', yours: 'Prüfen und absenden.' },
    ],
    moreTitle: 'Was sich sonst noch abnehmen lässt',
    more: [
      { title: 'Eingangsbestätigung', text: 'Wer Ihr Formular ausfüllt, erhält sofort eine Antwort.' },
      { title: 'Zahlungserinnerung', text: 'Ist eine Rechnung überfällig, liegt die Erinnerung als Entwurf bereit.' },
      { title: 'Belege ablegen', text: 'Rechnungen aus dem E-Mail landen mit Datum und Firma im richtigen Ordner.' },
      { title: 'Bestellungen zusammenzählen', text: 'Aus allen Bestellungen entsteht eine Liste für den nächsten Tag.' },
      { title: 'Um eine Bewertung bitten', text: 'Nach dem Auftrag geht eine freundliche Nachricht mit dem Link raus.' },
      { title: 'Arbeitsstunden übernehmen', text: 'Stunden aus dem Kalender stehen schon im Rapport.' },
    ],
    casesNote: 'Ob das bei Ihnen geht, hängt von Ihren Programmen ab. Das kläre ich, bevor Sie eine Offerte erhalten.',
    demoTitle: 'Probieren Sie es aus: der Wochenbericht',
    demoIntro: 'So entsteht aus einer Aufgabenliste ein Wochenbericht, den Sie nur noch prüfen und freigeben.',
    demoSteps: [
      { title: 'Aufgaben ändern', description: 'Setzen Sie eine Aufgabe auf «Offen» oder «Erledigt».' },
      { title: 'Bericht erstellen', description: 'Ein Klick zählt, was erledigt und was offen ist, und schreibt den Bericht.' },
      { title: 'Prüfen und freigeben', description: 'Sie lesen den Bericht und geben ihn frei. Fehlt eine Angabe, weist der Bericht darauf hin.' },
    ],
    fitTitle: 'Wie viel Zeit steckt in dieser Arbeit?',
    fitIntro: 'Denken Sie an eine Arbeit, die sich wiederholt, und schieben Sie die Regler.',
    fitNote: 'Lohnt sich eine Automation absehbar nicht, sage ich Ihnen das ehrlich.',
    processIntro: 'Sie kennen Ihre Arbeit, ich kümmere mich um die Technik. Sie wissen bei jedem Schritt, was als Nächstes passiert.',
    cost: { title: 'Was eine Automation kostet', text: 'Je nach Aufgabe. Vor dem Start erhalten Sie einen Fixpreis in der Offerte.' },
    contactTitle: 'Erzählen Sie mir, welche Arbeit sich wiederholt',
  },
  en: {
    facts: [{ value: 'Free', label: 'first consultation' }, { value: 'Fixed price', label: 'in a written quote' }],
    casesIntro: 'This is what an automation looks like day to day.',
    todayLabel: 'Today',
    automatedLabel: 'Afterwards',
    yoursLabel: 'What you still do',
    cases: [
      { title: 'Enquiries go into your list on their own', today: 'You copy the name, phone number and request from every enquiry into a list by hand.', automated: 'Every new enquiry from your form appears as a new row in your list. You see at a glance who is still waiting for a reply.', yours: 'Call back or reply.' },
      { title: 'Confirm a booking with one tap', today: 'You write back, add the booking to your calendar and hope the customer remembers it.', automated: 'Reply, calendar entry and reminder are created on their own.', yours: 'Tap “Confirm appointment” once. Try it.' },
      { title: 'Open quotes are not forgotten', today: 'You notice weeks later that a customer never replied to your quote.', automated: 'When a quote has been open for a week, you are told. The follow-up is already waiting as a draft.', yours: 'Read it and send it, or simply call.' },
      { title: 'Invoice details typed only once', today: 'You copy the address and items from the quote into the invoice by hand.', automated: 'The accepted quote becomes a draft invoice with a Swiss QR payment slip.', yours: 'Check it and send it.' },
    ],
    moreTitle: 'What else can be taken off your hands',
    more: [
      { title: 'Confirmation of receipt', text: 'Anyone who fills in your form gets a reply straight away.' },
      { title: 'Payment reminder', text: 'When an invoice is overdue, the reminder is waiting as a draft.' },
      { title: 'Filing receipts', text: 'Invoices from your email end up in the right folder with date and company.' },
      { title: 'Adding up orders', text: 'All orders become one list for the next day.' },
      { title: 'Asking for a review', text: 'After the job, a friendly message with the link goes out.' },
      { title: 'Logging hours', text: 'Hours from your calendar are already in the work report.' },
    ],
    casesNote: 'Whether this works for you depends on your software. I check that before you receive a quote.',
    demoTitle: 'Try it: the weekly report',
    demoIntro: 'This is how a task list becomes a weekly report that you only check and approve.',
    demoSteps: [
      { title: 'Change tasks', description: 'Set a task to “Open” or “Done”.' },
      { title: 'Create the report', description: 'One click counts what is done and what is open, and writes the report.' },
      { title: 'Check and approve', description: 'You read the report and approve it. If something is missing, the report points it out.' },
    ],
    fitTitle: 'How much time goes into this work?',
    fitIntro: 'Think of a job that keeps repeating and move the sliders.',
    fitNote: 'If an automation is clearly not worth it, I will tell you honestly.',
    processIntro: 'You know your work, I take care of the technology. At every step you know what happens next.',
    cost: { title: 'What an automation costs', text: 'It depends on the task. Before we start you receive a fixed price in your quote.' },
    contactTitle: 'Tell me which work keeps repeating',
  },
} as const satisfies Record<Locale, AutomationPageCopy>;

export interface ReviewSet {
  readonly id: string;
  readonly name: string;
  readonly price: string;
  /** Price when the cards get a fully custom design instead of the logo template. */
  readonly customPrice?: string; readonly contents: string;
  readonly badge?: string;
  /** What the cards in the picture are, so nobody expects someone else's design. */
  readonly pictured?: string;
  readonly text: string;
}

interface ReviewsPageCopy {
  readonly facts: readonly Fact[];
  readonly catalogueTitle: string;
  readonly catalogueIntro: string;
  readonly pricesTitle: string;
  readonly pricesIntro: string;
  readonly vat: string;
  readonly deliveryTitle: string;
  readonly delivery: readonly TitledText[];
  readonly setsTitle: string;
  readonly setsIntro: string;
  readonly setsNote: string;
  readonly setLink: string;
  readonly setsExtraText: string;
  /** Label in front of the custom-design price; the main price is the logo or standard version. */
  readonly customDesignLabel: string;
  readonly sets: readonly ReviewSet[];
  readonly inquiryIntro: string;
  readonly inquiryNote: string;
  readonly stickyEnquiry: string;
}

export const reviewsPageCopy: Record<Locale, ReviewsPageCopy> = {
  de: {
    facts: [{ value: 'ab CHF 29', label: 'Karte, inkl. Einrichtung' }, { value: 'Einzeln', label: 'bestellbar, auch ohne Website' }],
    setsTitle: 'Drei Sets, fertig eingerichtet',
    setsIntro: 'Sie nennen mir den Namen Ihres Betriebs. Ich programmiere und teste jedes Teil, bevor es zu Ihnen kommt.',
    setsNote: 'Ihr Logo kommt auf die Karten. Den Aufsteller gibt es fertig gestaltet in Schwarz oder Weiss. Endpreise ohne Abo, es wird keine MWST erhoben.',
    setLink: 'Set anfragen',
    setsExtraText: 'Sie brauchen mehr? Karten und Aufsteller gibt es auch einzeln, NFC-Klebechips ab CHF 15.',
    customDesignLabel: 'Karten mit ganz eigenem Design:',
    sets: [
      { id: 'set-start', name: 'Set Start', price: 'CHF 89.–', contents: '1 Aufsteller und 1 Karte in Schwarz oder Weiss', text: 'Der einfache Anfang für Laden, Café oder Salon.' },
      { id: 'set-logo', name: 'Set mit Logo', pictured: 'Im Bild: Karten mit eigenem Design für eine erfundene Schreinerei.', badge: 'Meine Empfehlung für die meisten Betriebe.', price: 'CHF 149.–', customPrice: 'CHF 199.–', contents: '2 Karten mit Ihrem Logo und 1 Aufsteller in Schwarz oder Weiss', text: 'Für Kasse, Tische oder Ihr Team. Im Raum Zürich richte ich alles vor Ort ein.' },
      { id: 'set-plus', name: 'Set Plus', pictured: 'Im Bild: Karten mit eigenem Design für einen erfundenen Coiffeursalon.', price: 'CHF 349.–', customPrice: 'CHF 399.–', contents: 'Alles aus dem Set mit Logo und Ihr Google-Eintrag', text: 'Dazu richte ich Ihr Google-Unternehmensprofil ein: Öffnungszeiten, Leistungen und Fotos.' },
    ],
    catalogueTitle: 'Einzelne Karten und Aufsteller',
    catalogueIntro: 'Fertige Designs, eingerichtet mit Ihrem Link.',
    pricesTitle: 'Was kostet ein einzelnes Stück?',
    pricesIntro: 'Einmal bezahlt, Einrichtung inbegriffen.',
    vat: 'Es wird keine MWST erhoben.',
    deliveryTitle: 'Lieferung und Zahlung',
    delivery: [
      { title: 'Lieferzeit', text: 'Ab Lager 3 bis 7 Werktage, mit Logo 3 bis 5 Wochen.' },
      { title: 'Versand', text: 'Brief CHF 2, Paket CHF 9, persönliche Lieferung CHF 9.' },
      { title: 'Zahlung', text: 'Überweisung vor dem Versand, TWINT oder bar.' },
    ],
    inquiryIntro: 'Wählen Sie Produkt und Menge, den Preis sehen Sie sofort. Unsicher? Rufen Sie mich an, ich helfe Ihnen bei der Auswahl.',
    inquiryNote: 'Ihre Anfrage ist unverbindlich. Ich bestätige Ihnen Gesamtpreis und Liefertermin, bevor Sie bezahlen.',
    stickyEnquiry: 'Karte anfragen',
  },
  en: {
    facts: [{ value: 'from CHF 29', label: 'card, incl. setup' }, { value: 'Sold singly', label: 'no website needed' }],
    setsTitle: 'Three sets, ready to use',
    setsIntro: 'You tell me your business name. I program and test every piece before it reaches you.',
    setsNote: 'Your logo goes on the cards. The stand comes ready designed in black or white. Final prices, no subscription, no VAT is charged.',
    setLink: 'Enquire about this set',
    setsExtraText: 'Need more? Cards and stands are also available on their own, NFC stickers from CHF 15.',
    customDesignLabel: 'Cards with a design of your own:',
    sets: [
      { id: 'set-start', name: 'Starter set', price: 'CHF 89.–', contents: '1 stand and 1 card in black or white', text: 'The simple start for a shop, café or salon.' },
      { id: 'set-logo', name: 'Logo set', pictured: 'Pictured: cards with a custom design for a fictional joinery.', badge: 'My recommendation for most businesses.', price: 'CHF 149.–', customPrice: 'CHF 199.–', contents: '2 cards with your logo and 1 stand in black or white', text: 'For the till, tables or your team. In the Zurich area I set everything up at your premises.' },
      { id: 'set-plus', name: 'Plus set', pictured: 'Pictured: cards with a custom design for a fictional hair salon.', price: 'CHF 349.–', customPrice: 'CHF 399.–', contents: 'Everything in the logo set, plus your Google listing', text: 'I also set up your Google Business Profile: opening hours, services and photos.' },
    ],
    catalogueTitle: 'Single cards and stands',
    catalogueIntro: 'Ready-made designs, set up with your link.',
    pricesTitle: 'What does a single item cost?',
    pricesIntro: 'Paid once, setup included.',
    vat: 'No VAT is charged.',
    deliveryTitle: 'Delivery and payment',
    delivery: [
      { title: 'Delivery time', text: 'From stock 3 to 7 working days, with your logo 3 to 5 weeks.' },
      { title: 'Shipping', text: 'Letter CHF 2, parcel CHF 9, personal delivery CHF 9.' },
      { title: 'Payment', text: 'Bank transfer before dispatch, TWINT or cash.' },
    ],
    inquiryIntro: 'Choose a product and quantity and see the price straight away. Not sure? Call me and I will help you choose.',
    inquiryNote: 'Your enquiry carries no obligation. I confirm the total price and delivery date before you pay.',
    stickyEnquiry: 'Enquire',
  },
};
