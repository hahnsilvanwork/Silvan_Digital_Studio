import type { Metadata, Viewport } from "next";
import { Fuss, Kopf } from "@/components/Rahmen";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Schreinerei Holzrain | Möbel und Küchen nach Mass | Website-Beispiel", template: "%s | Schreinerei Holzrain | Website-Beispiel" },
  description: "Beispiel-Website von SILVAN Digital Studio für eine erfundene Schreinerei im Zürcher Unterland: Regal, Sideboard oder Tisch in 3D planen, Holz vergleichen und anfragen.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#22282a" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH">
      <head><link rel="preload" href="/demos/schreinerei/fonts/albert-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body>
        <a className="sprung" href="#inhalt">Zum Inhalt springen</a>
        <Kopf />
        <main id="inhalt">{children}</main>
        <Fuss />
      </body>
    </html>
  );
}
