"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { HOELZER } from "@/lib/hoelzer";
import { bild } from "@/lib/pfad";
import { hin, holzSetzen } from "@/lib/stand";

/** Vier Bohlen wie im Holzlager. Die gewählte wird ein Stück herausgezogen. */
export function Holzlager() {
  const [i, setI] = useState(0);
  const reiter = useRef<(HTMLButtonElement | null)[]>([]);
  const taste = (e: KeyboardEvent) => {
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? 3 : null;
    if (n === null) return;
    e.preventDefault();
    const z = (n + 4) % 4;
    setI(z); reiter.current[z]?.focus();
  };
  return (
    <div className="lager">
      <div className="bohlen" role="tablist" aria-label="Holzart" onKeyDown={taste}>
        {HOELZER.map((h, k) => (
          <button key={h.id} ref={(n) => { reiter.current[k] = n; }} type="button" role="tab" id={`reiter-${h.id}`} aria-controls={`tafel-${h.id}`} aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}>
            <span className="bohle"><img src={bild(`bohle-${h.id}-420.webp`)} alt="" width={420} height={1273} loading="lazy" /></span>
            <span className="bohlen-name">{h.name}</span>
          </button>
        ))}
      </div>
      <div className="lager-text">
        {HOELZER.map((h, k) => (
          <div key={h.id} role="tabpanel" id={`tafel-${h.id}`} aria-labelledby={`reiter-${h.id}`} className={k === i ? "an" : ""} aria-hidden={k !== i} inert={k !== i}>
            <h3>{h.satz}</h3>
            <p>{h.text}</p>
            <dl>
              <div><dt>Gut für</dt><dd>{h.gut}</dd></div>
              <div><dt>Weniger geeignet</dt><dd>{h.weniger}</dd></div>
              <div><dt>Mit der Zeit</dt><dd>{h.licht}</dd></div>
            </dl>
            <button type="button" className="knopf" onClick={() => { holzSetzen(h.id); hin("planer"); }}>In {h.name} planen</button>
          </div>
        ))}
      </div>
    </div>
  );
}
