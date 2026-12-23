import Image from 'next/image';
import type { ReactNode } from 'react';
import type { Locale } from '../../content/types';
import styles from './google-listing.module.css';

const copy = {
  de: {
    before: 'Vorher', after: 'Nachher', query: 'velowerkstatt spurwerk', name: 'Spurwerk Veloatelier', kind: 'Fahrradgeschäft in Musterstadt',
    addPhotos: 'Fotos hinzufügen', photoAlt: 'Ladenfoto mit Werkbank und zwei Velos im Google-Profil',
    open: 'Geöffnet', closes: 'Schliesst um 18:30', call: 'Anrufen', route: 'Route', website: 'Website', save: 'Speichern',
    address: 'Beispielstrasse 14, 8000 Musterstadt', saturday: 'Samstag', wrong: '09:00–16:00', right: '09:00–12:00', outdated: 'stimmt nicht mehr',
    addPhone: 'Telefonnummer hinzufügen', addSite: 'Website hinzufügen', claim: 'Inhaber dieses Unternehmens?', services: 'Reparatur, Service, Occasionen',
    problems: ['Kein Foto vom Laden', 'Am Samstag steht jemand vor geschlossener Türe', 'Anrufen geht nicht, die Nummer fehlt'],
    gains: ['Laden und Team auf den ersten Blick', 'Die Zeiten am Samstag stimmen', 'Anrufen, Route und Website mit einem Tippen'],
    caption: 'Nachgebaute Google-Ansicht mit einem erfundenen Betrieb. Google passt die Darstellung laufend an.',
  },
  en: {
    before: 'Before', after: 'After', query: 'spurwerk bike workshop', name: 'Spurwerk Veloatelier', kind: 'Bicycle shop in Musterstadt',
    addPhotos: 'Add photos', photoAlt: 'Shop photo with a workbench and two bicycles in the Google profile',
    open: 'Open', closes: 'Closes 18:30', call: 'Call', route: 'Directions', website: 'Website', save: 'Save',
    address: 'Beispielstrasse 14, 8000 Musterstadt', saturday: 'Saturday', wrong: '09:00–16:00', right: '09:00–12:00', outdated: 'no longer correct',
    addPhone: 'Add phone number', addSite: 'Add website', claim: 'Own this business?', services: 'Repairs, service, used bikes',
    problems: ['No photo of the shop', 'Someone stands at a locked door on Saturday', 'Nobody can call, the number is missing'],
    gains: ['The shop and team at first glance', 'Saturday hours are correct', 'Call, directions and website with one tap'],
    caption: 'Rebuilt Google view with an invented business. Google changes its layout from time to time.',
  },
} as const;

const icons = {
  search: <path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.500zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z" />,
  call: <path d="M20 15.500c-1.2 0-2.5-.2-3.6-.6-.3-.1-.7 0-1 .2l-2.2 2.200a15 15 0 0 1-6.6-6.600l2.2-2.200c.3-.3.4-.7.2-1A11.4 11.4 0 0 1 8.5 4c0-.6-.4-1-1-1H4c-.6 0-1 .4-1 1a17 17 0 0 0 17 17c.6 0 1-.4 1-1v-3.500c0-.6-.4-1-1-1z" />,
  route: <path d="m21.7 11.3-9-9a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.400l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.400zM14 14.500V12h-4v3H8v-4c0-.6.4-1 1-1h5V7.500l3.5 3.500z" />,
  website: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6H16a15.7 15.7 0 0 0-1.4-3.600A8 8 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.800c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8 8 0 0 1 0-4h3.300a16.5 16.5 0 0 0 0 4zm.8 2H8c.3 1.3.8 2.5 1.4 3.600A8 8 0 0 1 5.1 16zM8 8H5.100a8 8 0 0 1 4.3-3.600C8.8 5.5 8.3 6.7 8 8zm4 12c-.8-1.2-1.5-2.5-1.9-4h3.800c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.700a14.7 14.7 0 0 1 0-4h4.700a14.7 14.7 0 0 1-.1 4zm.3 5.600c.6-1.1 1.1-2.3 1.4-3.600h2.900a8 8 0 0 1-4.3 3.600zm1.8-5.600a16.5 16.5 0 0 0 0-4h3.300a8 8 0 0 1 0 4z" />,
  save: <path d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2zm0 15-5-2.200L7 18V5h10z" />,
  place: <path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.500a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />,
  time: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.700z" />,
  photo: <path d="M12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM9 3 7.2 5H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.200L15 3z" />,
  tool: <path d="M21.7 18.3 13.4 10a5.5 5.5 0 0 0-7-7l3.2 3.2-3 3L3.3 6a5.5 5.5 0 0 0 7 7l8.3 8.300c.4.4 1 .4 1.4 0l1.7-1.700c.4-.4.4-1 0-1.300z" />,
} as const;
const Icon = ({ name, size = 22 }: { readonly name: keyof typeof icons; readonly size?: number }) => <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">{icons[name]}</svg>;
const Row = ({ icon, add = false, children }: { readonly icon: keyof typeof icons; readonly add?: boolean; readonly children: ReactNode }) => <li data-add={add}><Icon name={icon} /><span>{children}</span></li>;

/** The same business on Google twice, the way a customer sees it. */
export function ListingPreview({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  return <div>
    <div className={styles.listings}>{([false, true]).map(good => <section key={String(good)} className={styles.listing} data-good={good}>
      <h3>{good ? c.after : c.before}</h3>
      <div className={styles.panel}>
        <div className={styles.search}>
          <Image src="/images/home/google-logo.svg" width={92} height={30} alt="Google" unoptimized />
          <p><Icon name="search" size={20} />{c.query}</p>
        </div>
        {good
          ? <Image className={styles.photo} src="/images/home/profil-spurwerk.webp" width={1400} height={620} quality={88} sizes="(min-width: 64rem) 560px, 92vw" alt={c.photoAlt} />
          : <p className={styles.noPhoto}><Icon name="photo" size={28} />{c.addPhotos}</p>}
        <div className={styles.head}>
          <strong>{c.name}</strong>
          <span>{c.kind}</span>
          {good ? <span><b>{c.open}</b> · {c.closes}</span> : null}
        </div>
        <ul className={styles.actions}>{(good ? ['call', 'route', 'website', 'save'] as const : ['route', 'save'] as const).map(name => <li key={name}><span><Icon name={name} /></span>{c[name]}</li>)}</ul>
        <ul className={styles.rows}>
          <Row icon="place">{c.address}</Row>
          <Row icon="time">{c.saturday} {good ? c.right : <b>{c.wrong}, {c.outdated}</b>}</Row>
          <Row icon="call" add={!good}>{good ? '044 000 00 00' : c.addPhone}</Row>
          <Row icon={good ? 'tool' : 'website'} add={!good}>{good ? c.services : c.addSite}</Row>
          {good ? null : <Row icon="save" add>{c.claim}</Row>}
        </ul>
      </div>
      <ul className={styles.points}>{(good ? c.gains : c.problems).map(point => <li key={point}>{point}</li>)}</ul>
    </section>)}</div>
    <p className={styles.caption}>{c.caption}</p>
  </div>;
}
