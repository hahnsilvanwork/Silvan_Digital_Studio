export const THEMEN = ["Möbel nach Mass", "Küche", "Türe", "Reparatur", "Etwas anderes"] as const;
export type Entwurf = { thema: string; name: string; kontakt: string; ort: string; nachricht: string };
export type Fehler = Partial<Record<keyof Entwurf, string>>;
export const LEER: Entwurf = { thema: "Möbel nach Mass", name: "", kontakt: "", ort: "", nachricht: "" };
export const LAENGE: Record<Exclude<keyof Entwurf, "thema">, number> = { name: 100, kontakt: 254, ort: 100, nachricht: 2000 };

export const saeubern = (e: Entwurf): Entwurf => ({ thema: e.thema, name: e.name.trim(), kontakt: e.kontakt.trim(), ort: e.ort.trim(), nachricht: e.nachricht.trim() });

/** E-Mail oder Telefonnummer: beides ist recht. */
export function kontaktGueltig(k: string): boolean {
  if (k.includes("@")) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(k);
  return /^\+?[\d\s()/.-]+$/.test(k) && k.replace(/\D/g, "").length >= 9;
}

export function pruefen(roh: Entwurf, mitPlan: boolean): Fehler {
  const e = saeubern(roh), f: Fehler = {};
  if (!e.name) f.name = "Bitte schreiben Sie Ihren Namen.";
  if (!e.kontakt) f.kontakt = "Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an.";
  else if (!kontaktGueltig(e.kontakt)) f.kontakt = "Das sieht nicht nach einer E-Mail-Adresse oder Telefonnummer aus. Beispiel: 079 000 00 00";
  // Mit einem geplanten Möbel ist schon gesagt, worum es geht.
  if (!e.nachricht && !mitPlan) f.nachricht = "Bitte beschreiben Sie in einem Satz, was Sie brauchen.";
  for (const k of Object.keys(LAENGE) as (keyof typeof LAENGE)[]) if (e[k].length > LAENGE[k]) f[k] = `Bitte höchstens ${LAENGE[k]} Zeichen.`;
  return f;
}
