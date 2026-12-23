"use client";
import { useSyncExternalStore } from "react";
import { standJetzt } from "@/lib/offen";

const melden = (f: () => void) => { const t = window.setInterval(f, 30_000); return () => window.clearInterval(t); };
export function Offen() {
  const text = useSyncExternalStore(melden, () => JSON.stringify(standJetzt()), () => "");
  const s = text ? JSON.parse(text) as ReturnType<typeof standJetzt> : null;
  return <p className="offen" data-offen={s?.offen}>{s?.text ?? "Dienstag bis Samstag offen"}</p>;
}
