import { hours } from "@/content/hours";

export default function Visit() {
  return (
    <div className="visit">
      <div>
        <h2>Öffnungszeiten</h2>
        <dl>{hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl>
      </div>
      <div>
        <h2>Adresse</h2>
        <address>Salon Lumière<br />Beispieladresse 42<br />8001 Zürich</address>
      </div>
    </div>
  );
}
