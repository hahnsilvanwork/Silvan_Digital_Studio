"use client";
import Link from "next/link";
import { useState } from "react";
import { franken, passt, VELOS } from "@/lib/velos";
import { Foto } from "./Foto";

export function Velokarte({ id, wichtig }: { id: string; wichtig?: boolean }) {
  const v = VELOS.find((x) => x.id === id)!;
  return (
    <Link prefetch={false} href={`/velos/${v.id}/`} className="velo">
      <span className="velo-foto"><Foto name={v.id} alt={v.alt} wichtig={wichtig} sizes="(min-width: 800px) 46vw, 100vw" /></span>
      <span className="velo-zeile"><strong>{v.name}</strong><span>{franken(v.preis)}</span></span>
      <span className="velo-satz">Passt von {v.von} bis {v.bis} cm</span>
    </Link>
  );
}

export function Veloliste() {
  const [art, setArt] = useState<"Alle" | "Stadt" | "Sport">("Alle");
  const [cm, setCm] = useState<number | null>(null);
  const treffer = VELOS.filter((v) => (art === "Alle" || v.art === art) && passt(v, cm));
  return (
    <>
      <div className="filter">
        <fieldset>
          <legend>Wofür?</legend>
          <div className="segmente">{(["Alle", "Stadt", "Sport"] as const).map((a) => <label key={a}><input type="radio" name="art" checked={art === a} onChange={() => setArt(a)} />{a}</label>)}</div>
        </fieldset>
        <div className="groesse">
          <label htmlFor="cm">Wie gross bist du?</label>
          <output htmlFor="cm">{cm === null ? "egal" : `${cm} cm`}</output>
          <input id="cm" type="range" min={150} max={195} value={cm ?? 170} data-an={cm !== null} aria-valuetext={cm === null ? "egal" : `${cm} Zentimeter`} style={{ "--p": ((cm ?? 170) - 150) / 45 } as React.CSSProperties} onChange={(e) => setCm(+e.target.value)} />
        </div>
        <p className="filter-stand" role="status">{treffer.length === 1 ? "1 Velo passt" : `${treffer.length} Velos ${cm === null && art === "Alle" ? "im Laden" : "passen"}`}
          {(cm !== null || art !== "Alle") && <button type="button" onClick={() => { setCm(null); setArt("Alle"); }}>Alle zeigen</button>}</p>
      </div>
      {treffer.length ? <ul className="velos">{treffer.map((v, i) => <li key={v.id}><Velokarte id={v.id} wichtig={i < 2} /></li>)}</ul>
        : <div className="leer"><h2>In dieser Grösse steht gerade keines da</h2><p>Sag uns, was du suchst. Wir melden uns, sobald eines hereinkommt.</p><Link prefetch={false} className="knopf" href="/anmelden/?wunsch=suche">Suche aufgeben</Link></div>}
    </>
  );
}
