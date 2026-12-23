import type { Metadata, Viewport } from "next";
import { Fuss, Kopf } from "@/components/Rahmen";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Spurwerk Veloatelier | Website-Beispiel", template: "%s | Spurwerk | Website-Beispiel" },
  description: "Beispiel-Website von SILVAN Digital Studio für ein erfundenes Veloatelier: Reparatur zusammenstellen, Preis sehen, passendes Occasionsvelo finden.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#17191b" };
const schrift = (n: string) => <link rel="preload" href={`/demos/spurwerk/fonts/${n}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH">
      <head>{schrift("BarlowCondensed-SemiBold")}{schrift("Barlow-Regular")}</head>
      <body><a className="sprung" href="#inhalt">Zum Inhalt springen</a><Kopf /><main id="inhalt" tabIndex={-1}>{children}</main><Fuss /></body>
    </html>
  );
}
