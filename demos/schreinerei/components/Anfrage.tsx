"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { LAENGE, LEER, pruefen, saeubern, THEMEN, type Entwurf, type Fehler } from "@/lib/anfrage";
import { beschreibung, franken, richtpreis } from "@/lib/moebel";
import { anfrageSetzen, hin, useStand } from "@/lib/stand";
import { Zeichnung } from "./Zeichnung";

type Feld = Exclude<keyof Entwurf, "thema">;

export function Anfrage() {
  const { anfrage: plan } = useStand();
  const [e, setE] = useState<Entwurf>(LEER);
  const [fehler, setFehler] = useState<Fehler>({});
  const [geprueft, setGeprueft] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const kopf = useRef<HTMLHeadingElement>(null);

  // «Türe anfragen» auf der Seite Leistungen bringt das Thema mit
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("thema");
    const treffer = THEMEN.find((x) => x === t);
    if (treffer) queueMicrotask(() => setE((v) => ({ ...v, thema: treffer })));
  }, []);
  const [letzter, setLetzter] = useState(plan);
  if (letzter !== plan) { setLetzter(plan); setGeprueft(false); if (plan) setE((v) => ({ ...v, thema: THEMEN[0] })); }

  const setzen = (k: keyof Entwurf, w: string) => { setE((v) => ({ ...v, [k]: w })); setFehler((f) => ({ ...f, [k]: undefined })); };
  const zeigen = () => requestAnimationFrame(() => { hin("formular"); kopf.current?.focus({ preventScroll: true }); });

  function absenden(ev: FormEvent) {
    ev.preventDefault();
    const f = pruefen(e, !!plan);
    setFehler(f);
    const erstes = (["name", "kontakt", "ort", "nachricht"] as Feld[]).find((k) => f[k]);
    if (erstes) { form.current?.querySelector<HTMLElement>(`#f-${erstes}`)?.focus(); return; }
    setGeprueft(true); zeigen();
  }

  const moebel = plan && (
    <div className="plan-beleg">
      <Zeichnung plan={plan} titel={`Zeichnung von vorn: ${beschreibung(plan)}`} />
      <div>
        <p><strong>{beschreibung(plan)}</strong></p>
        <p>Richtpreis {franken(richtpreis(plan).total)}, Beispielrechnung</p>
        {!geprueft && <p className="plan-wege">
          <button type="button" className="textknopf" onClick={() => hin("planer")}>Masse ändern</button>
          <button type="button" className="textknopf" onClick={() => anfrageSetzen(null)}>Entfernen</button>
        </p>}
      </div>
    </div>
  );

  if (geprueft) {
    const s = saeubern(e);
    return (
      <div className="formular" id="formular" data-testid="pruefen">
        <h3 id="anfrage-titel" ref={kopf} tabIndex={-1}>Stimmt alles?</h3>
        {moebel}
        <dl className="beleg">
          <div><dt>Worum es geht</dt><dd>{s.thema}</dd></div>
          <div><dt>Name</dt><dd>{s.name}</dd></div>
          <div><dt>Kontakt</dt><dd>{s.kontakt}</dd></div>
          {s.ort && <div><dt>Ort</dt><dd>{s.ort}</dd></div>}
          {s.nachricht && <div><dt>Nachricht</dt><dd className="nachricht">{s.nachricht}</dd></div>}
        </dl>
        <p className="demo-hinweis"><strong>Hier endet das Beispiel.</strong> Auf einer echten Website käme jetzt der Knopf «Senden». Diese Seite verschickt und speichert nichts.</p>
        <div className="form-ende">
          <button type="button" className="knopf" onClick={() => { setGeprueft(false); zeigen(); }}>Angaben ändern</button>
          <button type="button" className="textknopf" onClick={() => { setE(LEER); setFehler({}); anfrageSetzen(null); setGeprueft(false); zeigen(); }}>Alles löschen</button>
        </div>
      </div>
    );
  }

  const feld = (k: Feld, name: string, zusatz: string | null, art: Record<string, string>) => {
    const eig = {
      id: `f-${k}`, name: k, value: e[k], maxLength: LAENGE[k], "aria-invalid": fehler[k] ? true : undefined,
      "aria-describedby": fehler[k] ? `f-${k}-fehler` : undefined, onChange: (ev: { target: { value: string } }) => setzen(k, ev.target.value), ...art,
    };
    return (
      <div className="feld">
        <label htmlFor={`f-${k}`}>{name}{zusatz && <span> ({zusatz})</span>}</label>
        {k === "nachricht" ? <textarea rows={4} {...eig} /> : <input type="text" {...eig} />}
        {fehler[k] && <p className="fehler" id={`f-${k}-fehler`}>{fehler[k]}</p>}
      </div>
    );
  };
  return (
    <form ref={form} className="formular" id="formular" noValidate onSubmit={absenden}>
      <h3 id="anfrage-titel" ref={kopf} tabIndex={-1}>{plan ? "Ihr geplantes Möbel" : "Ihr Vorhaben"}</h3>
      {moebel}
      {!plan && (
        <div className="feld">
          <label htmlFor="f-thema">Worum geht es?</label>
          <select id="f-thema" value={e.thema} onChange={(ev) => setzen("thema", ev.target.value)}>{THEMEN.map((t) => <option key={t}>{t}</option>)}</select>
        </div>
      )}
      {feld("name", "Ihr Name", null, { autoComplete: "name" })}
      {feld("kontakt", "E-Mail oder Telefon", null, { autoComplete: "email", autoCapitalize: "none", spellCheck: "false" })}
      {feld("ort", "Wohnort", "freiwillig", { autoComplete: "address-level2" })}
      {feld("nachricht", plan ? "Was sollen wir noch wissen?" : "Was brauchen Sie?", plan ? "freiwillig" : null, {})}
      <p className="demo-hinweis"><strong>Zum Ausprobieren.</strong> Das Formular gehört zu einem Beispiel und verschickt nichts. Erfundene Angaben genügen.</p>
      <div className="form-ende"><button type="submit" className="knopf">Angaben prüfen</button></div>
      <noscript><p className="fehler">Für das Formular braucht es JavaScript.</p></noscript>
    </form>
  );
}
