'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '../../content/types';
import styles from './live-examples.module.css';

const copy = {
  de: {
    label: 'Beispiel eines Google-Eintrags', before: 'Vorher', after: 'Nachher', name: 'Spurwerk Veloatelier', kind: 'Velowerkstatt',
    photo: 'Keine Fotos', hours: 'Samstag', wrong: '09–16 Uhr', wrongNote: 'stimmt nicht mehr', right: '09–12 Uhr', rightNote: 'geprüft', phone: 'Telefon', phoneMissing: 'fehlt', phoneThere: 'direkt anrufen',
    services: 'Leistungen', servicesMissing: 'fehlen', servicesThere: 'Reparatur, Service, Velokauf', website: 'Website', webMissing: 'fehlt', webThere: 'verlinkt',
    caption: 'Vereinfachtes Beispiel, erfundener Betrieb', photoAlt: 'Velo vor der Werkstattwand',
  },
  en: {
    label: 'Example of a Google listing', before: 'Before', after: 'After', name: 'Spurwerk Veloatelier', kind: 'Bicycle workshop',
    photo: 'No photos', hours: 'Saturday', wrong: '09:00–16:00', wrongNote: 'out of date', right: '09:00–12:00', rightNote: 'checked', phone: 'Phone', phoneMissing: 'missing', phoneThere: 'call directly',
    services: 'Services', servicesMissing: 'missing', servicesThere: 'Repairs, service, bikes', website: 'Website', webMissing: 'missing', webThere: 'linked',
    caption: 'Simplified example, fictional business', photoAlt: 'Bicycle in front of the workshop wall',
  },
} as const;

/** One listing, two states. It switches to "after" once, then the visitor decides. */
export function ListingPreview({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  const [after, setAfter] = useState(false);
  const touched = useRef(false);
  useEffect(() => {
    const wait = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2200;
    const timer = window.setTimeout(() => { if (!touched.current) setAfter(true); }, wait);
    return () => window.clearTimeout(timer);
  }, []);
  const choose = (next: boolean) => { touched.current = true; setAfter(next); };
  const rows = [
    { label: c.hours, bad: c.wrong, badNote: c.wrongNote, good: c.right, goodNote: c.rightNote },
    { label: c.phone, bad: c.phoneMissing, good: c.phoneThere },
    { label: c.services, bad: c.servicesMissing, good: c.servicesThere },
    { label: c.website, bad: c.webMissing, good: c.webThere },
  ];
  return <div className={styles.example}>
    <div className={styles.switch} role="group" aria-label={c.label}>
      <button type="button" aria-pressed={!after} onClick={() => choose(false)}>{c.before}</button>
      <button type="button" aria-pressed={after} onClick={() => choose(true)}>{c.after}</button>
    </div>
    <div className={styles.card} data-state={after ? 'after' : 'before'} data-still="presence">
      <div className={styles.photo}>
        <span>{c.photo}</span>
        <Image src="/images/home/listing-photo.webp" width={900} height={420} sizes="(min-width: 72rem) 420px, 90vw" alt={after ? c.photoAlt : ''} />
      </div>
      <div className={styles.cardHead}><strong>{c.name}</strong><span>{c.kind}</span></div>
      <dl className={styles.rows} aria-live="polite">{rows.map((row, index) => <div key={row.label} style={{ transitionDelay: `${index * 70}ms` }}>
        <dt>{row.label}</dt>
        <dd data-good={after}>{after ? row.good : row.bad}{after ? (row.goodNote ? <small>{row.goodNote}</small> : null) : (row.badNote ? <small>{row.badNote}</small> : null)}</dd>
      </div>)}</dl>
    </div>
    <p className={styles.caption}>{c.caption}</p>
  </div>;
}
