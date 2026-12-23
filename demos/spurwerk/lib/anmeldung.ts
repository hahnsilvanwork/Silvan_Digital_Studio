export type Eingabe = { name: string; telefon: string; tag: string; text: string };
export type Fehler = Partial<Record<keyof Eingabe, string>>;

/** Die nächsten offenen Tage ab morgen. Sonntag und Montag ist zu. */
export function naechsteTage(heute: Date, anzahl: number): string[] {
  const tage: string[] = [], d = new Date(heute);
  while (tage.length < anzahl) {
    d.setDate(d.getDate() + 1);
    const fest = ["1.1", "2.1", "1.5", "1.8", "25.12", "26.12"].includes(`${d.getDate()}.${d.getMonth() + 1}`);
    if (d.getDay() > 1 && !fest) tage.push(new Intl.DateTimeFormat("de-CH", { weekday: "long", day: "numeric", month: "long" }).format(d));
  }
  return tage;
}

export function pruefen(e: Eingabe, { liste, tag }: { liste: boolean; tag: boolean }): Fehler {
  const f: Fehler = {};
  if (!liste && !e.text.trim()) f.text = tag ? "Wähl oben etwas aus oder beschreib kurz, was nicht geht." : "Schreib kurz, was für ein Velo du suchst.";
  if (tag && !e.tag) f.tag = "Wähl einen Tag.";
  if (!e.name.trim()) f.name = "Wie heisst du?";
  if (!/^\+?[\d\s()/.-]+$/.test(e.telefon.trim()) || e.telefon.replace(/\D/g, "").length < 9) f.telefon = "Gib eine Telefonnummer an, zum Beispiel 079 000 00 00.";
  return f;
}
