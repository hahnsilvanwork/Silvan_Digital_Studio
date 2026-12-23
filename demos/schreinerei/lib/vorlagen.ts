import type { Plan } from "./moebel";

export const VORLAGEN = {
  buecherwand: { typ: "regal", breite: 240, hoehe: 220, tiefe: 32, holz: "eiche", spalten: 4, reihen: 6, laden: true },
  lowboard: { typ: "sideboard", breite: 180, hoehe: 60, tiefe: 42, holz: "nussbaum", spalten: 3, front: "gemischt" },
  esstisch: { typ: "tisch", breite: 200, hoehe: 75, tiefe: 90, holz: "esche", beine: "konisch" },
  schuhregal: { typ: "regal", breite: 90, hoehe: 100, tiefe: 34, holz: "fichte", spalten: 1, reihen: 4, laden: true },
} satisfies Record<string, Partial<Plan> & { typ: Plan["typ"] }>;
