import { teileVon, type Holz, type Plan } from "@/lib/moebel";

const TON: Record<Holz, string> = { eiche: "#d9bd90", nussbaum: "#8b684f", esche: "#e6d6b8", fichte: "#ecd3a0" };

/** Ansicht von vorn mit Massen. Dient als Beleg in der Anfrage und als Ersatz ohne 3D. */
export function Zeichnung({ plan, titel }: { plan: Plan; titel: string }) {
  const { breite: b, hoehe: h } = plan;
  const teile = teileVon(plan)
    .filter((t) => !/-(li|re|hi|boden)$/.test(t.id))
    .sort((a, c) => a.ort[2] + a.mass[2] / 2 - (c.ort[2] + c.mass[2] / 2));
  const k = Math.max(b, h) / 100;
  const s = 7 * k;
  return (
    <svg className="zeichnung" viewBox={`${-b / 2 - 16 * k} ${-h - 4 * k} ${b + 20 * k} ${h + 20 * k}`} role="img" aria-label={titel}>
      <g stroke="#1b1f21" strokeWidth={0.45 * k} strokeLinejoin="round" fill={TON[plan.holz]}>
        {teile.map((t) => {
          const [w, hh] = [t.mass[0] * 100, t.mass[1] * 100], x = t.ort[0] * 100, y = -t.ort[1] * 100;
          const dunkel = t.name === "Griffleiste" || t.name === "Rückwand";
          if (t.konus !== undefined) {
            const n = (t.neigung?.[0] ?? 0) * 100, u = (w / 2) * t.konus;
            return <polygon key={t.id} points={`${x - w / 2},${y - hh / 2} ${x + w / 2},${y - hh / 2} ${x + n + u},${y + hh / 2} ${x + n - u},${y + hh / 2}`} />;
          }
          return <rect key={t.id} x={x - w / 2} y={y - hh / 2} width={w} height={hh} style={dunkel ? { fill: "#1b1f21", fillOpacity: t.name === "Griffleiste" ? 0.8 : 0.12 } : undefined} />;
        })}
      </g>
      <g stroke="#1b1f21" strokeWidth={0.45 * k} fill="none">
        <path d={`M${-b / 2} ${5 * k}H${b / 2}M${-b / 2} ${3 * k}v${4 * k}M${b / 2} ${3 * k}v${4 * k}M${-b / 2 - 5 * k} 0V${-h}M${-b / 2 - 7 * k} 0h${4 * k}M${-b / 2 - 7 * k} ${-h}h${4 * k}`} />
      </g>
      <g fill="#1b1f21" fontSize={s} fontWeight={700} textAnchor="middle">
        <text x={0} y={13 * k}>{b} cm</text>
        <text transform={`translate(${-b / 2 - 8.5 * k} ${-h / 2}) rotate(-90)`}>{h} cm</text>
      </g>
    </svg>
  );
}
