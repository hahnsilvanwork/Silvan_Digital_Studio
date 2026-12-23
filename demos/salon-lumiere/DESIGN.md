# Salon Lumière

Stand: 23. Dezember 2026. Eigenständige Identität; die Vorgaben der Hauptwebsite gelten hier nicht.

**Idee:** Lumière heisst Licht. Haarfarbe beurteilt man am Tageslicht, darum ist das Licht das Werkzeug der Seite.

- **Farben:** kühles Grundweiss `#f0f4f6`, sehr dunkle Aubergine `#22101d` für Preisliste und Fuss, Kupfer `#a8421a` als einzige kräftige Farbe (Hauptaktion, aktive Wahl).
- **Schrift:** Familjen Grotesk (lokal, OFL). Keine Serifen, keine Kursivwörter, keine Nummern.
- **Zeichen:** der Akzent über dem «è» im Schriftzug ist der Lichtstrahl.
- **Eigene Bewegung:** gezeichnetes Haar (WebGL, `src/lib/hair-light.ts`), dessen Glanz der Maus oder dem Scrollen folgt. Farbton und Licht sind wählbar, der Farbton geht in die Anfrage mit. Ohne WebGL steht ein Standbild, mit reduzierter Bewegung bleibt der Glanz ruhig.
- **Preisliste:** grosses, dunkles Gestaltungselement. Jede Zeile führt direkt zur Anfrage mit gewählter Leistung.
- **Anfrage:** Leistung, Tag (nächste offene Tage als Knöpfe, Feiertage ausgelassen), Uhrzeit, Name, E-Mail. Danach «Stimmt alles?». Nichts wird versendet.
- **Masse:** ein Raster, ein Radius, Fliesstext ab 16 px, Tippflächen ab 44 px.

Alle zwölf Leistungen, Preise und Routen bleiben. Fiktiver Betrieb, `noindex`, keine erfundenen Bewertungen.
