import Image from 'next/image';
import { ContactCall, EditorialPage, FaqSection, PageHead, PriceBand, RuledList, Section, SectionHead, Steps } from '../../components/editorial/Sections';
import { SiteShell } from '../../components/layout/SiteShell';
import { reviewLinkGuideCopy as copy } from '../../content/local-pages-copy';
import { reviewsPageCopy, serviceCommon } from '../../content/service-pages-copy';
import localStyles from '../../styles/local-pages.module.css';

const locale = 'de' as const;

/**
 * German-only guide that answers a question shop owners search for, and ends
 * with the ready-made review cards for those who would rather not do it
 * themselves.
 */
export function ReviewLinkGuidePage() {
  const common = serviceCommon[locale];
  const sets = reviewsPageCopy.de;

  // Language switcher and active menu item follow the review cards page: this
  // guide has no English version.
  return <SiteShell currentPath="/reviews" locale={locale}>
    <EditorialPage>
      <PageHead
        id="guide-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
        aside={<p className={localStyles.meta}>{copy.updated}</p>}
      />

      <Section id="what" labelledBy="guide-what-title">
        <SectionHead id="guide-what-title" title={copy.whatTitle} />
        <div className={localStyles.explained}>
          <p className={localStyles.prose}>{copy.whatText}</p>
          <Image src="/images/nfc/ablauf/de/gross/108.webp" width={1100} height={1100} sizes="(min-width: 48rem) 420px, 80vw" alt="Auf dem Handy ist das Bewertungsformular von Google offen, daneben liegt eine NFC-Karte" />
        </div>
      </Section>

      <Section id="steps" labelledBy="guide-steps-title" band>
        <SectionHead id="guide-steps-title" title={copy.stepsTitle} intro={copy.stepsIntro} />
        <Steps steps={copy.steps} />
      </Section>

      <Section id="use" labelledBy="guide-use-title">
        <SectionHead id="guide-use-title" title={copy.useTitle} intro={copy.useIntro} />
        <RuledList items={copy.uses} />
      </Section>

      <Section id="rules" labelledBy="guide-rules-title">
        <SectionHead id="guide-rules-title" title={copy.rulesTitle} intro={copy.rulesIntro} />
        <RuledList items={copy.rules} />
        <p className={`${localStyles.meta} ${localStyles.source}`}>Quelle: <a href={copy.rulesSourceHref} rel="noreferrer">{copy.rulesSource}</a></p>
      </Section>

      <PriceBand
        id="sets"
        titleId="guide-sets-title"
        title={copy.readyTitle}
        intro={copy.readyIntro}
        vat={sets.setsNote}
        rows={sets.sets.map(set => ({ id: set.id, name: set.name, badge: set.badge, price: set.price, text: set.text, more: set.customPrice ? <><strong>{sets.customDesignLabel}</strong> {set.customPrice}</> : undefined }))}
        link={{ href: '/reviews', label: copy.readyLink }}
      />

      <FaqSection locale={locale} id="questions" title={copy.faqTitle} items={copy.faq} />

      <ContactCall locale={locale} id="guide-contact" title="Fragen zum Bewertungslink?" intro={common.contactIntro} link={{ href: '/contact?service=reviews', label: common.contactLink }} />
    </EditorialPage>
  </SiteShell>;
}
