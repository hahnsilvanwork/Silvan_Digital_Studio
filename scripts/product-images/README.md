# Produktbilder

Laptop, Handy, Karten und Aufsteller sind in Blender (Cycles, `bpy` 5) berechnet. Kartenmotive und Bildschirme entstehen aus HTML, die Websites auf den Bildschirmen sind echte Aufnahmen der Beispielseiten.

1. Arbeitsordner anlegen, `blender/*` hineinkopieren, Python-Umgebung mit `pip install bpy` darin erstellen, Ordner in `WORK` setzen.
2. `tex/`: Holz und Raumlicht von Poly Haven (CC0): `oak_veneer_01`, `walnut_veneer`, `wood_table_001`, `photo_studio_loft_hall`.
3. `node art.mjs`, `node screens.mjs`, `node shots.mjs`, `node dorf.mjs` erzeugen Motive und Bildschirme.
4. `K=1 Q=256 L=de,en python stills.py`, dann `hero.py hero google nfc auto` und `hero.py web top dorf rival`.
5. `python story.py de all 1200 128 st-de/` berechnet die 109 Bilder des Ablaufs (ebenso `en`).
6. `node scripts/product-images/convert.mjs <Arbeitsordner>/blender` schreibt die WebP-Dateien nach `public/images/`.

Das Handy kommt der Karte im Ablauf nie näher als 2.5 cm. Der Aufsteller zeigt immer eines der beiden fertigen Designs (Schwarz oder Weiss).
