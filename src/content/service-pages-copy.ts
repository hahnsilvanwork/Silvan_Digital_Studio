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
    bylineRole: 'Personally available, reply within 24 hours',
    contactIntro: 'Free first consultation, no obligation. Reply within 24 hours.',
    contactLink: 'Send an enquiry',
    stickyCall: 'Call',
    stickyEnquiry: 'Send enquiry',
    exampleAction: 'View example',
    allExamples: 'See all examples',
  },
} as const satisfies Record<Locale, Record<string, string>>;

interface WebsitesPageCopy {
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
    fitLabel: 'Suits, for example',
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

interface AutomationCase { readonly title: string; readonly today: string; readonly automated: string }
interface AutomationPageCopy {
  readonly facts: readonly Fact[];
  readonly casesIntro: string;
  readonly todayLabel: string;
  readonly automatedLabel: string;
  readonly cases: readonly AutomationCase[];
  readonly moreLabel: string;
  readonly more: readonly string[];
  readonly casesNote: string;
  readonly demoTitle: string;
  readonly demoIntro: string;
  readonly demoSteps: readonly { readonly title: string; readonly description: string }[];
  readonly fitTitle: string;
  readonly fitIntro: string;
  readonly fitQuestions: readonly string[];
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
    automatedLabel: 'Mit Automation',
    cases: [
      { title: 'Anfragen landen von selbst in Ihrer Liste', today: 'Sie kopieren Name, Telefon und Anliegen aus jeder Anfrage von Hand in eine Liste.', automated: 'Jede neue Anfrage über Ihr Formular erscheint als neue Zeile in Ihrer Liste. Sie sehen auf einen Blick, wer noch auf eine Antwort wartet.' },
      { title: 'Der Wochenbericht entsteht von selbst', today: 'Sie gehen jeden Freitag Ihre Aufgaben durch und schreiben auf, was erledigt und was offen ist.', automated: 'Der Bericht wird aus Ihrer Aufgabenliste erstellt. Sie lesen ihn nur noch durch und geben ihn frei.' },
      { title: 'Offene Offerten gehen nicht vergessen', today: 'Sie merken erst Wochen später, dass sich ein Kunde auf Ihre Offerte nie gemeldet hat.', automated: 'Ist eine Offerte seit einer Woche offen, erhalten Sie eine Erinnerung mit Name und Telefonnummer.' },
      { title: 'Rechnungsangaben nur einmal tippen', today: 'Sie übertragen Adresse und Positionen aus der Offerte von Hand in die Rechnung.', automated: 'Aus der angenommenen Offerte entsteht der Entwurf der Rechnung. Sie prüfen ihn und senden ihn ab.' },
    ],
    moreLabel: 'Weitere Möglichkeiten, zum Beispiel:',
    more: ['eine Eingangsbestätigung an alle, die Ihr Kontaktformular ausfüllen', 'neue Termine aus dem Kalender in eine Übersicht übernehmen'],
    casesNote: 'Ob das bei Ihnen geht, hängt von Ihren Programmen ab. Das kläre ich, bevor Sie eine Offerte erhalten.',
    demoTitle: 'Probieren Sie es aus: der Wochenbericht',
    demoIntro: 'So entsteht aus einer Aufgabenliste ein Wochenbericht, den Sie nur noch prüfen und freigeben.',
    demoSteps: [
      { title: 'Aufgaben ändern', description: 'Setzen Sie eine Aufgabe auf «Offen» oder «Erledigt».' },
      { title: 'Bericht erstellen', description: 'Ein Klick zählt, was erledigt und was offen ist, und schreibt den Bericht.' },
      { title: 'Prüfen und freigeben', description: 'Sie lesen den Bericht und geben ihn frei. Fehlt eine Angabe, weist der Bericht darauf hin.' },
    ],
    fitTitle: 'Passt eine Automation zu Ihrem Betrieb?',
    fitIntro: 'Beantworten Sie diese Fragen für sich. Die Antworten reichen für unser erstes Gespräch.',
    fitQuestions: ['Welche Arbeit wiederholt sich jede Woche?', 'Wo tippen Sie dieselben Angaben zweimal ab?', 'Mit welchen Programmen arbeiten Sie dabei, zum Beispiel E-Mail, Excel oder Kalender?', 'Wie viel Zeit kostet Sie das pro Woche?'],
    fitNote: 'Lohnt sich eine Automation absehbar nicht, sage ich Ihnen das ehrlich.',
    processIntro: 'Sie kennen Ihre Arbeit, ich kümmere mich um die Technik. Sie wissen bei jedem Schritt, was als Nächstes passiert.',
    cost: { title: 'Was eine Automation kostet', text: 'Je nach Aufgabe. Vor dem Start erhalten Sie einen Fixpreis in der Offerte.' },
    contactTitle: 'Erzählen Sie mir, welche Arbeit sich wiederholt',
  },
  en: {
    facts: [{ value: 'Free', label: 'first consultation' }, { value: 'Fixed price', label: 'in a written quote' }],
    casesIntro: 'This is what an automation looks like day to day.',
    todayLabel: 'Today',
    automatedLabel: 'With an automation',
    cases: [
      { title: 'Enquiries go into your list on their own', today: 'You copy the name, phone number and request from every enquiry into a list by hand.', automated: 'Every new enquiry from your form appears as a new row in your list. You see at a glance who is still waiting for a reply.' },
      { title: 'The weekly report writes itself', today: 'Every Friday you go through your tasks and note what is done and what is still open.', automated: 'The report is created from your task list. You just read it and approve it.' },
      { title: 'Open quotes are not forgotten', today: 'You notice weeks later that a customer never replied to your quote.', automated: 'When a quote has been open for a week, you get a reminder with the name and phone number.' },
      { title: 'Invoice details typed only once', today: 'You copy the address and items from the quote into the invoice by hand.', automated: 'The accepted quote turns into a draft invoice. You check it and send it.' },
    ],
    moreLabel: 'Other possibilities, for example:',
    more: ['a confirmation email to everyone who fills in your contact form', 'new calendar appointments copied into an overview'],
    casesNote: 'Whether this works for you depends on your software. I check that before you receive a quote.',
    demoTitle: 'Try it: the weekly report',
    demoIntro: 'This is how a task list becomes a weekly report that you only check and approve.',
    demoSteps: [
      { title: 'Change tasks', description: 'Set a task to “Open” or “Done”.' },
      { title: 'Create the report', description: 'One click counts what is done and what is open, and writes the report.' },
      { title: 'Check and approve', description: 'You read the report and approve it. If something is missing, the report points it out.' },
    ],
    fitTitle: 'Is an automation right for your business?',
    fitIntro: 'Answer these questions for yourself. Your answers are enough for our first conversation.',
    fitQuestions: ['Which work repeats every week?', 'Where do you type the same details twice?', 'Which programs do you use for it, for example email, Excel or a calendar?', 'How much time does it take each week?'],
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
  readonly deliveryText: string;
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
    setsIntro: 'Sie nennen mir den Namen Ihres Betriebs, wie er auf Google steht. Ich suche den Bewertungslink, programmiere und teste jedes Teil.',
    setsNote: 'Einmalig, ohne Abo. Endpreise, es wird keine MWST erhoben. Der Aufsteller ist immer im Standarddesign.',
    setLink: 'Set anfragen',
    setsExtraText: 'Sie brauchen mehr? Weitere Karten und Aufsteller gibt es zum Einzelpreis, NFC-Klebechips ab CHF 15 für Kartenterminal, Speisekarte oder Tür.',
    customDesignLabel: 'Mit ganz eigenem Design:',
    sets: [
      { id: 'set-start', name: 'Set Start', price: 'CHF 89.–', contents: '1 Aufsteller und 1 Karte im Standarddesign', text: 'Für einen kleinen Laden, ein Café oder einen Coiffeursalon. Per Post oder persönlich geliefert.' },
      { id: 'set-logo', name: 'Set mit Logo', badge: 'Meine Empfehlung für die meisten Betriebe.', price: 'CHF 149.–', customPrice: 'CHF 199.–', contents: '1 Aufsteller und 2 Karten mit Ihrem Logo', text: 'Für Kasse, Tische, Behandlungsräume oder Ihr Team. Im Raum Zürich und im Furttal richte ich alles vor Ort ein, sonst auf Anfrage.' },
      { id: 'set-plus', name: 'Set Plus', price: 'CHF 349.–', customPrice: 'CHF 399.–', contents: 'Alles aus dem Set mit Logo und Ihr Google-Eintrag', text: 'Ich richte zusätzlich Ihr Google-Unternehmensprofil ein: Öffnungszeiten, Leistungen und Fotos. Für Betriebe ohne aktuellen Eintrag.' },
    ],
    catalogueTitle: 'Einzelne Karten und Aufsteller',
    catalogueIntro: 'Für Bewertungen, Speisekarte, Instagram und mehr. Mit «Anfragen» kommt das Modell direkt in Ihre Anfrage.',
    pricesTitle: 'Was kostet ein einzelnes Stück?',
    pricesIntro: 'Einmal bezahlt, Einrichtung inbegriffen.',
    vat: 'Endpreise pro Stück, einmalig. Es wird keine MWST erhoben.',
    deliveryTitle: 'Lieferung und Zahlung',
    deliveryText: 'Lagerware ist in 3 bis 7 Werktagen bei Ihnen, Karten mit Logo in 3 bis 5 Wochen. Versand in der Schweiz: Brief CHF 2, Paket CHF 9 oder persönliche Lieferung CHF 9. Bezahlung per Überweisung (Versand nach Zahlungseingang), TWINT oder bar bei Übergabe.',
    inquiryIntro: 'Wählen Sie Produkt und Menge, den Preis sehen Sie sofort. Unsicher? Rufen Sie mich an, ich helfe Ihnen bei der Auswahl.',
    inquiryNote: 'Ihre Anfrage ist unverbindlich. Ich bestätige Ihnen Gesamtpreis und Liefertermin, bevor Sie bezahlen.',
    stickyEnquiry: 'Karte anfragen',
  },
  en: {
    facts: [{ value: 'from CHF 29', label: 'card, incl. setup' }, { value: 'On their own', label: 'no website needed' }],
    setsTitle: 'Three sets, ready to use',
    setsIntro: 'You tell me your business name as it appears on Google. I find the review link, then program and test every piece.',
    setsNote: 'One-off, no subscription. Final prices, no VAT is charged. The stand always comes in the standard design.',
    setLink: 'Enquire about this set',
    setsExtraText: 'Need more? Extra cards and stands are available at the single-item price, NFC stickers from CHF 15 for the card terminal, the menu or the door.',
    customDesignLabel: 'With a design of your own:',
    sets: [
      { id: 'set-start', name: 'Set Start', price: 'CHF 89.–', contents: '1 stand and 1 card in the standard design', text: 'For a small shop, a café or a hair salon. Sent by post or delivered in person.' },
      { id: 'set-logo', name: 'Set with logo', badge: 'My recommendation for most businesses.', price: 'CHF 149.–', customPrice: 'CHF 199.–', contents: '1 stand and 2 cards with your logo', text: 'For the till, tables, treatment rooms or your team. In the Zurich area and the Furttal I set everything up at your premises; elsewhere on request.' },
      { id: 'set-plus', name: 'Set Plus', price: 'CHF 349.–', customPrice: 'CHF 399.–', contents: 'Everything in the set with logo, plus your Google listing', text: 'I also set up your Google Business Profile: opening hours, services and photos. For businesses without an up-to-date listing.' },
    ],
    catalogueTitle: 'Single cards and stands',
    catalogueIntro: 'For reviews, menus, Instagram and more. “Enquire” puts the model straight into your enquiry.',
    pricesTitle: 'What does a single item cost?',
    pricesIntro: 'Paid once, setup included.',
    vat: 'Final prices per item, one-off. No VAT is charged.',
    deliveryTitle: 'Delivery and payment',
    deliveryText: 'Stock items reach you within 3 to 7 working days, cards with your logo within 3 to 5 weeks. Shipping within Switzerland: letter CHF 2, parcel CHF 9 or personal delivery CHF 9. Payment by bank transfer (shipped once payment is received), TWINT or cash on handover.',
    inquiryIntro: 'Choose a product and quantity and see the price straight away. Not sure? Call me and I will help you choose.',
    inquiryNote: 'Your enquiry carries no obligation. I confirm the total price and delivery date before you pay.',
    stickyEnquiry: 'Enquire',
  },
};
