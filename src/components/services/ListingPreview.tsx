import Image from 'next/image';
import type { Locale } from '../../content/types';
import styles from './live-examples.module.css';

const copy = {
  de: {
    before: 'Vorher', after: 'Nachher', name: 'Spurwerk Veloatelier', kind: 'Velowerkstatt', photoAlt: 'Theke und Werkstatt mit Velos an der Wand',
    rows: [['Fotos', 'keine', 'vom Laden und vom Team'], ['Samstag', '9 bis 16 Uhr, stimmt nicht mehr', '9 bis 12 Uhr'], ['Telefon', 'fehlt', 'direkt anrufen'], ['Leistungen', 'fehlen', 'Reparatur, Service, Occasionen'], ['Website', 'fehlt', 'verlinkt']],
    caption: 'Vereinfachtes Beispiel mit einem erfundenen Betrieb.',
  },
  en: {
    before: 'Before', after: 'After', name: 'Spurwerk Veloatelier', kind: 'Bicycle workshop', photoAlt: 'Counter and workshop with bicycles on the wall',
    rows: [['Photos', 'none', 'of the shop and the team'], ['Saturday', '9 am to 4 pm, out of date', '9 am to noon'], ['Phone', 'missing', 'call directly'], ['Services', 'missing', 'Repairs, service, used bikes'], ['Website', 'missing', 'linked']],
    caption: 'Simplified example with an invented business.',
  },
} as const;

/** The same listing twice, next to each other. Nothing to wait for, nothing to click. */
export function ListingPreview({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  return <div>
    <div className={styles.listings}>{([1, 2] as const).map(state => <section key={state} className={styles.listing} data-good={state === 2}>
      <h3>{state === 1 ? c.before : c.after}</h3>
      <div className={styles.card}>
        {state === 2 ? <Image className={styles.photo} src="/images/home/laden.webp" width={1200} height={620} quality={86} sizes="(min-width: 64rem) 600px, 92vw" alt={c.photoAlt} /> : null}
        <p className={styles.cardHead}><strong>{c.name}</strong><span>{c.kind}</span></p>
        <dl className={styles.rows}>{c.rows.map(row => <div key={row[0]}><dt>{row[0]}</dt><dd>{row[state]}</dd></div>)}</dl>
      </div>
    </section>)}</div>
    <p className={styles.caption}>{c.caption}</p>
  </div>;
}
