"use client";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ARBEITEN, ausAdresse, rechnen, type Arbeit } from "@/lib/service";
import { naechsteTage, pruefen, type Eingabe, type Fehler } from "@/lib/anmeldung";
import { franken, VELOS } from "@/lib/velos";

const LEER: Eingabe = { name: "", telefon: "", tag: "", text: "" };
const nie = () => () => {};
const adresse = () => window.location.search;

export function Anmeldung() {
  const suche = useSyncExternalStore(nie, adresse, () => "");
  const heute = useSyncExternalStore(nie, () => new Date().toDateString(), () => "");
  const [geaendert, setArbeiten] = useState<Arbeit[] | null>(null);
  const [e, setE] = useState<Eingabe>(LEER);
  const [fehler, setFehler] = useState<Fehler>({});
  const [fertig, setFertig] = useState(false);
  const titel = useRef<HTMLHeadingElement>(null);
  const velo = VELOS.find((v) => v.id === new URLSearchParams(suche).get("velo"));
  const sucht = new URLSearchParams(suche).get("wunsch") === "suche";
  const arbeiten = geaendert ?? ausAdresse(suche);
  const r = rechnen(arbeiten);
  const reparatur = !velo && !sucht;
  const tage = heute ? naechsteTage(new Date(heute), 5) : [];
  const setzen = (k: keyof Eingabe, w: string) => { setE((v) => ({ ...v, [k]: w })); setFehler((f) => ({ ...f, [k]: undefined })); };

  function absenden(ev: FormEvent) {
    ev.preventDefault();
    const f = pruefen(e, { liste: arbeiten.length > 0 || !!velo, tag: !sucht });
    setFehler(f);
    const erstes = (["text", "tag", "name", "telefon"] as const).find((k) => f[k]);
    if (erstes) { document.getElementById(erstes === "tag" ? "tag-0" : erstes)?.focus(); return; }
    setFertig(true);
    requestAnimationFrame(() => { titel.current?.focus(); window.scrollTo({ top: 0, behavior: "instant" }); });
  }
  const meldung = (k: keyof Eingabe) => fehler[k] && <p className="fehler" id={`${k}-fehler`}>{fehler[k]}</p>;
  const h1 = velo ? "Probefahrt abmachen" : sucht ? "Velo suchen lassen" : "Velo anmelden";

  if (fertig) return (
    <section className="breit anmeldung">
      <h1 ref={titel} tabIndex={-1}>Stimmt das so?</h1>
      <dl className="beleg">
        <div><dt>{reparatur ? "Reparatur" : velo ? "Probefahrt" : "Du suchst"}</dt><dd>{velo ? velo.name : reparatur ? (r.zeilen.map((z) => z.name).join(", ") || "Schauen wir zusammen an") : e.text}</dd></div>
        {reparatur && r.preis > 0 && <div><dt>Richtpreis</dt><dd>CHF {r.preis}. {r.fertig}.</dd></div>}
        {e.tag && <div><dt>Tag</dt><dd>{e.tag}, ab 8 Uhr</dd></div>}
        <div><dt>Name</dt><dd>{e.name}</dd></div><div><dt>Telefon</dt><dd>{e.telefon}</dd></div>
        {e.text && !sucht && <div><dt>Bemerkung</dt><dd>{e.text}</dd></div>}
      </dl>
      <p className="ende"><strong>Hier endet das Beispiel.</strong> Nichts wurde verschickt oder gespeichert.</p>
      <button type="button" className="knopf" onClick={() => setFertig(false)}>Angaben ändern</button>
    </section>
  );
  return (
    <section className="breit anmeldung">
      <h1>{h1}</h1>
      <form noValidate onSubmit={absenden}>
        {velo && <p className="gewaehlt"><strong>{velo.name}</strong>, {franken(velo.preis)}. Bring einen Ausweis mit, dann kannst du gleich losfahren.</p>}
        {reparatur && (
          <fieldset className="kurzliste">
            <legend>Was ist kaputt?</legend>
            <div>{ARBEITEN.map((a) => <label key={a.id}><input type="checkbox" checked={arbeiten.includes(a.id)} onChange={() => { setArbeiten(arbeiten.includes(a.id) ? arbeiten.filter((x) => x !== a.id) : [...arbeiten, a.id]); setFehler((f) => ({ ...f, text: undefined })); }} />{a.name}</label>)}</div>
            <p className="zwischen" aria-live="polite">{r.preis ? `Zusammen CHF ${r.preis}. ${r.fertig}.` : "Weisst du es nicht genau? Beschreib es unten."}</p>
          </fieldset>
        )}
        <div className="feld"><label htmlFor="text">{sucht ? "Was suchst du?" : "Noch etwas?"} {!sucht && <span>(freiwillig, wenn oben etwas gewählt ist)</span>}</label>
          <textarea id="text" rows={3} maxLength={1000} value={e.text} aria-invalid={!!fehler.text} aria-describedby={fehler.text ? "text-fehler" : undefined} onChange={(x) => setzen("text", x.target.value)} />{meldung("text")}</div>
        {!sucht && (
          <fieldset className="tage" aria-describedby={fehler.tag ? "tag-fehler" : undefined}>
            <legend>Wann kommst du vorbei?</legend>
            <div>{tage.map((t, i) => <label key={t}><input id={`tag-${i}`} type="radio" name="tag" checked={e.tag === t} onChange={() => setzen("tag", t)} /><span>{t.split(", ")[0]}<small>{t.split(", ")[1]}</small></span></label>)}</div>{meldung("tag")}
          </fieldset>
        )}
        <div className="paar">
          <div className="feld"><label htmlFor="name">Name</label><input id="name" autoComplete="name" maxLength={100} value={e.name} aria-invalid={!!fehler.name} aria-describedby={fehler.name ? "name-fehler" : undefined} onChange={(x) => setzen("name", x.target.value)} />{meldung("name")}</div>
          <div className="feld"><label htmlFor="telefon">Telefon</label><input id="telefon" type="tel" autoComplete="tel" maxLength={40} placeholder="079 000 00 00" value={e.telefon} aria-invalid={!!fehler.telefon} aria-describedby={fehler.telefon ? "telefon-fehler" : undefined} onChange={(x) => setzen("telefon", x.target.value)} />{meldung("telefon")}</div>
        </div>
        <p className="klein">Zum Ausprobieren: Erfundene Angaben genügen, das Formular verschickt nichts.</p>
        <button className="knopf" type="submit">Angaben prüfen</button>
      </form>
    </section>
  );
}
