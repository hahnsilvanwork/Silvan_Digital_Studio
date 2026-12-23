import type { Metadata } from "next";
import { Veloliste } from "@/components/Veloliste";
export const metadata: Metadata = { title: "Velos" };
export default function Velos() {
  return <section className="breit seite"><h1>Welches Velo passt dir?</h1><Veloliste /></section>;
}
