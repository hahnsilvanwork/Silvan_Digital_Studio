"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Bird from "./Bird";
import { useStatus } from "./useStatus";
import { featuredMenu, formatPrice } from "../data/menu";

// width: share of the shelf space. perch: where the bird lands, measured from the top left of the photo.
const goods = [
  { file: "gipfeli", size: [1183, 720], width: 100, perch: [0.42, 0.06] },
  { file: "brot", size: [643, 720], width: 90, perch: [0.5, 0.03] },
  { file: "cappuccino", size: [1012, 720], width: 74, perch: [0.36, 0.02] },
  { file: "kirschtorte", size: [579, 720], width: 90, perch: [0.2, 0.3] },
  { file: "pralines", size: [542, 720], width: 66, perch: [0.34, 0.02] },
  { file: "kaesekuchen", size: [945, 720], width: 100, perch: [0.78, 0.05] },
];
// What suits the time of day: breakfast, bakery, cake, coffee.
const byTime = [0, 1, 3, 2];

export default function Theke() {
  const status = useStatus();
  const [picked, setPicked] = useState<number | null>(null);
  const [spot, setSpot] = useState<[number, number] | null>(null);
  const shelf = useRef<HTMLUListElement>(null);
  const current = picked ?? byTime[status?.perch ?? 0];
  const item = featuredMenu[current];

  useEffect(() => {
    const list = shelf.current!;
    const place = () => {
      const image = list.querySelectorAll("img")[current];
      const from = list.getBoundingClientRect();
      const box = image.getBoundingClientRect();
      const [x, y] = goods[current].perch;
      setSpot([box.left - from.left + box.width * x, box.top - from.top + box.height * y]);
    };
    place();
    const size = new ResizeObserver(place);
    size.observe(list);
    return () => size.disconnect();
  }, [current]);

  return (
    <section className="counter" aria-labelledby="start-titel">
      <div className="wrap counter-head">
        <h1 id="start-titel">Frisch gebacken, mitten in&nbsp;Zürich</h1>
        <p className="door" role="status" data-open={status?.open}>{status ? status.hint : "Montag bis Freitag ab 07:00 Uhr."}</p>
      </div>
      <div className="counter-shelf">
        <ul className="wrap goods" ref={shelf} aria-label="Heute an der Theke">
          {goods.map(({ file, size, width }, index) => (
            <li key={file}>
              <button type="button" aria-pressed={index === current} onClick={() => setPicked(index)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/demos/cafe/theke/${file}-360.webp`} srcSet={`/demos/cafe/theke/${file}-360.webp 1x, /demos/cafe/theke/${file}-720.webp 2x`} width={size[0]} height={size[1]} style={{ width: `${width}%` }} alt="" fetchPriority="high" />
                <span className="good-label"><span>{featuredMenu[index].name.replace(" (6 Stück)", "").replace("Schwarzwälder Kirschtorte", "Kirschtorte")}</span> <strong>{featuredMenu[index].price}</strong></span>
              </button>
            </li>
          ))}
          <li className="counter-bird" aria-hidden="true" style={spot ? { transform: `translate(${spot[0]}px, ${spot[1]}px)` } : { visibility: "hidden" }}>
            <span className="hop" key={current}><Bird asleep={status ? !status.open && picked === null : false} /></span>
          </li>
        </ul>
      </div>
      <div className="counter-front">
        <div className="wrap">
          <div className="counter-sign">
            <p aria-live="polite"><strong>{item.name}</strong> <span>{item.desc}.</span> <b>{formatPrice(item.price)}</b></p>
            <Link prefetch={false} href="/speisekarte" className="cafe-button">Ganze Speisekarte</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
