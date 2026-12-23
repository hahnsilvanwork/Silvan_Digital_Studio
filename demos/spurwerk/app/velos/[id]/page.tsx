import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { Velokarte } from "@/components/Veloliste";
import { franken, VELOS } from "@/lib/velos";

export const dynamicParams = false;
export const generateStaticParams = () => VELOS.map(({ id }) => ({ id }));
type P = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id } = await params;
  return { title: VELOS.find((v) => v.id === id)!.name };
}
export default async function Veloseite({ params }: P) {
  const { id } = await params;
  const i = VELOS.findIndex((x) => x.id === id), v = VELOS[i];
  return (
    <>
      <section className="velo-kopf" style={{ "--farbe": v.farbe, "--schrift": v.hell ? "#fff" : "#17191b" } as React.CSSProperties}>
        <div className="velo-gross"><Foto name={v.id} alt={v.alt} wichtig sizes="(min-width: 900px) 62vw, 100vw" /></div>
        <div className="velo-text">
          <Link prefetch={false} href="/velos/" className="zurueck">Alle Velos</Link>
          <h1>{v.name}</h1>
          <p>{v.satz}</p>
          <p className="gross">{franken(v.preis)}</p>
          <Link prefetch={false} className="knopf dunkel" href={`/anmelden/?velo=${v.id}`}>Probefahrt abmachen</Link>
        </div>
      </section>
      <section className="breit velo-mehr">
        <div><h2>Passt es dir?</h2><p>{v.text}</p>
          <div className="mass" style={{ "--a": (v.von - 150) / 45, "--b": (v.bis - 150) / 45 } as React.CSSProperties}><div aria-hidden="true"><span /></div><p>Von <strong>{v.von}</strong> bis <strong>{v.bis} cm</strong> Körpergrösse</p></div>
        </div>
        <div><h2>Das haben wir gemacht</h2><ul>{v.gemacht.map((g) => <li key={g}>{g}</li>)}</ul><dl>{v.daten.map(([k, w]) => <div key={k}><dt>{k}</dt><dd>{w}</dd></div>)}<div><dt>Garantie</dt><dd>1 Jahr</dd></div></dl></div>
      </section>
      <section className="breit"><h2>Auch im Laden</h2><ul className="velos">{[1, 2].map((n) => { const w = VELOS[(i + n) % VELOS.length]; return <li key={w.id}><Velokarte id={w.id} /></li>; })}</ul></section>
    </>
  );
}
