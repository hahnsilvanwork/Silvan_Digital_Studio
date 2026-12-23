import type { Locale } from '../../content/types';
import { getContent } from '../../lib/locales';
import { PhoneIcon, localPhone } from '../editorial/icons';
import styles from './entry.module.css';

/** The three direct ways: the call is the button, the other two are plain lines. */
export function ContactChannels({ locale }: { readonly locale: Locale }) {
  const { contact, a11y } = getContent(locale);
  const { details } = contact;
  const phone = localPhone(details.phoneDisplay, locale);
  return <div className={styles.channels} role="group" aria-label={locale === 'de' ? 'Direktkontakt' : 'Direct contact'}>
    <a className={styles.callChannel} href={details.phoneHref} aria-label={`${locale === 'de' ? 'Anrufen' : 'Call'}: ${phone}`}><PhoneIcon /><span>{phone}</span></a>
    <a className={styles.lineChannel} href={details.whatsappHref} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><span>{localPhone(details.whatsappNumber, locale)}</span><span className="visually-hidden">{a11y.externalLink}</span></a>
    <a className={styles.lineChannel} href={`mailto:${details.email}`}><span>{locale === 'de' ? 'E-Mail' : 'Email'}</span><span>{details.email}</span></a>
  </div>;
}
