import type { Metadata } from "next";
import ContactDemo from "@/components/ContactDemo";

export const metadata: Metadata = {
  title: "Termin anfragen | Salon Lumière",
  description: "Eine Terminanfrage für den fiktiven Salon Lumière ausprobieren: Leistung, Tag und Uhrzeit wählen und prüfen. Nichts wird versendet oder gebucht.",
};

export default function KontaktPage() {
  return <ContactDemo />;
}
