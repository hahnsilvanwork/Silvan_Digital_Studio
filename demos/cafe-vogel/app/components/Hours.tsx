"use client";
import { openingHours } from "../data/hours";
import { useStatus } from "./useStatus";

export default function Hours() {
  const status = useStatus();
  return (
    <div className="hours">
      <h2>Öffnungszeiten</h2>
      <p className="hours-now">{status ? <><strong>{status.title}.</strong> {status.hint}</> : "An Feiertagen kürzer geöffnet."}</p>
      <dl>
        {openingHours.map(({ day, time }, index) => (
          <div key={day} className={status?.row === index ? "is-today" : undefined}>
            <dt>{day}{status?.row === index ? <span className="sr-only"> (heute)</span> : null}</dt>
            <dd>{time}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
