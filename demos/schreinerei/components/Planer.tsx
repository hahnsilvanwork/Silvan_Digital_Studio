"use client";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import {
  alsAdresse, ausAdresse, BEINE, beschreibung, franken, FRONT, GRENZEN, HOLZ, plaetze, reihenGrenzen, richtpreis,
  spaltenGrenzen, stueckliste, teileVon, TYP, type Holz, type Mass,
} from "@/lib/moebel";
import { anfrageSetzen, hin, holzSetzen, planSetzen, typSetzen, useStand } from "@/lib/stand";
import { bild } from "@/lib/pfad";
import type { Ansicht, PlanerSzene } from "@/lib/szene/planerszene";
import { Regler, Wahl, Zaehler } from "./Regler";
import { Zeichnung } from "./Zeichnung";

const ANSICHT: Record<Ansicht, string> = { schraeg: "Schräg", vorne: "Vorne", seite: "Seite", nah: "Nah" };
const HOLZNAMEN = Object.fromEntries(Object.entries(HOLZ).map(([k, h]) => [k, h.name])) as Record<Holz, string>;
const MASSE: [Mass, string][] = [["breite", "Breite"], ["hoehe", "Höhe"], ["tiefe", "Tiefe"]];

export function Planer() {
  const { plan } = useStand();
  const teile = useMemo(() => teileVon(plan), [plan]);
  const preis = useMemo(() => richtpreis(plan, teile), [plan, teile]);
  const liste = useMemo(() => stueckliste(teile), [teile]);

  const buehne = useRef<HTMLDivElement>(null);
  const leinwand = useRef<HTMLCanvasElement>(null);
  const schilder = useRef<Record<string, HTMLSpanElement | null>>({});
  const szene = useRef<PlanerSzene | null>(null);
  const planJetzt = useRef(plan);
  const [zustand, setZustand] = useState<"wartet" | "bereit" | "ohne">("wartet");
  const [ansicht, setAnsicht] = useState<Ansicht | null>("schraeg");
  const [offen, setOffen] = useState(false);
  const [voll, setVoll] = useState(true);
  const [kopiert, setKopiert] = useState<"" | "ja" | "nein">("");
  const [ansage, setAnsage] = useState("");

  // geteilter Link oder «In Eiche planen» von einer anderen Seite
  useEffect(() => {
    const p = ausAdresse(window.location.search);
    if (p) planSetzen(p);
  }, []);

  useEffect(() => {
    planJetzt.current = plan;
    szene.current?.setzen(plan);
    const t = setTimeout(() => setAnsage(`${beschreibung(plan)}. Richtpreis ${franken(richtpreis(plan).total)}, Beispielrechnung.`), 900);
    return () => clearTimeout(t);
  }, [plan]);

  // 3D erst laden, wenn der Planer in die Nähe kommt
  useEffect(() => {
    const el = buehne.current!, c = leinwand.current!;
    let weg = false;
    const groesse = new ResizeObserver(() => szene.current?.groesse(el.clientWidth, el.clientHeight));
    const sicht = new IntersectionObserver(([e]) => szene.current?.zeigen(e.isIntersecting));
    const verloren = (e: Event) => { e.preventDefault(); szene.current?.zeigen(false); szene.current = null; setZustand("ohne"); };
    const naehe = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      naehe.disconnect();
      try {
        const probe = document.createElement("canvas").getContext("webgl2");
        if (!probe) throw new Error("kein WebGL");
        probe.getExtension("WEBGL_lose_context")?.loseContext();
        const [{ PlanerSzene }] = await Promise.all([import("@/lib/szene/planerszene"), document.fonts.load("800 34px Archivo").catch(() => null)]);
        if (weg) return;
        const s = new PlanerSzene(c, planJetzt.current, { ruhig: window.matchMedia("(prefers-reduced-motion: reduce)").matches, eingeraeumt: true });
        s.schilder = (liste) => {
          for (const l of liste) {
            const n = schilder.current[l.k];
            if (!n) continue;
            n.style.transform = `translate(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px) translate(-50%, -50%)`;
            n.style.opacity = l.da ? "1" : "0";
          }
        };
        szene.current = s;
        s.groesse(el.clientWidth, el.clientHeight);
        groesse.observe(el);
        sicht.observe(el);
        c.addEventListener("webglcontextlost", verloren);
        setZustand("bereit");
      } catch {
        if (!weg) setZustand("ohne");
      }
    }, { rootMargin: "240px" });
    naehe.observe(el);
    return () => {
      weg = true;
      naehe.disconnect(); groesse.disconnect(); sicht.disconnect();
      c.removeEventListener("webglcontextlost", verloren);
      szene.current?.frei(); szene.current = null;
    };
  }, []);

  // Waagrecht gewischt wird gedreht, senkrecht gescrollt. Ohne preventDefault deutet der Browser
  // das Drehen als Schwung und verschluckt danach den nächsten Fingertipp auf einen Knopf.
  useEffect(() => {
    const el = buehne.current!;
    let start: Touch | null = null, quer: boolean | null = null;
    const an = (e: TouchEvent) => { start = e.touches.length === 1 ? e.touches[0] : null; quer = null; };
    const zieht = (e: TouchEvent) => {
      if (!start) return;
      const dx = Math.abs(e.touches[0].clientX - start.clientX), dy = Math.abs(e.touches[0].clientY - start.clientY);
      if (quer === null && dx + dy > 3) quer = dx > dy;
      if (quer && e.cancelable) e.preventDefault();
    };
    el.addEventListener("touchstart", an, { passive: true });
    el.addEventListener("touchmove", zieht, { passive: false });
    return () => { el.removeEventListener("touchstart", an); el.removeEventListener("touchmove", zieht); };
  }, []);

  const zug = useRef<{ x: number; y: number } | null>(null);
  const runter = (e: PointerEvent<HTMLDivElement>) => { if (e.button === 0) { zug.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); } };
  const ziehen = (e: PointerEvent<HTMLDivElement>) => {
    const z = zug.current;
    if (!z || !szene.current) return;
    const dx = e.clientX - z.x, dy = e.pointerType === "mouse" ? e.clientY - z.y : 0;
    if (!dx && !dy) return;
    szene.current.drehen(dx * 0.0085, dy * 0.005);
    zug.current = { x: e.clientX, y: e.clientY };
    if (ansicht) setAnsicht(null);
  };
  const los = () => { zug.current = null; };
  const taste = (e: KeyboardEvent<HTMLDivElement>) => {
    const w: Record<string, [number, number]> = { ArrowLeft: [0.2, 0], ArrowRight: [-0.2, 0], ArrowUp: [0, 0.09], ArrowDown: [0, -0.09] };
    const d = w[e.key];
    if (!d || !szene.current) return;
    e.preventDefault();
    szene.current.drehen(...d);
    setAnsicht(null);
  };

  const zeigeAnsicht = (a: Ansicht) => {
    if (a === "nah" && offen) aufbau(false);
    setAnsicht(a); szene.current?.ansicht(a);
  };
  function aufbau(an: boolean) {
    setOffen(an); szene.current?.oeffnen(an);
    if (an && ansicht === "nah") setAnsicht("schraeg");
  }
  const raeumen = (an: boolean) => { setVoll(an); szene.current?.eingeraeumt(an); };

  async function teilen() {
    const url = `${window.location.origin}${window.location.pathname}?${alsAdresse(plan)}#planer`;
    try { await navigator.clipboard.writeText(url); setKopiert("ja"); } catch { setKopiert("nein"); }
    setTimeout(() => setKopiert(""), 4000);
  }

  const g = GRENZEN[plan.typ];
  const [smin, smax] = spaltenGrenzen(plan), [rmin, rmax] = reihenGrenzen(plan);
  const bereit = zustand === "bereit";
  return (
    <div className="planer">
      <div className="planer-bild">
        <div
          ref={buehne} className="buehne" data-zustand={zustand} tabIndex={bereit ? 0 : -1} role="group"
          aria-label={`3D-Ansicht: ${beschreibung(plan)}. Mit den Pfeiltasten drehen.`}
          onPointerDown={runter} onPointerMove={ziehen} onPointerUp={los} onPointerCancel={los} onKeyDown={taste}
        >
          {zustand !== "ohne" && <img className="buehne-bild" src={bild("planer.webp")} alt="" width={1000} height={800} />}
          <canvas ref={leinwand} aria-hidden="true" />
          {bereit && MASSE.map(([k]) => <span key={k} className="schild" aria-hidden="true" ref={(n) => { schilder.current[k] = n; }}>{plan[k]} cm</span>)}
          {zustand === "ohne" && (
            <div className="ohne3d">
              <Zeichnung plan={plan} titel={`Ansicht von vorn: ${beschreibung(plan)}`} />
              <p>Ihr Gerät zeigt hier kein 3D. Die Zeichnung, die Masse und der Richtpreis funktionieren trotzdem.</p>
            </div>
          )}
        </div>
        {zustand !== "ohne" && (
          <div className="sicht" role="group" aria-label="Ansicht">
            {(Object.keys(ANSICHT) as Ansicht[]).map((a) => (
              <button key={a} type="button" aria-pressed={ansicht === a} disabled={!bereit} onClick={() => zeigeAnsicht(a)}>{ANSICHT[a]}</button>
            ))}
            <button type="button" className={offen ? "aufbau an" : "aufbau"} disabled={!bereit} onClick={() => aufbau(!offen)}>{offen ? "Zusammenbauen" : "Aufbau zeigen"}</button>
          </div>
        )}
        <div className="preisband">
          <span>Richtpreis <span className="preis-zusatz">(Beispielrechnung)</span></span>
          <strong data-testid="preis">{franken(preis.total)}</strong>
        </div>
      </div>

      <div className="planer-regler">
        <Wahl name="Möbel" wert={plan.typ} werte={TYP} setzen={(t) => typSetzen(t)} />
        <div className="gruppe">
          {MASSE.map(([k, n]) => <Regler key={k} name={n} wert={plan[k]} min={g[k][0]} max={g[k][1]} setzen={(v) => planSetzen({ [k]: v })} />)}
        </div>
        <Wahl name="Holz" wert={plan.holz} werte={HOLZNAMEN} setzen={holzSetzen} bild={(h) => bild(`muster-${h}.webp`)} />
        <div className="gruppe">
          {plan.typ === "regal" && <>
            <Zaehler name="Fächer übereinander" wert={plan.reihen} min={rmin} max={rmax} setzen={(reihen) => planSetzen({ reihen })} />
            <Zaehler name="Felder nebeneinander" wert={plan.spalten} min={smin} max={smax} setzen={(spalten) => planSetzen({ spalten })} hinweis={smin > 1 ? "Ein Tablar über 90 cm hängt durch. Darum braucht es hier Mittelseiten." : undefined} />
            <Wahl name="Unterste Reihe" wert={plan.laden && plan.reihen > 1 ? "laden" : "offen"} werte={{ laden: "Schubladen", offen: "Offen" }} setzen={(w) => planSetzen({ laden: w === "laden" })} />
          </>}
          {plan.typ === "sideboard" && <>
            <Zaehler name="Felder nebeneinander" wert={plan.spalten} min={smin} max={smax} setzen={(spalten) => planSetzen({ spalten })} />
            <Wahl name="Hinter den Fronten" wert={plan.front} werte={FRONT} setzen={(front) => planSetzen({ front })} />
          </>}
          {plan.typ === "tisch" && <>
            <Wahl name="Beine" wert={plan.beine} werte={BEINE} setzen={(beine) => planSetzen({ beine })} />
            <p className="hinweis">{plan.hoehe > 82 ? "Ab 83 cm ist es ein Tisch zum Stehen oder für Barhocker." : `Bequem Platz für ${plaetze(plan)} Personen, mit 60 cm pro Person.`}</p>
          </>}
          <Wahl name="Zum Grössenvergleich" wert={voll ? "voll" : "leer"} werte={{ voll: plan.typ === "tisch" ? "Mit Stühlen" : "Eingeräumt", leer: "Leer" }} setzen={(w) => raeumen(w === "voll")} />
        </div>

        <details className="stueckliste">
          <summary>Stückliste und Rechnung</summary>
          <table>
            <caption>{teile.length} Teile, zusammen etwa {preis.gewicht} kg. Masse in Millimetern.</caption>
            <thead><tr><th scope="col">Teil</th><th scope="col">Stück</th><th scope="col">Länge</th><th scope="col">Breite</th><th scope="col">Dicke</th></tr></thead>
            <tbody>{liste.map((p) => <tr key={`${p.name}${p.laenge}${p.breite}${p.dicke}`}><th scope="row">{p.name}</th><td>{p.anzahl}</td><td>{p.laenge}</td><td>{p.breite}</td><td>{p.dicke}</td></tr>)}</tbody>
          </table>
          <dl className="rechnung">
            <div><dt>{HOLZ[plan.holz].name} mit Verschnitt</dt><dd>{franken(preis.holz)}</dd></div>
            <div><dt>Arbeit, etwa {preis.stunden} Stunden</dt><dd>{franken(preis.arbeit)}</dd></div>
            <div><dt>Schleifen und ölen</dt><dd>{franken(preis.oberflaeche)}</dd></div>
            <div><dt>Richtpreis, gerundet</dt><dd>{franken(preis.total)}</dd></div>
          </dl>
          <p className="hinweis">Beispielrechnung mit angenommenen Ansätzen, ohne Lieferung und Montage. Unverbindlich.</p>
        </details>

        <div className="planer-ende">
          <button type="button" className="knopf" onClick={() => { anfrageSetzen(plan); hin("formular", "anfrage-titel"); }}>Dieses Möbel anfragen</button>
          <button type="button" className="textknopf" onClick={teilen}>{kopiert === "ja" ? "Link ist kopiert" : kopiert === "nein" ? "Kopieren ging nicht" : "Link zum Möbel kopieren"}</button>
        </div>
        <p className="nur-vorlesen" role="status">{kopiert === "ja" ? "Link ist kopiert" : ansage}</p>
      </div>
    </div>
  );
}
