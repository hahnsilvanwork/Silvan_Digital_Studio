"use client";
import { useState } from "react";
import Bird from "./Bird";
import Foto from "./Foto";
import { useStatus } from "./useStatus";

const day = [
  { photo: "haende", time: "4 Uhr", title: "In der Backstube geht das Licht an", text: "Zuerst kommen Brot und Bürli in den Ofen, dann die Gipfeli.", alt: "Hände formen Teigkugeln auf einem bemehlten Backtisch" },
  { photo: "gipfeli", time: "7 Uhr", title: "Die Gipfeli sind noch warm", text: "Frühstück gibt es bis 11 Uhr. Am Wochenende öffnen wir um 8.", alt: "Zwei goldbraune Gipfeli auf Tellern, daneben eine Tasse Kaffee" },
  { photo: "cappuccino", time: "11 Uhr", title: "Zeit für einen Kaffee am Fenster", text: "Die Zeitung liegt an der Theke. Reservieren müssen Sie dafür nicht.", alt: "Cappuccino und ein Gipfeli auf einem Holztisch am Fenster" },
  { photo: "torte", time: "14 Uhr", title: "Die Torten stehen bereit", text: "Jeden Tag drei Sorten, solange es hat. Auch ganz zum Mitnehmen.", alt: "Ein Stück Kuchen mit Rahm, Himbeere und Heidelbeere auf einem weissen Teller" },
];
const byTime = [1, 2, 3, 2];

export default function Tag() {
  const status = useStatus();
  const [picked, setPicked] = useState<number | null>(null);
  const current = picked ?? (status?.open === false ? 0 : byTime[status?.perch ?? 0]);
  return (
    <section className="wrap day" aria-labelledby="tag-titel">
      <div className="day-text">
        <h2 id="tag-titel">Ein Tag bei Vogel</h2>
        <ol>
          {day.map((step, index) => (
            <li key={step.time} data-current={index === current || undefined}>
              <button type="button" aria-pressed={index === current} onClick={() => setPicked(index)}>
                <span className="day-time">{step.time}</span>
                <span className="day-title">{step.title}<span className="day-more">{step.text}</span></span>
              </button>
            </li>
          ))}
          <li className="day-bird" aria-hidden="true" data-at={current}><span className="hop" key={current}><Bird /></span></li>
        </ol>
      </div>
      <div className="day-photo photo">
        {day.map((step, index) => (
          <div key={step.photo} data-current={index === current || undefined} aria-hidden={index !== current}><Foto name={step.photo} alt={step.alt} sizes="(min-width: 900px) 50vw, 100vw" /></div>
        ))}
      </div>
    </section>
  );
}
