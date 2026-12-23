"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Brand from "./Brand";

const links = [
  { href: "/", label: "Startseite" },
  { href: "/leistungen", label: "Leistungen und Preise" },
  { href: "/ueber-uns", label: "Salon und Team" },
];

export default function Navbar() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const [previousPath, setPreviousPath] = useState(pathname);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const brand = useRef<HTMLAnchorElement>(null);
  if (previousPath !== pathname) {
    setPreviousPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const onOutside = (event: PointerEvent | FocusEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 900px)");
    const onResize = () => {
      if (!desktop.matches) return;
      if (document.activeElement === trigger.current || document.activeElement?.closest("#mobile-menu")) brand.current?.focus();
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="header" ref={header}>
      <div className="shell header-inner">
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          {links.slice(1).map(({ href, label }) => <Link prefetch={false} key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
        </nav>
        <button ref={trigger} type="button" className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Menü schliessen" : "Menü öffnen"}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="m4 4 14 14M4 18 18 4" /> : <path d="M2 7h18M2 15h18" />}
          </svg>
          <span>{open ? "Zu" : "Menü"}</span>
        </button>
        <Link prefetch={false} href="/" className="brand" ref={brand} aria-label="Salon Lumière: Startseite" onClick={() => setOpen(false)}><Brand /></Link>
        <Link prefetch={false} href="/kontakt" className="header-book" aria-label="Termin anfragen" aria-current={pathname === "/kontakt" ? "page" : undefined}>Termin<span> anfragen</span></Link>
      </div>
      <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile Navigation" hidden={!open}>
        <div className="shell">
          {links.map(({ href, label }) => <Link prefetch={false} key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
          <Link prefetch={false} href="/kontakt" className="button" onClick={() => setOpen(false)} aria-current={pathname === "/kontakt" ? "page" : undefined}>Termin anfragen</Link>
        </div>
      </nav>
    </header>
  );
}
