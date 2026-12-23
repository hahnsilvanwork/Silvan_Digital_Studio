"use client";
import { useSyncExternalStore } from "react";
import { bereinigen, STANDARD, type Holz, type Plan, type Typ } from "./moebel";

/** Gemeinsamer Stand von Planer und Anfrage. Lebt nur im Speicher dieser Seite. */
export type Stand = { plan: Plan; anfrage: Plan | null };
let stand: Stand = { plan: STANDARD.regal, anfrage: null };
const START = stand;
const hoerer = new Set<() => void>();
const melden = () => hoerer.forEach((h) => h());

export const lesen = () => stand;
export function planSetzen(aenderung: Partial<Plan>) {
  stand = { ...stand, plan: bereinigen({ ...stand.plan, ...aenderung }) };
  melden();
}
/** Möbeltyp wechseln: Das Holz bleibt, die Masse des anderen Möbels kommen zurück. */
const gemerkt: Partial<Record<Typ, Plan>> = {};
export function typSetzen(typ: Typ) {
  if (typ === stand.plan.typ) return;
  gemerkt[stand.plan.typ] = stand.plan;
  planSetzen({ ...(gemerkt[typ] ?? STANDARD[typ]), holz: gewaehlt ? stand.plan.holz : STANDARD[typ].holz });
}
let gewaehlt = false;
export function holzSetzen(holz: Holz) { gewaehlt = true; planSetzen({ holz }); }
export function anfrageSetzen(anfrage: Plan | null) { stand = { ...stand, anfrage }; melden(); }

const abonnieren = (h: () => void) => { hoerer.add(h); return () => { hoerer.delete(h); }; };
export const useStand = () => useSyncExternalStore(abonnieren, lesen, () => START);

export function hin(id: string, fokus?: string) {
  const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: ruhig ? "auto" : "smooth", block: "start" });
  if (fokus) document.getElementById(fokus)?.focus({ preventScroll: true });
}
