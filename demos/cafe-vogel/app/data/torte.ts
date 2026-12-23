export const flavours = [
  { id: "schokolade", name: "Schokolade" },
  { id: "himbeer", name: "Himbeer" },
  { id: "zitrone", name: "Zitrone" },
] as const;
export type Flavour = (typeof flavours)[number]["id"];
export type Wish = { people: number; flavour: Flavour; text: string };

export const smallest = 6, largest = 24, textLimit = 16;

// CHF 55.00 for six people, as on the menu, then CHF 7.50 for every further piece.
export const cakePrice = (people: number) => `CHF ${(55 + (people - smallest) * 7.5).toFixed(2)}`;
export const cakeDiameter = (people: number) => (people <= 8 ? 20 : people <= 12 ? 24 : people <= 18 ? 28 : 32);

export function wishText({ people, flavour, text }: Wish): string {
  const name = flavours.find((item) => item.id === flavour)!.name;
  return `Torte: ${name}, für ${people} Personen, Durchmesser ${cakeDiameter(people)} cm.${text.trim() ? ` Aufschrift: «${text.trim()}».` : ""}`;
}

// Handed over in memory on the way to the form, never stored and never part of the address.
let pending: Wish | null = null;
export const rememberWish = (wish: Wish) => { pending = wish; };
export const pendingWish = () => pending;
export const forgetWish = () => { pending = null; };
