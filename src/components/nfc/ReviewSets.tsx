import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '../../content/types';
import { reviewsPageCopy } from '../../content/service-pages-copy';
import { localizePath } from '../../lib/routes';
import { Arrow } from '../editorial/icons';
import { SectionHead, editorialStyles } from '../editorial/Sections';
import styles from './sets.module.css';

const pictures: Readonly<Record<string, string>> = { 'set-start': 'start', 'set-logo': 'logo', 'set-plus': 'plus' };

/** The three sets side by side, each with a picture of exactly what is in it. */
export function ReviewSets({ locale }: { readonly locale: Locale }) {
  const copy = reviewsPageCopy[locale];
  return <section id="sets" className={`${editorialStyles.section} ${styles.section}`} aria-labelledby="reviews-sets-title">
    <SectionHead id="reviews-sets-title" title={copy.setsTitle} intro={copy.setsIntro} />
    <ul className={styles.sets}>{copy.sets.map(set => <li key={set.id} id={set.id}>
      <Image className={styles.picture} src={`/images/nfc/set-${pictures[set.id]}-${locale}.webp`} width={1600} height={1200} quality={88} sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 90vw" alt={set.contents} />
      <div className={styles.head}><h3>{set.name}</h3><p className={styles.price}>{set.price}</p></div>
      <p className={styles.contents}>{set.contents}</p>
      <p className={styles.text}>{set.text}</p>
      {set.customPrice ? <p className={styles.text}>{copy.customDesignLabel} <span className={styles.nowrap}>{set.customPrice}</span></p> : null}
      {set.pictured ? <p className={styles.pictured}>{set.pictured}</p> : null}
      {set.badge ? <p className={styles.advice}>{set.badge}</p> : null}
      <Link className={set.badge ? styles.primary : styles.secondary} href={localizePath(`/contact?service=reviews&set=${set.id}`, locale)} aria-label={`${copy.setLink}: ${set.name}`}>{copy.setLink}<Arrow /></Link>
    </li>)}</ul>
    <div className={styles.after}>
      <p>{copy.setsNote}</p>
      <p>{copy.setsExtraText}</p>
    </div>
  </section>;
}
