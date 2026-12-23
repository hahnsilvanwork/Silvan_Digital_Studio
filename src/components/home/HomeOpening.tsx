import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Arrow, localPhone } from '../editorial/icons';
import { HeroCaption, HeroPhoto, PageHero, heroStyles } from '../editorial/PageHero';
import { homeCopy } from '../../content/home-copy';
import { projects } from '../../content/projects';
import type { Locale } from '../../content/types';
import { getContent } from '../../lib/locales';
import { localizePath } from '../../lib/routes';
import { VillageLandscape } from './VillageLandscape';
import styles from './home-opening.module.css';

export { Arrow, PhoneIcon, localPhone } from '../editorial/icons';

const featuredProject = projects.find(project => project.slug === 'spurwerk')!;

/** What each service looks like in use. */
const pictures: Record<'/websites' | '/presence' | '/reviews' | '/automation', (locale: Locale) => string> = {
  '/websites': () => '/images/home/service-website.webp',
  '/presence': locale => `/images/home/service-presence-${locale}.webp`,
  '/reviews': locale => `/images/home/service-reviews-${locale}.webp`,
  '/automation': locale => `/images/home/service-automation-${locale}.webp`,
};

export function HomeOpening({ locale }: { readonly locale: Locale }) {
  const copy = homeCopy[locale];
  const content = getContent(locale);
  const { phoneDisplay, phoneHref } = content.contact.details;
  const prices = new Map(content.home.services.map(service => [service.href, service.price]));

  return <div className={styles.opening}>
    <PageHero
      id="home"
      eyebrow={copy.eyebrow}
      title={copy.headline}
      items={copy.heroServices.map(item => ({ ...item, href: localizePath(item.href, locale) }))}
      namesOnly
      phoneLead={copy.intro}
      primary={{ href: localizePath('/contact', locale), label: copy.primaryCta }}
      call={{ href: phoneHref, display: localPhone(phoneDisplay, locale), label: copy.callLabel }}
      facts={copy.facts}
      byline={{ href: localizePath('/about', locale), name: copy.byline, role: copy.bylineRole }}
      photo
      visual={<Link className={heroStyles.visualLink} href={localizePath(`/work/${featuredProject.slug}`, locale)} aria-labelledby="home-demo-name home-demo-action" aria-describedby="home-demo-label">
        <HeroPhoto src={`/images/home/start-${locale}.webp`} width={2000} height={1700} position="46% 50%" alt={copy.heroAlt} />
        <HeroCaption id="home-demo" name={featuredProject.name} label={copy.demoLabel} action={copy.exampleCta} />
      </Link>}
    />

    <section id="services" className={styles.services} aria-labelledby="home-services-title">
      <h2 id="home-services-title" className={styles.servicesTitle} data-reveal="rise">{copy.servicesTitle}</h2>
      <ul className={styles.index}>{copy.services.map((service, index) => <li key={service.href} data-reveal="rise" style={{ '--reveal-index': index } as CSSProperties}>
        <Link className={styles.indexRow} href={localizePath(service.href, locale)} aria-label={`${service.name}: ${service.action}`}>
          <span className={styles.servicePicture} data-service={service.href}><Image src={pictures[service.href](locale)} width={1200} height={900} quality={85} sizes="(min-width: 64rem) 352px, (min-width: 40rem) 40vw, 92vw" alt="" /></span>
          <span className={styles.serviceBody}>
            <h3 className={styles.serviceName}>{service.name}</h3>
            <span className={styles.serviceText}>{service.text}</span>
          </span>
          <span className={styles.servicePrice}>{('price' in service ? service.price : prices.get(service.href) ?? '').replaceAll('CHF ', 'CHF\u00a0')}</span>
          <span className={styles.indexArrow}><Arrow /></span>
        </Link>
      </li>)}</ul>
    </section>

    <VillageLandscape />
  </div>;
}
