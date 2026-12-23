import type { Locale } from '../../content/types';
import styles from './customer-voice.module.css';

/**
 * Feedback from a real NFC customer as reported by the owner, who asked for it
 * to be shown without a name (23 December 2026). It is a summary, not a
 * quotation: no quotation marks, no stars, no Review markup, no added detail.
 */
const copy = {
  de: {
    title: 'Was ein Kunde zurückmeldet',
    points: [
      { title: 'Angenehme Zusammenarbeit', text: 'Der Kunde beschreibt die Zusammenarbeit als angenehm.' },
      { title: 'Schnelle Antworten', text: 'Die Kommunikation war einfach, Antworten kamen rasch.' },
      { title: 'Gute Qualität', text: 'So beurteilt der Kunde das Ergebnis.' },
    ],
    source: 'Rückmeldung eines Kunden, für den ich NFC-Karten mit eigenem Design gemacht habe. Sinngemäss zusammengefasst, ohne Namen.',
  },
  en: {
    title: 'What a customer told me',
    points: [
      { title: 'Pleasant to work with', text: 'The customer describes working with me as pleasant.' },
      { title: 'Quick replies', text: 'Communication was easy and answers came quickly.' },
      { title: 'Good quality', text: 'That is how the customer rates the result.' },
    ],
    source: 'Feedback from a customer for whom I made NFC cards with a custom design. Summarised, without a name.',
  },
} as const;

export function CustomerVoice({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  return <section id="feedback" className={styles.band} aria-labelledby="feedback-title">
    <div className={styles.inner}>
      <h2 id="feedback-title">{c.title}</h2>
      <ul className={styles.points}>{c.points.map(point => <li key={point.title}><strong>{point.title}</strong><span>{point.text}</span></li>)}</ul>
      <p className={styles.source}>{c.source}</p>
    </div>
  </section>;
}
