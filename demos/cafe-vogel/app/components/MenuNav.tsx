"use client";
import { useEffect, useRef, useState } from "react";
import Bird from "./Bird";
import { menuSections } from "../data/menu";

// The bird always sits on the section you are reading.
export default function MenuNav() {
  const [current, setCurrent] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const list = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = menuSections.map(({ id }) => document.getElementById(id)!);
    const read = () => {
      const line = window.innerHeight * 0.4;
      const reached = sections.filter((section) => section.getBoundingClientRect().top <= line).length;
      setCurrent(Math.max(0, reached - 1));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);

  useEffect(() => {
    const nav = list.current!;
    const place = () => {
      const links = nav.querySelectorAll("a");
      const link = links[current];
      // With very large text the links wrap; then the bird has no straight perch and stays away.
      setLeft(links[0].offsetTop !== links[links.length - 1].offsetTop ? null : link.offsetLeft + link.offsetWidth / 2);
    };
    place();
    const size = new ResizeObserver(place);
    size.observe(nav);
    return () => size.disconnect();
  }, [current]);

  return (
    <div className="menu-navigation">
      <nav className="wrap" aria-label="Kategorien der Speisekarte" ref={list}>
        {left === null ? null : (
          <span className="nav-perch" style={{ transform: `translateX(${left}px)` }}><span className="hop" key={current}><Bird /></span></span>
        )}
        {menuSections.map(({ id, band }, index) => (
          <a href={`#${id}`} key={id} aria-current={index === current ? "true" : undefined}>{band}</a>
        ))}
      </nav>
    </div>
  );
}
