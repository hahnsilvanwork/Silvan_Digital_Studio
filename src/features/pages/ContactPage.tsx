import Image from 'next/image';
import { ContactInquiry } from '../../components/contact/ContactInquiry';
import { SaveContact } from '../../components/contact/SaveContact';
import { ContactChannels } from '../../components/contact/ContactChannels';
import { EditorialPage, Section, SectionHead, Steps, editorialStyles } from '../../components/editorial/Sections';
import { SiteShell } from '../../components/layout/SiteShell';
import type { Locale } from '../../content/types';
import { getContent } from '../../lib/locales';
import { mailEnabled } from '../../lib/mail-enabled';
import { PORTRAIT } from '../../lib/portrait';
import { localizePath } from '../../lib/routes';
import styles from '../../components/contact/entry.module.css';

const copy = {
  de: {
    title: 'Rufen Sie an oder schreiben Sie mir.', write: 'Kurz schreiben, worum es geht',
    lead: 'Das Erstgespräch ist kostenlos und unverbindlich. Ich antworte innert 24 Stunden.',
    byline: 'Silvan Hahn · Boppelsen bei Zürich',
    bylineRole: 'Für Betriebe in der ganzen Schweiz',
    nextTitle: 'So geht es weiter',
    nextIntro: 'Bei jedem Schritt wissen Sie, was als Nächstes passiert.',
    steps: [
      { title: 'Sie melden sich', description: 'Per Telefon, WhatsApp, E-Mail oder mit dem Formular oben.' },
      { title: 'Kostenloses Erstgespräch', description: 'Am Telefon, per Video oder nach Vereinbarung vor Ort. Wir klären, was Ihr Betrieb braucht.' },
      { title: 'Offerte mit Fixpreis', description: 'Sie erhalten eine schriftliche Offerte mit Endpreisen. Erst wenn Sie zusagen, beginne ich.' },
    ],
    findTitle: 'So finden Sie mich',
    meet: 'Treffen vor Ort nach Vereinbarung',
  },
  en: {
    title: 'Call me or send me a message.', write: 'Briefly tell me what it is about',
    lead: 'The first consultation is free and without obligation. I reply within 24 hours.',
    byline: 'Silvan Hahn · Boppelsen, near Zurich',
    bylineRole: 'For businesses across Switzerland',
    nextTitle: 'What happens next',
    nextIntro: 'At every step you know what happens next.',
    steps: [
      { title: 'You get in touch', description: 'By phone, WhatsApp, email or with the form above.' },
      { title: 'Free first consultation', description: 'By phone, by video or in person by arrangement. We work out what your business needs.' },
      { title: 'Quote with a fixed price', description: 'You receive a written quote with final prices. I only start once you accept.' },
    ],
    findTitle: 'Where to find me',
    meet: 'Meetings in person by arrangement',
  },
} as const;

export function ContactPage({ locale }: { readonly locale: Locale }) {
  const content = getContent(locale);
  const c = copy[locale];
  return <SiteShell currentPath={localizePath('/contact', locale)} locale={locale}>
    <EditorialPage>
      <section className={styles.contactPage} aria-labelledby="contact-title">
        <div className={styles.contactHead}>
          <div>
            <p className={editorialStyles.eyebrow}>{locale === 'de' ? 'Kontakt' : 'Contact'}</p>
            <h1 id="contact-title" className={editorialStyles.pageTitle}>{c.title}</h1>
          </div>
          <p className={editorialStyles.pageLead}>{c.lead}</p>
          <ContactChannels locale={locale} />
          <p className={styles.personBlock}>
            <Image className={styles.avatar} src={PORTRAIT.src} width={PORTRAIT.width} height={PORTRAIT.height} sizes="48px" alt="" />
            <span><strong>{c.byline}</strong><span>{c.bylineRole}</span></span>
          </p>
        </div>
        <div className={styles.contactSide}>
          <h2>{c.write}</h2>
          <ContactInquiry locale={locale} mail={mailEnabled} />
        </div>
      </section>

      <Section id="next" labelledBy="contact-next-title" band>
        <SectionHead id="contact-next-title" title={c.nextTitle} intro={c.nextIntro} />
        <Steps steps={c.steps} />
      </Section>

      <Section id="address" labelledBy="contact-address-title">
        <SectionHead id="contact-address-title" title={c.findTitle} />
        <div className={styles.find}>
          <div><h3>{content.contact.address.join(', ')}</h3><p>{c.meet}</p></div>
          <div><SaveContact locale={locale} /><a className={styles.linkedIn} href={content.contact.details.linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn: silvan-hahn-dev</a></div>
        </div>
      </Section>
    </EditorialPage>
  </SiteShell>;
}
