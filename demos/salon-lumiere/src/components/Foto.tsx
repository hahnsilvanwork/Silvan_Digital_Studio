const sizes: Record<string, [number, number]> = {
  blond: [2444, 3237], bob: [2080, 2925], kupfer: [2210, 2944], schulterlang: [2600, 3432],
  raum: [2600, 3432], salon: [2600, 1733], empfang: [2600, 1733], schnitt: [2600, 3510],
};
export default function Foto({ name, alt, hint = "100vw", eager = false }: { name: string; alt: string; hint?: string; eager?: boolean }) {
  const [width, height] = sizes[name];
  const src = (w: number) => `/demos/salon/fotos/${name}-${w}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src(1300)} srcSet={[700, 1300, 2200].map(w => `${src(w)} ${Math.min(w, width)}w`).join(", ")} sizes={hint} width={width} height={height} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
  );
}
