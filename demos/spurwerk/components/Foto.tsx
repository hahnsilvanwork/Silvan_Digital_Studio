const MASSE: Record<string, [number, number]> = {
  werkstatt: [2600, 1733], blau: [2054, 1479], petrol: [2210, 1463], himmel: [2184, 1482], minze: [1716, 954],
  rennvelo: [2340, 1397], gravel: [1612, 1353], werkbank: [2600, 1950],
};
export function Foto({ name, alt, sizes = "100vw", wichtig }: { name: string; alt: string; sizes?: string; wichtig?: boolean }) {
  const [b, h] = MASSE[name], q = (w: number) => `/demos/spurwerk/fotos/${name}-${w}.webp`;
  return <img src={q(1300)} srcSet={[700, 1300, 2200].map((w) => `${q(w)} ${Math.min(w, b)}w`).join(", ")} sizes={sizes} width={b} height={h} alt={alt} loading={wichtig ? "eager" : "lazy"} fetchPriority={wichtig ? "high" : undefined} decoding="async" />;
}
