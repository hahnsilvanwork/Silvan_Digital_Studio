// Bildschirme fuer den Ablauf: Sperrbildschirm, Mitteilung kommt, wird angetippt, Seite schiebt sich hoch (0..24)
import {createRequire} from 'module';const sharp=createRequire('C:/Users/StartKlar/Documents/Personal Website/package.json')('sharp');
const F='../foto/s18/',A='art/',W=1206,H=2622;
for(const l of ['de','en']){const leer=await sharp(`${F}s-leer-${l}.png`).toBuffer(),lock=await sharp(`${F}s-lock-${l}.png`).toBuffer(),rev=await sharp(`${F}s-review-${l}.png`).toBuffer();
 await sharp(lock).png().toFile(`${A}s-lock-${l}.png`);await sharp(rev).png().toFile(`${A}s-review-${l}.png`);await sharp(`${F}s-google-${l}.png`).resize(W,H).png().toFile(`${A}s-profil-${l}.png`);await sharp(`${F}s-lumiere-${l}.png`).resize(W,H).png().toFile(`${A}s-lumiere-${l}.png`);await sharp(leer).png().toFile(`${A}s-leer-${l}.png`);
 await Promise.all(Array.from({length:25},async(_,i)=>{const y=Math.round((1-i/24)*H);await (y>=H?sharp(lock):sharp(lock).composite([{input:await sharp(rev).extract({left:0,top:0,width:W,height:H-y}).toBuffer(),left:0,top:y}])).png({compressionLevel:3}).toFile(`${A}sl-${l}-${i}.png`)}))}
for(const n of ['menu','book'])await sharp(`${F}s-${n}.png`).png().toFile(`${A}s-${n}.png`);
