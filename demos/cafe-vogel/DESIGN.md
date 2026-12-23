# Café & Konditorei Vogel

Stand: 23. Dezember 2026. Gilt nur für dieses Beispiel, nicht für die Hauptwebsite.

**Idee:** Die Startseite ist die Theke, und eine Blaumeise hüpft zu dem, was man antippt.

- **Farben:** Tannengrün `#1f4b3a` für Titel und Hauptaktion, helles Mint `#edf3ef` für die Theke, Weiss. Gelb `#ffd95e` nur für kleine Hervorhebungen, Rosa nur beim Tortenplaner.
- **Schrift:** Bree Serif für Titel und Marke, Cabin für alles andere (beide lokal, OFL).
- **Die Meise:** hüpft zum gewählten Gebäck. Silvan gefällt sie ausdrücklich, sie bleibt. Bei reduzierter Bewegung wechselt sie ohne Sprung.
- **Tortenplaner** (`app/components/Torte.tsx`, `#torte`): Personen, Geschmack und Text ändern Zeichnung und Preis sofort. Die Wahl geht in die Anfrage mit.
- **Öffnungszeiten** (`app/data/hours.ts`): wird im Browser in Zürcher Zeit berechnet, Feiertage eingeschlossen.
- **Preise:** eine Schreibweise über `formatPrice`.
- **Anfrage:** nichts wird versendet.
- **Masse:** Radius 4 px, keine Schatten oder Verläufe, Tippflächen ab 44 px.
