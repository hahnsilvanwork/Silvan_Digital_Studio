import Image from 'next/image';
import { cardCopy } from '../../content/card-copy';
import type { Locale } from '../../content/types';
import styles from './card.module.css';

/** Six finished designs for six kinds of business, all of them invented. */
export function CardExamples({ locale }: { readonly locale: Locale }) {
  const copy = cardCopy[locale];
  return <div className={styles.examples}>
    <div className={styles.examplesHead}><h3 id="card-examples-title">{copy.examplesTitle}</h3><p>{copy.examplesIntro}</p></div>
    <ul aria-labelledby="card-examples-title">{copy.examples.map(example => <li key={example.id}>
      <Image src={`/images/nfc/beispiel-${example.id}-${locale}.webp`} width={1200} height={1200} quality={85} sizes="(min-width: 64rem) 400px, 46vw" alt={example.alt} />
      <strong>{example.opens}</strong><span>{example.business}</span>
    </li>)}</ul>
  </div>;
}
