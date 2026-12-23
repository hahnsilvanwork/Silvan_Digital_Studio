import type { Locale } from '../../content/types';
import styles from './hero-notices.module.css';

const copy = {
  de: [['Neue Bestellung', '2 Butterzöpfe für Samstag'], ['Bestätigung verschickt', 'an Frau Keller'], ['Auf der Liste', 'Produktion Samstag']],
  en: [['New order', '2 plaited loaves for Saturday'], ['Confirmation sent', 'to Ms Keller'], ['On the list', 'Baking list for Saturday']],
} as const;

/** What the program does while both hands are in the dough. */
export function HeroNotices({ locale }: { readonly locale: Locale }) {
  return <ol className={styles.notices}>{copy[locale].map(([title, text], index) => <li key={title} data-step={index}>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{index === 0 ? <path d="M3.500 6h17v12h-17zM4 6.500l8 6.500 8-6.500" /> : <path d="m5 12.500 4.500 4.500L19 7.500" />}</svg>
    <span><strong>{title}</strong><span>{text}</span></span>
  </li>)}</ol>;
}
