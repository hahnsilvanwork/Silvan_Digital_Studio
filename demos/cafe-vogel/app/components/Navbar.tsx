"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Bird from "./Bird";
const links = [
  ["/", "Startseite"],
  ["/speisekarte", "Speisekarte"],
  ["/ueber-uns", "Backstube und Café"],
  ["/kontakt", "Tisch anfragen"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname().replace(/\/$/, "") || "/";
  const [previous, setPrevious] = useState(path);
  const button = useRef<HTMLButtonElement>(null);
  if (previous !== path) {
    setPrevious(path);
    setOpen(false);
  }
  useEffect(() => {
    const media = matchMedia("(min-width: 900px)");
    const resize = () => {
      if (media.matches) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (open && e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    media.addEventListener("change", resize);
    document.addEventListener("keydown", escape);
    return () => {
      media.removeEventListener("change", resize);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link prefetch={false} className="brand" href="/" aria-label="Café Vogel: Startseite"><Bird /><span>Vogel</span></Link>
        <button
          ref={button}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Schliessen" : "Menü"}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="m5 5 14 14M5 19 19 5" /> : <path d="M3 8h18M3 16h18" />}
          </svg>
        </button>
        <nav id="main-navigation" className={open ? "main-navigation is-open" : "main-navigation"} aria-label="Hauptnavigation">
          {links.map(([href, label]) => (
            <Link prefetch={false} key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
