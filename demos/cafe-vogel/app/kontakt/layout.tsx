import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tisch anfragen",
  description:
    "Eine Tischanfrage für das fiktive Café Vogel ausprobieren: Tag, Uhrzeit und Personenzahl wählen und prüfen. Nichts wird versendet oder reserviert.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
