"use client";
import { useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import Bird from "./Bird";
import { useStatus } from "./useStatus";
import { menuSections } from "../data/menu";

const signs: Record<string, string> = { fruehstueck: "bis 11 Uhr", backwaren: "ab CHF 2.50", torten: "ab CHF 6.50", kaffee: "ab CHF 3.80" };

// The café's tiled counter runs across the page. The bird sits on the sign that suits the time of day
// and hops over to the one you point at.
export default function Counter() {
  const status = useStatus();
  const [visited, setVisited] = useState<number | null>(null);
  const perch = visited ?? status?.perch ?? 0;
  return (
    <nav className="counter" aria-label="Speisekarte nach Tageszeit">
      <div className="wrap counter-top" onPointerLeave={() => setVisited(null)}>
        <span className="perch" style={{ "--seat": perch } as CSSProperties} aria-hidden="true">
          <span className="hop" key={perch}><Bird asleep={status ? !status.open && visited === null : false} /></span>
        </span>
        {menuSections.map(({ id, band }, index) => (
          <Link prefetch={false} key={id} href={`/speisekarte#${id}`} onPointerEnter={() => setVisited(index)} onFocus={() => setVisited(index)} onBlur={() => setVisited(null)}>
            <strong>{band}</strong><span>{signs[id]}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
