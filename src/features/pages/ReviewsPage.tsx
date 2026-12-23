import { localPhone } from '../../components/editorial/icons';
import { HeroPhoto, PageHero } from '../../components/editorial/PageHero';
import { EditorialPage, FaqSection, Section, SectionHead, editorialStyles } from '../../components/editorial/Sections';
import { StickyCallBar } from '../../components/editorial/StickyCallBar';
import { CustomerVoice } from '../../components/home/CustomerVoice';
import { SiteShell } from '../../components/layout/SiteShell';
import { CardExamples } from '../../components/nfc/CardExamples';
import { CardStory } from '../../components/nfc/CardStory';
import { CardStudio } from '../../components/nfc/CardStudio';
import { ReviewSets } from '../../components/nfc/ReviewSets';
import { PriceTable } from '../../components/products/PriceTable';
import { ProductCatalog } from '../../components/products/ProductCatalog';
import { ReviewInquiryConfigurator } from '../../components/reviews/ReviewInquiryConfigurator';
import { cardCopy } from '../../content/card-copy';
import { inquiryCopy } from '../../content/inquiry-copy';
import { reviewsPageCopy, serviceCommon } from '../../content/service-pages-copy';
import type { Locale } from '../../content/types';
import { STARTER_PRODUCT_IDS } from '../../lib/catalogue-groups';
import { getContent } from '../../lib/locales';
import { mailEnabled } from '../../lib/mail-enabled';
import { localizePath } from '../../lib/routes';
import styles from '../../styles/nfc-page.module.css';

export function ReviewsPage({ locale }: { readonly locale: Locale }) {
  const content = getContent(locale);
  const { reviews } = content;
  const copy = reviewsPageCopy[locale];
  const common = serviceCommon[locale];
  const { phoneDisplay, phoneHref } = content.contact.details;
  return <SiteShell currentPath={localizePath('/reviews', locale)} locale={locale}>
    <EditorialPage>
      <PageHero
        id="reviews"
        eyebrow={reviews.eyebrow}
        title={reviews.title}
        titleFit="8.6cqi"
        lead={reviews.intro}
        photo
        primary={{ href: '#sets', label: locale === 'de' ? 'Sets und Preise ansehen' : 'See sets and prices' }}
        call={{ href: phoneHref, display: localPhone(phoneDisplay, locale), label: common.callLabel }}
        facts={copy.facts}
        byline={{ href: localizePath('/about', locale), name: common.bylineName, role: common.bylineRole }}
        visual={<HeroPhoto src={`/images/nfc/titel-${locale}.webp`} width={2200} height={1760} alt={locale === 'de' ? 'Runde NFC-Karte eines Cafés auf einem Holztisch, daneben ein Handy mit dem geöffneten Bewertungsformular von Google' : 'Round NFC card of a café on a wooden table, next to a phone showing the Google review form'} />}
      />
      <CardStory locale={locale} />
      <Section id="design" labelledBy="reviews-design-title">
        <SectionHead id="reviews-design-title" title={cardCopy[locale].studioTitle} intro={cardCopy[locale].studioIntro} />
        <CardStudio locale={locale} />
        <CardExamples locale={locale} />
      </Section>
      <ReviewSets locale={locale} />
      <CustomerVoice locale={locale} />
      <Section id="products" labelledBy="reviews-catalogue-title" className={styles.catalogue}>
        <SectionHead id="reviews-catalogue-title" title={copy.catalogueTitle} intro={copy.catalogueIntro} />
        <ProductCatalog
          locale={locale}
          starterProductIds={STARTER_PRODUCT_IDS}
          categories={reviews.categories}
          labels={{
            category: reviews.catalogLabel,
            categoryPrompt: reviews.categoryPrompt,
            productSingular: reviews.productSingular,
            productPlural: reviews.productPlural,
            previousProduct: reviews.previousProductLabel,
            nextProduct: reviews.nextProductLabel,
            productPosition: reviews.productPositionLabel,
            productPositionOf: reviews.productPositionOfLabel,
            requestModel: inquiryCopy[locale].requestModel,
          }}
          products={reviews.catalog}
        />
      </Section>
      <Section id="prices" labelledBy="reviews-prices-title" band>
        <SectionHead id="reviews-prices-title" title={copy.pricesTitle} intro={`${copy.pricesIntro} ${copy.vat}`} />
        <PriceTable locale={locale} label={copy.pricesTitle} rows={reviews.products} />
        <dl className={styles.delivery} aria-label={copy.deliveryTitle}>{copy.delivery.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
        <p className={editorialStyles.note}>{reviews.quantityDiscount}</p>
      </Section>
      <Section id="inquiry" labelledBy="reviews-inquiry-title">
        <div className={styles.inquiry}>
          <div className={styles.inquiryIntro}>
            <h2 id="reviews-inquiry-title">{reviews.inquiry.title}</h2>
            <p>{copy.inquiryIntro}</p>
            <a className={styles.inquiryPhone} href={phoneHref}>{localPhone(phoneDisplay, locale)}</a>
            <p className={editorialStyles.note}>{copy.inquiryNote}</p>
          </div>
          <div data-inquiry-form><ReviewInquiryConfigurator locale={locale} mail={mailEnabled} /></div>
        </div>
      </Section>
      <FaqSection locale={locale} id="questions" title={reviews.faq.title} items={reviews.faq.items} />
      <StickyCallBar callLabel={common.stickyCall} callHref={phoneHref} enquiryLabel={copy.stickyEnquiry} enquiryHref="#inquiry" watch={['reviews-hero-actions', 'how-it-works', 'inquiry']} />
    </EditorialPage>
  </SiteShell>;
}
