// Real photographs in three sizes; the browser picks the one that fits.
const sizes: Record<string, [number, number]> = {
  theke: [2600, 1733], gipfeli: [2340, 1733], torte: [2600, 3315], cappuccino: [2600, 2496],
  brot: [2132, 1386], vitrine: [2600, 1789], laden: [2600, 3120], haende: [2600, 1733],
};
export default function Foto({ name, alt, sizes: hint = "100vw", eager = false }: { name: keyof typeof sizes & string; alt: string; sizes?: string; eager?: boolean }) {
  const [width, height] = sizes[name];
  const src = (w: number) => `/demos/cafe/fotos/${name}-${w}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src(1300)} srcSet={[700, 1300, 2200].map((w) => `${src(w)} ${Math.min(w, width)}w`).join(", ")} sizes={hint} width={width} height={height} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
  );
}
