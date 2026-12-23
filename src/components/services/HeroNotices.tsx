import type { ReactNode } from 'react';
import type { Locale } from '../../content/types';
import styles from './hero-notices.module.css';

const copy = {
  de: [['Neue Bestellung', '2 Butterzöpfe für Samstag', 'jetzt'], ['Bestätigung ist raus', 'Frau Keller weiss: Abholen ab 8 Uhr', 'jetzt'], ['Backliste Samstag', '14 Zöpfe, 32 Gipfeli, 6 Ruchbrote', '05:40']],
  en: [['New order', '2 plaited loaves for Saturday', 'now'], ['Confirmation sent', 'Ms Keller knows: collect from 8 am', 'now'], ['Baking list Saturday', '14 loaves, 32 croissants, 6 rye breads', '05:40']],
} as const;

const icons: readonly ReactNode[] = [
  <svg key="mail" viewBox="0 0 40 40"><rect width="40" height="40" fill="#2282f3" /><rect x="7" y="11" width="26" height="18" rx="3.5" fill="#fff" /><path d="m8.5 13.5 11.5 9 11.5-9" fill="none" stroke="#2282f3" strokeWidth="1.8" /></svg>,
  <svg key="message" viewBox="0 0 40 40"><rect width="40" height="40" fill="#34c14f" /><path d="M20 9.5c-7.200 0-13 4.500-13 10.200 0 3.300 2 6.200 5 8-.2 1.600-.9 3-2 4.100 2.400-.2 4.600-1 6.300-2.300 1.200.2 2.400.4 3.700.4 7.200 0 13-4.500 13-10.200S27.200 9.5 20 9.5Z" fill="#fff" /></svg>,
  <svg key="list" viewBox="0 0 40 40"><rect width="40" height="40" fill="#fff" />{['#2f8df5', '#f0443a', '#f7a11a'].map((colour, i) => <g key={colour}><circle cx="11" cy={12 + i * 8} r="2.7" fill={colour} /><path d={`M17.5 ${12 + i * 8}h15`} stroke="#b9bec7" strokeWidth="1.8" /></g>)}</svg>,
];

/** What arrives on the phone while both hands are in the dough. */
export function HeroNotices({ locale }: { readonly locale: Locale }) {
  return <ol className={styles.notices}>{copy[locale].map(([title, text, time], index) => <li key={title} data-step={index}>
    <span className={styles.icon} aria-hidden="true">{icons[index]}</span>
    <span className={styles.words}><strong>{title}</strong><span>{text}</span></span>
    <span className={styles.time}>{time}</span>
  </li>)}</ol>;
}
