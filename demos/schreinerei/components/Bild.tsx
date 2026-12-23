import { bild } from "@/lib/pfad";

type Name = "kueche" | "tuer" | "zinken" | "stuhl" | `holz-${"eiche" | "nussbaum" | "esche" | "fichte"}` | "hero";
const MASSE: Record<string, [number, number, number]> = { kueche: [1400, 1008, 760], tuer: [900, 1170, 520], zinken: [1200, 960, 640], stuhl: [900, 1025, 520], hero: [2000, 923, 1000] };

export function Bild({ name, alt, sizes, wichtig }: { name: Name; alt: string; sizes: string; wichtig?: boolean }) {
  const [b, h, k] = MASSE[name] ?? [1400, 686, 720];
  return <img src={bild(`${name}-${b}.webp`)} srcSet={`${bild(`${name}-${k}.webp`)} ${k}w, ${bild(`${name}-${b}.webp`)} ${b}w`} sizes={sizes} width={b} height={h} alt={alt} loading={wichtig ? "eager" : "lazy"} fetchPriority={wichtig ? "high" : undefined} />;
}
