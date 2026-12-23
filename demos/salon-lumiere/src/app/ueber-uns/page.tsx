import Link from "next/link";
import type { Metadata } from "next";
import Foto from "@/components/Foto";
import Visit from "@/components/Visit";
import { requestHref } from "@/content/services";

export const metadata: Metadata = {
  title: "Salon und Team | Salon Lumière",
  description: "Die Idee hinter dem fiktiven Salon Lumière: Farbe bei Tageslicht beurteilen. Mit drei erfundenen Teamprofilen als Beispiel einer Salon-Website.",
};
const team = [
  { name: "Sophie Maurer", role: "Schnitt", bio: "Fragt zuerst, wie viel Zeit Sie am Morgen haben. Danach richtet sich der Schnitt.", service: "damenschnitt", link: "Damenschnitt anfragen" },
  { name: "Lukas Bernhard", role: "Farbe", bio: "Mischt jeden Ton von Hand und prüft ihn am Fenster, bevor ausgespült wird.", service: "balayage-ombre", link: "Balayage anfragen" },
  { name: "Elena Costa", role: "Styling und Pflege", bio: "Steckt Haare so hoch, dass die Frisur auch nach dem letzten Tanz noch hält.", service: "hochsteckfrisur", link: "Hochsteckfrisur anfragen" },
];

export default function UeberUns() {
  return (
    <>
      <div className="about-wrap about-intro">
      <section className="shell about-head">
        <h1>Ein Salon, der sich nach dem Fenster richtet</h1>
        <p className="lead">Alle Plätze stehen quer zum Licht. So sehen Sie im Spiegel dieselbe Farbe, die später draussen zu sehen ist.</p>
      </section>
      <figure className="photo"><Foto name="salon" eager alt="Salonraum mit einer Reihe schwarzer Stühle, Fenstern und Pflegeprodukten" /></figure>
      </div>
      <section className="shell team" aria-labelledby="team-titel">
        <h2 id="team-titel">Das Team</h2>
        <ul>
          {team.map(({ name, role, bio, service, link }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p className="team-role">{role}</p>
              <p>{bio}</p>
              <Link prefetch={false} href={requestHref(service)} className="link">{link}</Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="shell visit-section">
        <figure className="photo"><Foto name="empfang" alt="Empfang des Salons mit weisser Theke und Rundbogen" hint="(min-width: 1000px) 55vw, 100vw" /></figure>
        <Visit />
      </section>
    </>
  );
}
