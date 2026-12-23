/** Werkstattpreise als Beispiel, inklusive Arbeit. `minuten` bestimmt, wann das Velo fertig ist. */
export const ARBEITEN = [
  { id: "platten-vorne", kurz: "Platten", name: "Platten vorne", zusatz: "mit neuem Schlauch", preis: 35, minuten: 20 },
  { id: "platten-hinten", kurz: "Platten", name: "Platten hinten", zusatz: "mit neuem Schlauch", preis: 45, minuten: 30 },
  { id: "bremsen", kurz: "Bremsen", name: "Bremsen quietschen oder ziehen nicht", zusatz: "neue Beläge, eingestellt", preis: 55, minuten: 40 },
  { id: "schaltung", kurz: "Gänge", name: "Gänge springen", zusatz: "Schaltung eingestellt", preis: 40, minuten: 30, imService: true },
  { id: "kette", kurz: "Kette", name: "Kette ist rostig oder ausgeleiert", zusatz: "neue Kette", preis: 65, minuten: 30 },
  { id: "licht", kurz: "Licht", name: "Licht geht nicht", zusatz: "Kabel und Lampe geprüft", preis: 40, minuten: 30, imService: true },
  { id: "rad", kurz: "Rad eiert", name: "Rad eiert", zusatz: "zentriert", preis: 45, minuten: 40, imService: true },
  { id: "service", kurz: "Alles", name: "Einmal alles", zusatz: "geputzt, geölt, geprüft und eingestellt", preis: 149, minuten: 120 },
] as const;
export type Arbeit = (typeof ARBEITEN)[number]["id"];

export const ausAdresse = (suche: string): Arbeit[] => {
  const w = (new URLSearchParams(suche).get("arbeiten") ?? "").split(",");
  return ARBEITEN.filter((a) => w.includes(a.id)).map((a) => a.id);
};

/** «Einmal alles» enthält das Einstellen von Schaltung, Licht und Rädern. Das kostet dann nichts extra. */
export function rechnen(gewaehlt: readonly Arbeit[]) {
  const alles = gewaehlt.includes("service");
  const zeilen = ARBEITEN.filter((a) => gewaehlt.includes(a.id)).map((a) => {
    const dabei = alles && "imService" in a;
    return { ...a, dabei, preis: dabei ? 0 : a.preis, minuten: dabei ? 0 : a.minuten };
  });
  const minuten = zeilen.reduce((s, z) => s + z.minuten, 0);
  return {
    zeilen,
    preis: zeilen.reduce((s, z) => s + z.preis, 0),
    fertig: minuten === 0 ? "" : minuten <= 30 ? "Du kannst darauf warten" : minuten <= 90 ? "Am gleichen Abend fertig" : "Am nächsten Abend fertig",
  };
}
