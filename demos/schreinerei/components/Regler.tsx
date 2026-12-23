"use client";
import { useId, useState } from "react";

const DAUMEN = 16;

/** Schieberegler als Meterstab: Der gelbe Teil ist so lang wie das eingestellte Mass. */
export function Regler({ name, wert, min, max, setzen }: { name: string; wert: number; min: number; max: number; setzen: (n: number) => void }) {
  const id = useId();
  const [text, setText] = useState<string | null>(null);
  const spanne = max - min;
  const fein = [1, 2, 5, 10].find((s) => spanne / s <= 56)!;
  const grob = [5, 10, 20, 50, 100].find((s) => spanne / s <= 5.5)!;
  const an = (v: number) => ((v - min) / spanne) * 100;
  let striche = "";
  for (let v = Math.ceil(min / fein) * fein; v <= max; v += fein) striche += `M${an(v).toFixed(2)} 0V${v % grob === 0 ? 100 : v % (fein * 5) === 0 ? 62 : 36}`;
  const zahlen: number[] = [];
  for (let v = Math.ceil(min / grob) * grob; v <= max; v += grob) zahlen.push(v);

  const uebernehmen = () => {
    if (text !== null && /^\d+([.,]\d+)?$/.test(text.trim())) setzen(Number(text.trim().replace(",", ".")));
    setText(null);
  };
  return (
    <div className="regler">
      <div className="regler-kopf">
        <label htmlFor={id}>{name}</label>
        <span className="regler-zahl">
          <input
            type="text" inputMode="numeric" autoComplete="off" aria-label={`${name} in Zentimetern, ${min} bis ${max}`}
            value={text ?? String(wert)} onChange={(e) => setText(e.target.value)} onFocus={(e) => e.target.select()} onBlur={uebernehmen}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); uebernehmen(); } if (e.key === "Escape") setText(null); }}
          />
          <span aria-hidden="true">cm</span>
        </span>
      </div>
      <div className="stab">
        <div className="stab-bahn" aria-hidden="true" style={{ left: DAUMEN / 2, right: DAUMEN / 2 }}>
          <div className="stab-gelb" style={{ width: `${an(wert)}%` }} />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d={striche} vectorEffect="non-scaling-stroke" /></svg>
          {zahlen.map((z) => <span key={z} className={an(z) < 9 ? "stab-zahl am-rand" : "stab-zahl"} style={{ left: `${an(z)}%` }}>{z}</span>)}
        </div>
        <input id={id} type="range" min={min} max={max} step={1} value={wert} aria-valuetext={`${wert} Zentimeter`} onChange={(e) => setzen(Number(e.target.value))} />
      </div>
    </div>
  );
}

export function Zaehler({ name, wert, min, max, setzen, hinweis }: { name: string; wert: number; min: number; max: number; setzen: (n: number) => void; hinweis?: string }) {
  return (
    <div className="zaehler">
      <div>
        <span className="zaehler-name">{name}</span>
        {hinweis && <span className="hinweis">{hinweis}</span>}
      </div>
      <div className="zaehler-knoepfe" role="group" aria-label={name}>
        <button type="button" onClick={() => setzen(wert - 1)} disabled={wert <= min} aria-label={`${name}: eines weniger`}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h12" /></svg></button>
        <output aria-live="polite">{wert}</output>
        <button type="button" onClick={() => setzen(wert + 1)} disabled={wert >= max} aria-label={`${name}: eines mehr`}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h12M8 2v12" /></svg></button>
      </div>
    </div>
  );
}

export function Wahl<T extends string>({ name, wert, werte, setzen, bild }: { name: string; wert: T; werte: Record<T, string>; setzen: (w: T) => void; bild?: (w: T) => string }) {
  const id = useId();
  return (
    <fieldset className={bild ? "wahl wahl-bild" : "wahl"}>
      <legend>{name}</legend>
      <div className="wahl-reihe">
        {(Object.keys(werte) as T[]).map((w) => (
          <label key={w}>
            <input type="radio" name={id} value={w} checked={w === wert} onChange={() => setzen(w)} />
            {bild && <img src={bild(w)} alt="" width={240} height={160} />}
            <span>{werte[w]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
