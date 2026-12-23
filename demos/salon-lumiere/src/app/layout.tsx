import type { Metadata, Viewport } from "next";
import "./globals.css";
import StudioBar from "@/components/StudioBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Salon Lumière: Schnitt und Farbe bei Tageslicht",
  description:
    "Ein fiktiver Coiffeursalon in Zürich mit zwölf Leistungen, Preisen und einer Terminanfrage zum Ausprobieren. Nichts wird versendet oder gebucht.",
};
export const viewport: Viewport = { themeColor: "#22101d", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de-CH">
      <head>
        <link rel="preload" href="/demos/salon/fonts/familjen-grotesk.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip" href="#main">Zum Inhalt</a>
        <StudioBar />
        <Navbar />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
