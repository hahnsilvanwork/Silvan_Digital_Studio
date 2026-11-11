import { localPhone } from '../../components/editorial/icons';
import { HeroCaption, PageHero, heroStyles } from '../../components/editorial/PageHero';
import { ContactCall, EditorialPage, FaqSection, PriceBand, ProjectCards, RuledList, Section, SectionHead, Steps, TextLink } from '../../components/editorial/Sections';
import { StickyCallBar } from '../../components/editorial/StickyCallBar';
import { SiteShell } from '../../components/layout/SiteShell';
import { furttalCopy as copy } from '../../content/local-pages-copy';
import { projects } from '../../content/projects';
import { serviceCommon, websitesPageCopy } from '../../content/service-pages-copy';
import { getContent } from '../../lib/locales';
import localStyles from '../../styles/local-pages.module.css';

const locale = 'de' as const;
const exampleProjects = ['cafe-vogel', 'salon-lumiere', 'falkenried']
  .map(slug => projects.find(project => project.slug === slug))
  .filter(project => project !== undefined);

/**
 * German-only landing page for local searches ("Webdesign Furttal",
 * "Website Regensdorf"). Prices and process come from the websites page so the
 * two can never disagree.
 */
export function FurttalPage() {
  const content = getContent(locale);
  const service = content.websites;
  const common = serviceCommon[locale];
  const { phoneDisplay, phoneHref } = content.contact.details;
  const contactHref = '/contact?service=websites';

  // The language switcher and the active menu item follow the websites page:
  // this page has no English version, and it belongs to that service.
  return <SiteShell currentPath="/websites" locale={locale}>
    <EditorialPage>
      <PageHero
        id="furttal"
        eyebrow={copy.eyebrow}
        title={copy.title}
        titleFit="7.6cqi"
        lead={copy.lead}
        primary={{ href: contactHref, label: copy.cta }}
        call={{ href: phoneHref, display: localPhone(phoneDisplay, locale), label: common.callLabel }}
        facts={copy.facts}
        byline={{ href: '/about', name: common.bylineName, role: common.bylineRole }}
        visual={<div className={heroStyles.visualBody}>
          <p className={heroStyles.visualTitle} id="furttal-places-title">{copy.placesTitle}</p>
          <ul className={heroStyles.visualList} aria-labelledby="furttal-places-title">
            {copy.places.map((place, index) => <li key={place}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{place}</li>)}
          </ul>
          <HeroCaption id="furttal-region" name={copy.placesCaption.name} label={copy.placesCaption.label} />
        </div>}
      />

      <Section id="why-local" labelledBy="furttal-why-title">
        <SectionHead id="furttal-why-title" title={copy.whyTitle} intro={copy.whyIntro} />
        <RuledList items={copy.why} />
      </Section>

      <PriceBand
        id="packages"
        titleId="furttal-prices-title"
        title={copy.pricesTitle}
        intro={copy.pricesIntro}
        vat={websitesPageCopy.de.vat}
        rows={service.priceTiers.map(tier => ({
          id: tier.id,
          name: tier.name,
          price: tier.price,
          text: tier.description,
          link: { href: `/contact?service=websites&tier=${tier.id}`, label: websitesPageCopy.de.packageLink },
        }))}
        link={{ href: '/websites', label: copy.pricesLink }}
      />

      <Section id="process" labelledBy="furttal-process-title">
        <SectionHead id="furttal-process-title" title={service.processTitle} />
        <Steps steps={service.process} />
      </Section>

      <Section id="examples" labelledBy="furttal-examples-title">
        <SectionHead id="furttal-examples-title" title={copy.examplesTitle} intro={copy.examplesIntro} />
        <ProjectCards locale={locale} projects={exampleProjects} action={common.exampleAction} idPrefix="furttal" showOutcome={false} />
      </Section>

      <Section id="more" labelledBy="furttal-more-title" band>
        <SectionHead id="furttal-more-title" title={copy.moreTitle} intro={copy.moreIntro} />
        <ul className={localStyles.linkList}>
          {copy.more.map(item => <li key={item.href}><TextLink href={item.href}>{item.label}</TextLink></li>)}
        </ul>
      </Section>

      <FaqSection locale={locale} id="questions" title={copy.faqTitle} items={copy.faq} />

      <ContactCall locale={locale} id="furttal-contact" title={copy.contactTitle} intro={common.contactIntro} link={{ href: contactHref, label: common.contactLink }} />

      <StickyCallBar callLabel={common.stickyCall} callHref={phoneHref} enquiryLabel={common.stickyEnquiry} enquiryHref={contactHref} watch={['furttal-hero-actions', 'furttal-contact']} />
    </EditorialPage>
  </SiteShell>;
}
