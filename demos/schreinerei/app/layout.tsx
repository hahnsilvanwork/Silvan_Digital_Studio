import type { Metadata, Viewport } from "next";
import { Fuss, Kopf } from "@/components/Rahmen";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Schreinerei Holzrain | Möbel nach Mass in 3D planen | Website-Beispiel", template: "%s | Schreinerei Holzrain | Website-Beispiel" },
  description: "Beispiel-Website von SILVAN Digital Studio für eine erfundene Schreinerei im Zürcher Unterland: Regal, Sideboard oder Tisch in 3D planen, Holz vergleichen und anfragen.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#1b1f21" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH">
      <body>
        <a className="sprung" href="#inhalt">Zum Inhalt springen</a>
        <Kopf />
        <main id="inhalt">{children}</main>
        <Fuss />
      </body>
    </html>
  );
}
