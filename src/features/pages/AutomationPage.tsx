import { localPhone } from '../../components/editorial/icons';
import { HeroPhoto, PageHero } from '../../components/editorial/PageHero';
import { ContactCall, EditorialPage, FaqSection, PriceBand, RuledList, Section, SectionHead, Steps, editorialStyles } from '../../components/editorial/Sections';
import { StickyCallBar } from '../../components/editorial/StickyCallBar';
import { SiteShell } from '../../components/layout/SiteShell';
import { HeroNotices } from '../../components/services/HeroNotices';
import { OfficeExamples } from '../../components/services/OfficeExamples';
import { TimeCalculator } from '../../components/services/TimeCalculator';
import { WorkflowExample } from '../../components/services/WorkflowExample';
import { automationPageCopy, serviceCommon } from '../../content/service-pages-copy';
import type { Locale } from '../../content/types';
import { getContent } from '../../lib/locales';
import { localizePath } from '../../lib/routes';

export function AutomationPage({ locale }: { readonly locale: Locale }) {
  const content = getContent(locale);
  const service = content.automation;
  const tier = service.priceTiers[0];
  const copy = automationPageCopy[locale];
  const common = serviceCommon[locale];
  const { phoneDisplay, phoneHref } = content.contact.details;
  const contactHref = localizePath('/contact?service=automation', locale);

  return <SiteShell currentPath={localizePath('/automation', locale)} locale={locale}>
    <EditorialPage>
      <PageHero
        id="automation"
        eyebrow={service.eyebrow}
        title={service.title}
        titleFit="7.4cqi"
        lead={service.intro}
        primary={{ href: contactHref, label: service.ctaLabel }}
        call={{ href: phoneHref, display: localPhone(phoneDisplay, locale), label: common.callLabel }}
        facts={copy.facts}
        byline={{ href: localizePath('/about', locale), name: common.bylineName, role: common.bylineRole }}
        photo
        visual={<HeroPhoto src="/images/home/teig.webp" width={2000} height={1500} position="60% 50%" alt={locale === 'de' ? 'Hände kneten Teig auf einem bemehlten Tisch' : 'Hands kneading dough on a floured table'}><HeroNotices locale={locale} /></HeroPhoto>}
      />

      <Section id="examples" labelledBy="automation-cases-title">
        <SectionHead id="automation-cases-title" title={service.benefitsTitle} />
        <OfficeExamples locale={locale} />
      </Section>

      <Section id="demo" labelledBy="automation-demo-title" band>
        <div data-service-example>
          <SectionHead id="automation-demo-title" title={copy.demoTitle} intro={copy.demoIntro} />
          <WorkflowExample locale={locale} />
        </div>
      </Section>

      <Section id="more" labelledBy="automation-more-title">
        <SectionHead id="automation-more-title" title={copy.moreTitle} />
        <RuledList items={copy.more} />
        <p className={editorialStyles.note}>{copy.casesNote}</p>
      </Section>

      <Section id="fit" labelledBy="automation-fit-title">
        <SectionHead id="automation-fit-title" title={copy.fitTitle} intro={copy.fitIntro} />
        <TimeCalculator locale={locale} />
        <p className={editorialStyles.note}>{copy.fitNote}</p>
      </Section>

      <PriceBand
        id="packages"
        titleId="automation-cost-title"
        title={copy.cost.title}
        intro={copy.cost.text}
        rows={[{ id: tier.id, name: tier.name, price: tier.price, text: tier.description, link: { href: contactHref, label: common.contactLink } }]}
      />

      <Section id="process" labelledBy="automation-process-title">
        <SectionHead id="automation-process-title" title={service.processTitle} />
        <Steps steps={service.process} />
      </Section>

      <FaqSection locale={locale} id="questions" title={service.faq.title} items={service.faq.items} />

      <ContactCall locale={locale} id="automation-contact" title={copy.contactTitle} intro={common.contactIntro} link={{ href: contactHref, label: common.contactLink }} />

      <StickyCallBar callLabel={common.stickyCall} callHref={phoneHref} enquiryLabel={common.stickyEnquiry} enquiryHref={contactHref} watch={['automation-hero-actions', 'automation-contact']} />
    </EditorialPage>
  </SiteShell>;
}
