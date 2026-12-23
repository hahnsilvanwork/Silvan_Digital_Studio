import type { ReactNode } from 'react';
import { Arrow } from '../../components/editorial/icons';
import { ContactCall, EditorialPage, PageHead, Section, TextLink, editorialStyles } from '../../components/editorial/Sections';
import { SiteShell } from '../../components/layout/SiteShell';
import { PriceTable } from '../../components/products/PriceTable';
import { automationPageCopy, presencePageCopy, reviewsPageCopy, websitesPageCopy } from '../../content/service-pages-copy';
import type { Locale } from '../../content/types';
import { getContent } from '../../lib/locales';
import { localizePath } from '../../lib/routes';
import styles from './prices.module.css';

const copy = {
  de: {
    eyebrow: 'Preise', title: 'Was es kostet.', lead: 'Endpreise in Schweizer Franken. Es wird keine MWST erhoben.', overview: 'Übersicht',
    websites: 'Websites', google: 'Google-Unternehmensprofil', cards: 'NFC- und QR-Karten', automation: 'Automationen',
    from: ['ab CHF 300', 'ab CHF 249', 'ab CHF 29', 'Fixpreis'],
    websitesText: 'Einmalig, als Fixpreis in Ihrer Offerte. Der Preis ab CHF 300 ist mein Einführungspreis für die ersten drei Betriebe.',
    websitesLink: 'Mehr über Websites', googleLink: 'Mehr zum Google-Profil', cardsLink: 'Karte gestalten und bestellen', automationLink: 'Beispiele ansehen',
    googleText: 'Einmalig für meine Arbeit. Das Profil selbst ist bei Google kostenlos, ein Abo brauchen Sie nicht.',
    cardsText: 'Einmal bezahlt, fertig eingerichtet, ohne Abo.', sets: 'Sets', single: 'Einzelne Stücke', ownDesign: 'mit ganz eigenem Design', shipping: 'Lieferung und Zahlung',
    automationText: 'Jede Arbeit ist anders, darum gibt es hier keinen Preis ab Stange. Den Preis kennen Sie, bevor etwas beginnt.',
    automationSteps: [
      ['Erstgespräch', 'kostenlos', 'Sie erzählen, welche Arbeit sich wiederholt.'],
      ['Offerte', 'kostenlos', 'Sie erhalten schriftlich, was gemacht wird und was es kostet.'],
      ['Umsetzung', 'Fixpreis', 'Ich beginne erst, wenn Sie zugesagt haben.'],
      ['Laufende Kosten', 'separat aufgeführt', 'Braucht die Lösung ein Programm mit Abo oder eine Wartung, steht der Betrag in der Offerte.'],
    ],
    contactTitle: 'Was würde es bei Ihnen kosten?', contactIntro: 'Rufen Sie an oder schreiben Sie mir kurz, was Sie brauchen. Das Erstgespräch und die Offerte sind kostenlos.', contactLink: 'Offerte anfragen',
  },
  en: {
    eyebrow: 'Prices', title: 'What it costs.', lead: 'Final prices in Swiss francs. No VAT is charged.', overview: 'Overview',
    websites: 'Websites', google: 'Google Business Profile', cards: 'NFC and QR cards', automation: 'Automations',
    from: ['from CHF 300', 'from CHF 249', 'from CHF 29', 'Fixed price'],
    websitesText: 'One-off, as a fixed price in your quote. The price from CHF 300 is my introductory price for the first three businesses.',
    websitesLink: 'More about websites', googleLink: 'More about the Google profile', cardsLink: 'Design and order a card', automationLink: 'See examples',
    googleText: 'One-off, for my work. The profile itself is free on Google, and you do not need a subscription.',
    cardsText: 'Paid once, fully set up, no subscription.', sets: 'Sets', single: 'Single items', ownDesign: 'with a fully custom design', shipping: 'Delivery and payment',
    automationText: 'Every job is different, so there is no off-the-shelf price here. You know the price before anything starts.',
    automationSteps: [
      ['First consultation', 'free', 'You tell me which work keeps repeating.'],
      ['Quote', 'free', 'You receive in writing what will be done and what it costs.'],
      ['Build', 'fixed price', 'I only start once you have agreed.'],
      ['Ongoing costs', 'listed separately', 'If the solution needs paid software or maintenance, the amount is in the quote.'],
    ],
    contactTitle: 'What would it cost for you?', contactIntro: 'Call me or write briefly what you need. The first consultation and the quote are free.', contactLink: 'Request a quote',
  },
} as const;

const money = (price: string) => price.replaceAll('CHF ', 'CHF\u00a0');

function Block({ id, title, text, link, children, band = false }: { readonly id: string; readonly title: string; readonly text: string; readonly link: { readonly href: string; readonly label: string }; readonly children: ReactNode; readonly band?: boolean }) {
  return <Section id={id} labelledBy={`prices-${id}-title`} band={band}>
    <div className={styles.block}>
      <div className={styles.intro}>
        <h2 id={`prices-${id}-title`}>{title}</h2>
        <p>{money(text)}</p>
        <TextLink href={link.href}>{link.label}</TextLink>
      </div>
      <div className={styles.detail}>{children}</div>
    </div>
  </Section>;
}

function Rows({ rows }: { readonly rows: readonly { readonly name: string; readonly price: string; readonly text?: string; readonly more?: string }[] }) {
  return <ul className={editorialStyles.tiers}>{rows.map(row => <li key={row.name}>
    <h3 className={editorialStyles.tierName}>{row.name}</h3>
    <span className={editorialStyles.tierPrice}>{money(row.price)}</span>
    {row.text ? <span className={editorialStyles.tierText}>{row.text}</span> : null}
    {row.more ? <span className={editorialStyles.tierMore}>{row.more}</span> : null}
  </li>)}</ul>;
}

/** Every price of the studio on one page. The amounts come from the service pages, so they cannot drift apart. */
export function PricesPage({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  const content = getContent(locale);
  const reviews = reviewsPageCopy[locale];
  const websites = websitesPageCopy[locale];
  const jump = [['websites', c.websites], ['google', c.google], ['cards', c.cards], ['automation', c.automation]] as const;
  const google = content.presence.priceTiers[0];

  return <SiteShell currentPath={localizePath('/prices', locale)} locale={locale}>
    <EditorialPage>
      <PageHead
        id="prices-title"
        eyebrow={c.eyebrow}
        title={c.title}
        lead={c.lead}
        aside={<nav className={styles.overview} aria-label={c.overview}><ul>{jump.map(([id, name], index) => <li key={id}><a href={`#${id}`}><span>{name}</span><strong>{money(c.from[index])}</strong><Arrow /></a></li>)}</ul></nav>}
      />

      <Block id="websites" title={c.websites} text={c.websitesText} link={{ href: localizePath('/websites', locale), label: c.websitesLink }}>
        <Rows rows={content.websites.priceTiers.map(tier => ({ name: tier.name, price: tier.price, text: tier.description }))} />
        <div className={editorialStyles.running}><h3>{websites.runningTitle}</h3><p>{websites.runningText}</p></div>
      </Block>

      <Block id="google" title={c.google} text={c.googleText} link={{ href: localizePath('/presence', locale), label: c.googleLink }} band>
        <Rows rows={[{ name: google.name, price: google.price, text: google.description, more: `${google.features.slice(1).join('. ')}.` }]} />
        <div className={editorialStyles.running}><h3>{presencePageCopy[locale].box.title}</h3><p>{presencePageCopy[locale].box.text}</p></div>
      </Block>

      <Block id="cards" title={c.cards} text={c.cardsText} link={{ href: localizePath('/reviews', locale), label: c.cardsLink }}>
        <h3 className={styles.sub}>{c.sets}</h3>
        <Rows rows={reviews.sets.map(set => ({ name: set.name, price: set.price, text: `${set.contents}.`, more: set.customPrice ? `${money(set.customPrice)} ${c.ownDesign}` : undefined }))} />
        <h3 className={styles.sub}>{c.single}</h3>
        <PriceTable locale={locale} label={c.single} rows={content.reviews.products} />
        <h3 className={styles.sub}>{c.shipping}</h3>
        <dl className={styles.facts}>{reviews.delivery.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
      </Block>

      <Block id="automation" title={c.automation} text={c.automationText} link={{ href: localizePath('/automation', locale), label: c.automationLink }} band>
        <Rows rows={c.automationSteps.map(([name, price, text]) => ({ name, price, text }))} />
        <p className={styles.honest}>{automationPageCopy[locale].fitNote}</p>
      </Block>

      <ContactCall locale={locale} id="prices-contact" title={c.contactTitle} intro={c.contactIntro} link={{ href: localizePath('/contact', locale), label: c.contactLink }} />
    </EditorialPage>
  </SiteShell>;
}
