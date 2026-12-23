"use client";
import { useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import Arrow from "./Arrow";
import Bird from "./Bird";
import { useStatus } from "./useStatus";
import { formatPrice, menuSections } from "../data/menu";

const teasers: Record<string, string> = {
  fruehstueck: "Bürli & Butter",
  backwaren: "Gipfeli",
  torten: "Käsekuchen",
  kaffee: "Café Crème",
};
// Free spot between the word and the price, per band (wide screens only).
const seats = ["50%", "46%", "52%", "44%"];

export default function MenuBands() {
  const status = useStatus();
  const [visited, setVisited] = useState<number | null>(null);
  const perch = visited ?? status?.perch ?? 0;

  return (
    <section className="opening" aria-labelledby="start-titel">
      <div className="wrap opening-head">
        <h1 id="start-titel">Café und Konditorei in&nbsp;Zürich</h1>
        <p className="door" role="status">
          {status ? <><strong>{status.title}.</strong> {status.hint}</> : <><strong>Täglich geöffnet.</strong> Montag bis Freitag ab 07:00 Uhr.</>}
        </p>
      </div>
      <div className="bands" onPointerLeave={() => setVisited(null)}>
        <div className={perch === 3 ? "perch perch-dark" : "perch"} style={{ top: `${(perch + 1) * 25}%`, "--seat": seats[perch] } as CSSProperties} aria-hidden="true">
          <div className="hop" key={perch}><Bird asleep={status ? !status.open && visited === null : false} /></div>
        </div>
        {menuSections.map(({ id, band, items }, index) => {
          const item = items.find(({ name }) => name === teasers[id])!;
          return (
            <Link
              prefetch={false}
              key={id}
              href={`/speisekarte#${id}`}
              className={`band tone-${id}`}
              onPointerEnter={(event) => event.pointerType === "mouse" && setVisited(index)}
              onFocus={() => setVisited(index)}
              onBlur={() => setVisited(null)}
            >
              <span className="wrap band-inner">
                <span className="band-name">{band}</span>
                <span className="band-item">{item.name} {formatPrice(item.price)}</span>
                <Arrow />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
