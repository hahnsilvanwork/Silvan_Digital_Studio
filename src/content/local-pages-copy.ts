// German-only pages for local and guide searches. Facts here repeat what the
// service pages already state (prices, process, reply time); nothing in this
// file may claim clients, rankings or results that do not exist.

export const furttalPath = '/webdesign-furttal';
export const reviewLinkGuidePath = '/ratgeber/google-bewertungslink-erstellen';

export const furttalCopy = {
  seo: {
    title: 'Webdesign Furttal: Website für Ihren Betrieb ab CHF 300 | SILVAN',
    description: 'Websites für Betriebe in Boppelsen, Otelfingen, Buchs, Dällikon, Regensdorf und Umgebung. Persönlich aus Boppelsen, Erstgespräch vor Ort, Fixpreis ab CHF 300.',
  },
  eyebrow: 'Webdesign im Furttal',
  title: 'Websites für Betriebe im Furttal.',
  lead: 'Ich bin Silvan Hahn aus Boppelsen und baue Websites für kleine Betriebe in Otelfingen, Buchs, Dällikon, Regensdorf und Umgebung. Wir besprechen alles persönlich, bei Ihnen im Betrieb oder am Telefon.',
  cta: 'Erstgespräch vereinbaren',
  facts: [
    { value: 'ab CHF 300', label: 'einmalig, Endpreis' },
    { value: 'Vor Ort', label: 'Erstgespräch in Ihrem Betrieb, kostenlos' },
  ],
  placesTitle: 'Hier bin ich schnell bei Ihnen',
  places: ['Boppelsen', 'Otelfingen', 'Hüttikon', 'Dänikon', 'Dällikon', 'Buchs ZH', 'Regensdorf', 'Würenlos'],
  placesCaption: { name: 'Kurze Wege im Furttal', label: 'Und für Betriebe in der ganzen Schweiz' },
  whyTitle: 'Warum ein Webdesigner aus der Region',
  whyIntro: 'Eine Website ist schneller fertig, wenn man sich kurz treffen kann.',
  why: [
    { title: 'Persönlich statt Hotline', text: 'Sie sprechen immer direkt mit mir. Ich kenne Ihren Betrieb und weiss, wer Ihre Kunden sind.' },
    { title: 'Treffen bei Ihnen', text: 'Erstgespräch, Fotos und Einführung machen wir auf Wunsch bei Ihnen im Betrieb. Sonst am Telefon oder per Video.' },
    { title: 'Lokal gefunden werden', text: 'Ich richte Ihre Website so ein, dass Google Ort und Leistungen klar erkennt, und verbinde sie mit Ihrem Google-Unternehmensprofil.' },
    { title: 'Fester Preis', text: 'Sie erhalten eine schriftliche Offerte mit Fixpreis, bevor die Arbeit beginnt. Es wird keine MWST erhoben.' },
  ],
  pricesTitle: 'Preise',
  pricesIntro: 'Dieselben Preise wie für alle Kunden. Was Ihre Website genau enthält, steht in der Offerte.',
  pricesLink: 'Alle Details zu den Websites',
  examplesTitle: 'So sehen meine Websites aus',
  examplesIntro: 'Fiktive Beispielprojekte, damit Sie Gestaltung und Bedienung ausprobieren können. Es sind keine Kundenprojekte.',
  moreTitle: 'Dazu passend',
  moreIntro: 'Für Betriebe, die vor Ort Kunden haben, lohnt sich oft auch das.',
  more: [
    { href: '/presence', label: 'Google-Unternehmensprofil einrichten, ab CHF 249' },
    { href: '/reviews', label: 'NFC- und QR-Karten für Google-Bewertungen, Karten ab CHF 29' },
  ],
  faqTitle: 'Häufige Fragen aus dem Furttal',
  faq: [
    { question: 'Kommen Sie für das Gespräch zu mir in den Betrieb?', answer: 'Ja. Im Furttal und in der Umgebung komme ich für das Erstgespräch gerne zu Ihnen. Es ist kostenlos und unverbindlich. Wenn Ihnen das lieber ist, sprechen wir am Telefon oder per Video.' },
    { question: 'Was kostet eine Website?', answer: "Einmalig CHF 300 bis 699 für eine kompakte Website, CHF 700 bis 1'999 für eine Website mit mehreren Seiten und mehr für umfangreiche oder individuelle Projekte. Dazu kommen jährliche Kosten für Internetadresse und Hosting. Alle Beträge stehen vorher in Ihrer Offerte. Es wird keine MWST erhoben." },
    { question: 'Wie lange dauert es, bis meine Website online ist?', answer: 'Eine kompakte Website ist in der Regel in 2 bis 4 Wochen fertig, sobald Texte und Bilder bereit sind. Grössere Websites planen wir gemeinsam.' },
    { question: 'Arbeiten Sie nur für Betriebe im Furttal?', answer: 'Nein. Ich arbeite für Betriebe in der ganzen Schweiz. Im Furttal und im Zürcher Unterland bin ich aber am schnellsten persönlich bei Ihnen.' },
    { question: 'Helfen Sie auch beim Google-Profil?', answer: 'Ja. Ich prüfe und richte Ihr Google-Unternehmensprofil ein, ab CHF 249. Zusammen mit der Website sorgt das dafür, dass Kunden in der Region Öffnungszeiten, Adresse und Leistungen sofort finden.' },
  ],
  contactTitle: 'Erzählen Sie mir von Ihrem Betrieb',
} as const;

export const reviewLinkGuideCopy = {
  seo: {
    title: 'Google-Bewertungslink erstellen: Anleitung in 3 Schritten | SILVAN',
    description: 'So finden Sie den direkten Link zu Ihrem Google-Bewertungsformular, teilen ihn per QR-Code, NFC-Karte oder WhatsApp und halten sich an die Regeln von Google.',
  },
  eyebrow: 'Ratgeber · Google-Bewertungen',
  title: 'Google-Bewertungslink erstellen und teilen',
  lead: 'Mit einem direkten Link öffnen Ihre Kunden das Bewertungsformular Ihres Betriebs mit einem Klick. So finden Sie den Link, so setzen Sie ihn ein, und das sind die Regeln von Google.',
  updated: 'Stand: November 2026 · Silvan Hahn, Boppelsen',
  whatTitle: 'Was ist ein Bewertungslink?',
  whatText: 'Ein Bewertungslink ist eine kurze Internetadresse, die direkt das Fenster «Bewertung schreiben» für Ihren Betrieb öffnet. Ihre Kunden müssen Sie nicht zuerst bei Google suchen. Das spart Zeit, und es schreiben mehr Kunden eine Bewertung. Der Link ist kostenlos und gehört zu Ihrem Google-Unternehmensprofil.',
  stepsTitle: 'So finden Sie Ihren Link',
  stepsIntro: 'Sie brauchen ein Google-Unternehmensprofil, das Sie verwalten. Ist das Profil noch nicht bestätigt, zeigt Google die Funktion oft noch nicht an.',
  steps: [
    { title: 'Profil öffnen', description: 'Melden Sie sich mit dem Google-Konto an, das Ihr Unternehmensprofil verwaltet, und suchen Sie bei Google nach dem Namen Ihres Betriebs. Ihr Profil erscheint mit den Optionen zum Bearbeiten. In der Google-Maps-App finden Sie es unter Ihrem Profilbild.' },
    { title: '«Bewertungen erhalten» wählen', description: 'Tippen Sie auf «Bewertungen erhalten» oder «Nach Bewertungen fragen». Die Bezeichnung hängt von der Ansicht ab. Google zeigt jetzt Ihren persönlichen Kurzlink an.' },
    { title: 'Link kopieren und testen', description: 'Kopieren Sie den Link. Er beginnt meist mit g.page/r/. Öffnen Sie ihn zum Test in einem privaten Browserfenster: Es sollte sich direkt das Formular zum Bewerten öffnen.' },
  ],
  useTitle: 'Wo Sie den Link einsetzen',
  useIntro: 'Teilen Sie den Link dort, wo Ihre Kunden ihn leicht finden: an der Kasse, nach dem Termin oder auf der Rechnung. Ob und wann sie eine Bewertung schreiben, entscheiden sie selbst.',
  uses: [
    { title: 'QR-Code an der Kasse', text: 'Im Google-Unternehmensprofil können Sie am Computer einen QR-Code herunterladen. Stellen Sie ihn zum Beispiel gut sichtbar an der Kasse auf, damit Kunden ihn bei Interesse mit dem Handy scannen können.' },
    { title: 'NFC-Karte oder Aufsteller', text: 'Kunden halten das Handy kurz an die Karte, und das Formular öffnet sich. Das geht schneller als Scannen und wirkt im Laden professionell.' },
    { title: 'WhatsApp oder SMS nach dem Termin', text: 'Ein kurzer Dank mit dem Link, zum Beispiel am Abend nach dem Termin. Persönlich geschrieben, nicht als Massenversand.' },
    { title: 'E-Mail-Signatur und Rechnung', text: 'Ein Satz wie «Danke für Ihren Besuch. Wenn Sie möchten, teilen Sie Ihre Erfahrung auf Google.» mit dem Link darunter.' },
  ],
  rulesTitle: 'Was Google erlaubt und was nicht',
  rulesIntro: 'Bewertungen müssen echte Erfahrungen zeigen. Wer gegen die Regeln verstösst, riskiert, dass Google Bewertungen löscht.',
  rules: [
    { title: 'Alle Kunden gleich fragen', text: 'Fragen Sie alle Kunden, nicht nur die zufriedenen. Kritische Kunden vorher auszusortieren ist nicht erlaubt.' },
    { title: 'Keine Gegenleistung', text: 'Kein Rabatt, kein Geschenk und keine Verlosung für eine Bewertung.' },
    { title: 'Keine Bewertungen aus dem eigenen Betrieb', text: 'Inhaber, Mitarbeitende und Familie bewerten den eigenen Betrieb nicht.' },
    { title: 'Keine gekauften Bewertungen', text: 'Gekaufte oder erfundene Bewertungen sind verboten und fallen meist auf.' },
  ],
  rulesSource: 'Google: Verbotene und eingeschränkt zulässige Inhalte',
  rulesSourceHref: 'https://support.google.com/contributionpolicy/answer/7400114?hl=de',
  readyTitle: 'Lieber fertig eingerichtet?',
  readyIntro: 'Ich suche den Link für Sie, programmiere die Karte und teste sie, bevor sie zu Ihnen geht.',
  readyLink: 'Alle Karten und Sets ansehen',
  faqTitle: 'Häufige Fragen zum Bewertungslink',
  faq: [
    { question: 'Kostet der Bewertungslink etwas?', answer: 'Nein. Der Link gehört zu Ihrem Google-Unternehmensprofil und ist kostenlos. Sie bezahlen höchstens für Karten, Aufsteller oder Druck, auf denen Sie ihn zeigen.' },
    { question: 'Ändert sich der Link mit der Zeit?', answer: 'Der Kurzlink bleibt in der Regel gleich. Testen Sie ihn trotzdem ab und zu, besonders wenn Sie Name oder Adresse Ihres Betriebs geändert haben.' },
    { question: 'Was ist besser: QR-Code oder NFC?', answer: 'Beides hat Vorteile. NFC ist schneller, weil Kunden das Handy nur kurz hinhalten. Einen QR-Code kann jede Handykamera lesen. Am sichersten ist eine Karte mit beidem.' },
    { question: 'Soll ich auf Bewertungen antworten?', answer: 'Ja. Als Inhaber können Sie öffentlich auf jede Bewertung antworten. Bedanken Sie sich bei positiven Bewertungen und antworten Sie bei Kritik sachlich und freundlich. Das lesen auch künftige Kunden.' },
  ],
} as const;
