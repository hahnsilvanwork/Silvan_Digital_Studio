# Produktbilder

Stand 2026-12-23. Zwei Verfahren:

## 1. Echte Fotos (Titelbilder, Leistungen, Kartenbeispiele, eigene Projekte)

Fotos von Unsplash (Unsplash-Lizenz, freie kommerzielle Nutzung). In die Bildschirme sind perspektivisch echte Aufnahmen der Beispielseiten oder nachgebaute Google- und iOS-Ansichten eingesetzt. Kartenmotive liegen massstäblich auf dem Holzfoto.

| Bild in `public/images/` | Foto | Quelle |
| --- | --- | --- |
| `home/start-*` | Kari Shea | https://unsplash.com/photos/macbook-pro-on-top-of-brown-table-1SAnrIxw5OY |
| `home/service-website` | James McKinven | https://unsplash.com/photos/macbook-pro-tpuAo8gVs58 |
| `home/websites` | Taan Huyn | https://unsplash.com/photos/a-laptop-on-a-table-X9kU8Q3RQxM |
| `home/google-*` | Jakub Żerdzicki | https://unsplash.com/photos/a-person-holding-a-cell-phone-in-their-hand-lJktIqL-txo |
| `home/service-presence-*` | Vojtech Bruzek | https://unsplash.com/photos/person-holding-black-iphone-7-GaDzER4qyto |
| `home/service-automation-*` | Kelly Sikkema | https://unsplash.com/photos/a-cell-phone-on-a-table-MDoKdGjIqLU |
| `nfc/titel-*, nfc/auswahl-*, nfc/beispiel-*, nfc/tisch, home/service-reviews-*` | Vojtech Bruzek | https://unsplash.com/photos/smartphone-with-blank-screen-on-wood-J82GxqnwKSs |
| `eigene/dorfkarte-geraete` | Devin Pickell | https://unsplash.com/photos/black-and-gray-laptop-computer-p0UwQ-Wd8TM |
| `eigene/rival-geraete` | Amanz | https://unsplash.com/photos/hand-holding-smartphone-with-abstract-wallpaper-8UlIoxJGcTI |

Skripte in `foto/`: `screens.mjs` (Bildschirme), `setz.py` (Einsetzen), `karten.py` (Karten auf Holz), `hero.py` (Laptop mit Aufsteller), `fertig.py` (Zuschnitt und WebP). Die Originalfotos liegen nicht im Projekt, `foto/quellen.json` nennt sie. Pfade oben in den Skripten auf den eigenen Arbeitsordner setzen.

## 2. Blender (Ablauf der NFC-Karte, Sets, Aufsteller)

1. Arbeitsordner anlegen, `blender/*` hineinkopieren, Python-Umgebung mit `pip install bpy`, Ordner in `WORK` setzen.
2. `tex/`: Holz und Raumlicht von Poly Haven (CC0): `oak_veneer_01`, `walnut_veneer`, `wood_table_001`, `photo_studio_loft_hall`.
3. `node art.mjs`, dann `STORY=1 node screens.mjs` erzeugen Motive und Bildschirme.
4. `python story.py de all 1100 80 st-de/` berechnet die 109 Bilder des Ablaufs (ebenso `en`).
5. `node scripts/product-images/convert.mjs <Arbeitsordner>/blender` schreibt die Bilder des Ablaufs. Mit `sets` am Ende nur die drei Set-Bilder.

Das Handy kommt der Karte im Ablauf nie näher als 2.5 cm. Der Aufsteller zeigt immer eines der beiden fertigen Designs (Schwarz oder Weiss).
