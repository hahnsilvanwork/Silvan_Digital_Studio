import type { Metadata, Viewport } from "next";
import "./globals.css";
import StudioBar from "./components/StudioBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: {
    default: "Café & Konditorei Vogel, Zürich",
    template: "%s | Café & Konditorei Vogel",
  },
  description:
    "Ein fiktives Café in Zürich: Speisekarte mit Preisen, Öffnungszeiten und eine Tischanfrage zum Ausprobieren. Nichts wird versendet oder reserviert.",
};
export const viewport: Viewport = { themeColor: "#1f4b3a", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH">
      <head>
        <link rel="preload" href="/demos/cafe/fonts/bree-serif.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <noscript>
          <style>{`.menu-toggle{display:none!important}.main-navigation{display:flex!important;position:static!important;flex-wrap:wrap}`}</style>
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#main-content">Zum Inhalt</a>
        <StudioBar />
        <Navbar />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
