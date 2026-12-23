/** Gelber Doppelmeter unter dem Hero-Möbel. Null liegt an der linken Möbelkante, der Massstab stimmt mit dem Bild überein. */
export function Meterstab({ bis, marke }: { bis: number; marke: number }) {
  let fein = "", lang = "", kurz = "", grob = "";
  for (let i = 1; i < bis; i++) {
    if (i % 50 === 0) grob += `M${i} 0V100`;
    else if (i % 10 === 0) { lang += `M${i} 0V100`; kurz += `M${i} 0V38`; }
    else if (i % 5 === 0) fein += `M${i} 0V46`;
    else fein += `M${i} 0V28`;
  }
  const zahlen = Array.from({ length: Math.floor((bis - 1) / 10) }, (_, i) => (i + 1) * 10);
  return (
    <div className="meterstab" aria-hidden="true" style={{ "--bis": bis } as React.CSSProperties}>
      <svg viewBox={`0 0 ${bis} 100`} preserveAspectRatio="none"><path className="fein" d={fein} vectorEffect="non-scaling-stroke" /><path className="fein" d={lang} vectorEffect="non-scaling-stroke" /><path className="kurz" d={kurz} vectorEffect="non-scaling-stroke" /><path d={grob} vectorEffect="non-scaling-stroke" /></svg>
      {zahlen.map((z) => <span key={z} className={z % 50 ? "klein" : ""} style={{ left: `${(z / bis) * 100}%` }}>{z}</span>)}
      <i style={{ left: `${(marke / bis) * 100}%` }} />
    </div>
  );
}
