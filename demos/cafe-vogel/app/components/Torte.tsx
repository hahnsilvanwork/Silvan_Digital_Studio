"use client";
import { useState } from "react";
import Link from "next/link";
import { cakeDiameter, cakePrice, flavours, largest, rememberWish, smallest, textLimit, type Flavour } from "../data/torte";

const colours: Record<Flavour, { side: string; shade: string; top: string; line: string; ink: string; fruit: string }> = {
  schokolade: { side: "#6a3d29", shade: "#54301f", top: "#7d4a33", line: "#5d3523", ink: "#fff", fruit: "#b3202c" },
  himbeer: { side: "#f3b9c6", shade: "#e79fb0", top: "#fbd9e0", line: "#e7a5b5", ink: "#7a1531", fruit: "#c62348" },
  zitrone: { side: "#ffe07a", shade: "#f4cd55", top: "#ffeeb0", line: "#ecc656", ink: "#4d3c05", fruit: "#fff7d6" },
};

function Cake({ people, flavour, text }: { people: number; flavour: Flavour; text: string }) {
  const c = colours[flavour];
  const rx = 116 + (people - smallest) * 4.4, ry = rx * 0.3, top = 128, bottom = 256, x = 240;
  const at = (angle: number, scale = 1) => [x + Math.cos(angle) * rx * scale, top + Math.sin(angle) * ry * scale];
  const angles = Array.from({ length: people }, (_, index) => (index / people) * Math.PI * 2 + 0.12);
  // Icing that runs over the front edge, a little different at every drop.
  const drops = 14, step = (rx * 2) / drops;
  let icing = `M${x - rx} ${top}`;
  for (let i = 0; i < drops; i++) {
    const from = x - rx + i * step, to = from + step;
    const edge = (px: number) => top + ry * Math.sqrt(Math.max(0, 1 - ((px - x) / rx) ** 2));
    const length = 13 + ((i * 7) % 5) * 5;
    icing += ` L${from} ${edge(from)} C${from} ${edge(from) + length + 9} ${to} ${edge(to) + length + 9} ${to} ${edge(to) + 4}`;
  }
  icing += ` L${x + rx} ${top} A${rx} ${ry} 0 0 0 ${x - rx} ${top}Z`;
  return (
    <svg viewBox="0 0 480 340" className="cake" role="img" aria-label={`Zeichnung der Torte mit ${people} Stücken`}>
      <ellipse cx={x} cy={bottom + 14} rx={rx + 34} ry={(rx + 34) * 0.3} fill="#fff" stroke="#b9c9c0" strokeWidth="2" />
      <path d={`M${x - rx} ${top}V${bottom}A${rx} ${ry} 0 0 0 ${x + rx} ${bottom}V${top}Z`} fill={c.side} />
      <path d={`M${x - rx} ${(top + bottom) / 2 + 8}A${rx} ${ry} 0 0 0 ${x + rx} ${(top + bottom) / 2 + 8}v9A${rx} ${ry} 0 0 1 ${x - rx} ${(top + bottom) / 2 + 17}Z`} fill={c.shade} />
      <ellipse cx={x} cy={top} rx={rx} ry={ry} fill={c.top} />
      <path d={icing} fill={c.top} />
      <g stroke={c.line} strokeWidth="1.6">{angles.map((angle) => <line key={angle} x1={x} y1={top} x2={at(angle)[0]} y2={at(angle)[1]} />)}</g>
      {angles.map((angle) => {
        const [cx, cy] = at(angle + Math.PI / people, 0.82);
        return <g key={angle}><ellipse cx={cx} cy={cy + 3} rx="9.5" ry="5.5" fill="#fff" /><circle cx={cx} cy={cy - 3} r="5.4" fill={c.fruit} stroke={flavour === "zitrone" ? "#e3b93a" : "none"} /></g>;
      })}
      {text.trim() ? <text x={x} y={bottom + ry * 0.62} textAnchor="middle" fill={c.ink} style={{ fontSize: Math.min(34, (rx * 3.1) / Math.max(6, text.trim().length)) }}>{text.trim()}</text> : null}
    </svg>
  );
}

export default function Torte() {
  const [people, setPeople] = useState(12);
  const [flavour, setFlavour] = useState<Flavour>("himbeer");
  const [text, setText] = useState("Alles Gute!");
  return (
    <section className="cake-order" id="torte" aria-labelledby="torte-titel">
      <div className="wrap cake-grid">
        <Cake people={people} flavour={flavour} text={text} />
        <div className="cake-form">
          <h2 id="torte-titel">Eine Torte zum Geburtstag?</h2>
          <div className="cake-field">
            <label htmlFor="cake-people">Für <strong>{people} Personen</strong></label>
            <input id="cake-people" type="range" min={smallest} max={largest} value={people} onChange={(event) => setPeople(Number(event.target.value))} aria-valuetext={`${people} Personen`} />
          </div>
          <fieldset className="cake-field">
            <legend>Geschmack</legend>
            <div className="flavours">
              {flavours.map(({ id, name }) => (
                <label key={id}><input type="radio" name="geschmack" value={id} checked={flavour === id} onChange={() => setFlavour(id)} /><i style={{ background: colours[id].side }} aria-hidden="true" />{name}</label>
              ))}
            </div>
          </fieldset>
          <div className="cake-field">
            <label htmlFor="cake-text">Was soll darauf stehen?</label>
            <input id="cake-text" type="text" value={text} maxLength={textLimit} onChange={(event) => setText(event.target.value)} autoComplete="off" />
          </div>
          <div className="cake-result">
            <p role="status"><strong>{cakePrice(people)}</strong><span>{cakeDiameter(people)} cm Durchmesser, bitte drei Tage im Voraus</span></p>
            <Link prefetch={false} href="/kontakt" className="cafe-button" onClick={() => rememberWish({ people, flavour, text })}>Diese Torte anfragen</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
