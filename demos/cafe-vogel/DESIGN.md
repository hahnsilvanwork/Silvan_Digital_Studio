# Café & Konditorei Vogel

Stand: 23. Dezember 2026. Gilt nur für dieses Beispiel, nicht für die Hauptwebsite.

**Idee:** Die Speisekarte ist die Startseite, und eine Blaumeise zeigt, was gerade passt.

- **Farben:** flächig und je mit fester Bedeutung: Frühstück Morgenblau `#bfe0f2`, Gebäck Pistazie `#cfe39c`, Torten Himbeere `#bd1c58`, Kaffee Mokka `#4b291d`. Text Nachtblau `#14274a` auf Weiss, Gelb `#ffd23f` nur für Gewähltes, Menü und Zusammenfassung. Hauptaktion immer Himbeere.
- **Schrift:** Gabarito (lokal, OFL), 400 bis 800. Riesige Kategorienamen, sonst wenige Grössen.
- **Die Meise** (`app/components/Bird.tsx`): sitzt in dem Band, das zur Uhrzeit passt, hüpft zum Band unter Maus oder Fokus und schläft, wenn das Café geschlossen ist. Auf der Speisekarte sitzt sie auf der Kategorie, die man gerade liest. Bei reduzierter Bewegung wechselt sie ohne Sprung.
- **Öffnungszeiten** (`app/data/hours.ts`): «Jetzt geöffnet» oder «Jetzt geschlossen» wird erst im Browser in Zürcher Zeit berechnet, Zürcher Feiertage eingeschlossen.
- **Preise:** eine Schreibweise über `formatPrice`: «CHF 4.50», «ab CHF 55.00», «auf Anfrage».
- **Bilder:** scharfe Ausschnitte `mehl.webp`, `etagere.webp`, `tisch.webp` aus den vorhandenen Fotos.
- **Anfrage:** Personen, Tag, Uhrzeit, Name, E-Mail. Danach «Stimmt alles?». Nichts wird versendet.
- **Masse:** ein Raster, Radius 10 px, 2-px-Linien, keine Schatten oder Verläufe, Fliesstext 19 px, Tippflächen ab 44 px.
