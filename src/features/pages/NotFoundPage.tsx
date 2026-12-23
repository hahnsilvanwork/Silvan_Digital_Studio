import Link from 'next/link';
import { EditorialPage, TextLink } from '../../components/editorial/Sections';
import { Arrow, PhoneIcon, localPhone } from '../../components/editorial/icons';
import { VillageLandscape } from '../../components/home/VillageLandscape';
import { SiteShell } from '../../components/layout/SiteShell';
import { homeCopy } from '../../content/home-copy';
import type { Locale } from '../../content/types';
import { getContent } from '../../lib/locales';
import { localizePath } from '../../lib/routes';
import styles from '../../styles/not-found.module.css';

/** A wrong address still leads on: home, the four services, or a call. */
export function NotFoundPage({ locale }: { readonly locale: Locale }) {
  const content = getContent(locale);
  const { phoneHref, phoneDisplay } = content.contact.details;
  return <SiteShell currentPath={localizePath('/', locale)} locale={locale}>
    <EditorialPage>
      <section className={styles.page} aria-labelledby="not-found-title">
        <div className={styles.text}>
          <h1 id="not-found-title">{content.notFound.title}</h1>
          <p>{content.notFound.description}</p>
          <div className={styles.actions}>
            <Link className={styles.home} href={localizePath('/', locale)}>{content.notFound.homeLabel}<Arrow /></Link>
            <a className={styles.call} href={phoneHref}><PhoneIcon />{localPhone(phoneDisplay, locale)}</a>
          </div>
        </div>
        <ul className={styles.links}>
          {homeCopy[locale].services.map(service => <li key={service.href}><TextLink href={localizePath(service.href, locale)}>{service.name}</TextLink></li>)}
          <li><TextLink href={localizePath('/work', locale)}>{content.common.viewWork}</TextLink></li>
          <li><TextLink href={localizePath('/contact', locale)}>{content.common.getInTouch}</TextLink></li>
        </ul>
      </section>
      <VillageLandscape />
    </EditorialPage>
  </SiteShell>;
}
