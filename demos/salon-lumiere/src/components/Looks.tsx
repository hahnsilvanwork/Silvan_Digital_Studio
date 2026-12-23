"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { allServices, requestHref } from "@/content/services";
import Foto from "./Foto";

const looks = [
  { photo: "blond", name: "Honigblond mit Pony", text: "Weiche Strähnen, stufig bis zum Kinn. Wächst ohne Ansatz heraus.", service: "balayage-ombre", tone: "honigblond", alt: "Frau im Profil mit kinnlangem, blondem Haar und Pony" },
  { photo: "bob", name: "Bob auf Kinnlänge", text: "Gerade geschnitten, am Morgen in fünf Minuten trocken.", service: "damenschnitt", tone: "", alt: "Frau mit dunklem, glattem Bob" },
  { photo: "kupfer", name: "Kupfer von Ansatz bis Spitze", text: "Ein Ton im ganzen Haar. Alle sechs Wochen auffrischen.", service: "volltonfarbe", tone: "kupfer", alt: "Frau mit kupferrotem Bob und Pony" },
  { photo: "schulterlang", name: "Schulterlang und natürlich", text: "Nur die Spitzen, dazu etwas Bewegung um das Gesicht.", service: "damenschnitt", tone: "", alt: "Frau mit schulterlangem, braunem Haar" },
];

// People choose a haircut by picture. The chosen one opens up and says what it costs.
export default function Looks() {
  const [chosen, setChosen] = useState(0);
  const strip = useRef<HTMLUListElement>(null);
  const look = looks[chosen];
  const service = allServices.find(({ id }) => id === look.service)!;

  function choose(index: number) {
    setChosen(index);
    const list = strip.current!;
    if (list.scrollWidth <= list.clientWidth) return;
    const item = list.children[index] as HTMLElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: item.offsetLeft - (list.children[0] as HTMLElement).offsetLeft, behavior: calm ? "auto" : "smooth" });
  }
  // On the phone the picture at the left edge of the strip is the chosen one.
  function onScroll() {
    const list = strip.current!;
    if (list.scrollWidth <= list.clientWidth) return;
    const items = [...list.children] as HTMLElement[];
    const distance = (item: HTMLElement) => Math.abs(item.offsetLeft - items[0].offsetLeft - list.scrollLeft);
    setChosen(items.indexOf(items.reduce((a, b) => (distance(b) < distance(a) ? b : a))));
  }

  return (
    <div className="looks">
      <ul className="look-strip" ref={strip} onScroll={onScroll}>
        {looks.map((item, index) => (
          <li key={item.photo} data-chosen={index === chosen}>
            <button type="button" aria-pressed={index === chosen} aria-label={`${item.name} zeigen`} onClick={() => choose(index)}>
              <Foto name={item.photo} alt={item.alt} eager={index < 2} hint="(min-width: 1000px) 34vw, 78vw" />
            </button>
          </li>
        ))}
      </ul>
      <div className="look-info">
        <div aria-live="polite" key={look.photo} className="look-text">
          <h2>{look.name}</h2>
          <p>{look.text}</p>
          <p className="look-price">{service.name}, {service.price}, <span>{service.duration.replace("min", "Minuten")}</span></p>
        </div>
        <Link prefetch={false} className="button" href={requestHref(look.service, look.tone)}>Diesen Look anfragen</Link>
      </div>
    </div>
  );
}
