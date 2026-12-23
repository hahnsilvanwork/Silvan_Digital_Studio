import Image from 'next/image';
import { reviewsPageCopy } from '../../content/service-pages-copy';
import type { Locale } from '../../content/types';
import { localizePath } from '../../lib/routes';
import { SectionHead, TextLink, editorialStyles } from '../editorial/Sections';
import styles from './nfc-teaser.module.css';

const copy = {
  de: { title: 'Eine Karte für Bewertung, Speisekarte oder Termin', intro: 'Ihre Kunden halten das Handy hin, und die richtige Seite ist offen. Fertig eingerichtet, ohne Abo, auch ohne Website.', alt: 'Schwarzer Aufsteller und Karten für ein Café, eine Velowerkstatt und einen Salon auf einem Holztisch', try: 'Eigene Karte gestalten', sets: 'Drei Sets', single: 'Einzelne Karten ab CHF 29, Klebechips ab CHF 15.' },
  en: { title: 'One card for reviews, menu or booking', intro: 'Your customers hold up their phone and the right page opens. Ready to use, no subscription, no website needed.', alt: 'Black counter stand and cards for a café, a bicycle workshop and a salon on a wooden table', try: 'Design your own card', sets: 'Three sets', single: 'Single cards from CHF 29, stickers from CHF 15.' },
} as const;

/** The review cards on the homepage: picture, three prices, one link. */
export function NfcTeaser({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  return <section id="review-sets" className={editorialStyles.section} aria-labelledby="home-sets-title">
    <SectionHead id="home-sets-title" title={c.title} intro={c.intro} />
    <div className={styles.layout}>
      <Image className={styles.picture} src={`/images/nfc/auswahl-${locale}.webp`} width={1600} height={1200} quality={88} sizes="(min-width: 64rem) 640px, 92vw" alt={c.alt} />
      <div className={styles.detail}>
        <h3>{c.sets}</h3>
        <ul>{reviewsPageCopy[locale].sets.map(set => <li key={set.id}><span><strong>{set.name}</strong><span>{set.contents}</span></span><span className={styles.price}>{set.price.replaceAll('CHF ', 'CHF\u00a0')}</span></li>)}</ul>
        <p>{c.single}</p>
        <TextLink href={localizePath('/reviews', locale)}>{c.try}</TextLink>
      </div>
    </div>
  </section>;
}
