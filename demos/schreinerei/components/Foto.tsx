import { BASIS } from "@/lib/pfad";

const MASSE: Record<string, [number, number]> = {
  raum: [2600, 1178], "raum-hoch": [2054, 1386], kueche: [2600, 3510], schrank: [2600, 3462], garderobe: [2000, 2500],
  tisch: [2600, 3276], tischecke: [2600, 2600], werkstatt: [2600, 1733], haende: [2600, 3432], kante: [2600, 3120],
};
const quelle = (name: string, w: number) => `${BASIS}/fotos/${name}-${w}.webp`;
const satz = (name: string) => [700, 1300, 2200].map((w) => `${quelle(name, w)} ${Math.min(w, MASSE[name][0])}w`).join(", ");

export function Foto({ name, alt, sizes = "100vw", wichtig, hoch }: { name: string; alt: string; sizes?: string; wichtig?: boolean; hoch?: string }) {
  const [b, h] = MASSE[name];
  const img = <img src={quelle(name, 1300)} srcSet={satz(name)} sizes={sizes} width={b} height={h} alt={alt} loading={wichtig ? "eager" : "lazy"} fetchPriority={wichtig ? "high" : undefined} decoding="async" />;
  return hoch ? <picture><source media="(max-width: 799px)" srcSet={satz(hoch)} sizes="100vw" width={MASSE[hoch][0]} height={MASSE[hoch][1]} />{img}</picture> : img;
}
