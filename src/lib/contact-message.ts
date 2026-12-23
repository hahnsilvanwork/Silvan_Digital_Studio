import { contactCopy } from '../content/contact-copy';
import { reviewsPageCopy } from '../content/service-pages-copy';
import type { Locale } from '../content/types';
import { getContent } from './locales';
import type { ReviewSetId, ServiceReason, WebsiteTier } from './contact-inquiry';

export const CONTACT_BRIEF_LIMIT = 1500;

/** One draft shared by mail, WhatsApp and the copy fallback. Never persisted. */
export function buildContactMessage(locale: Locale, reason?: ServiceReason, tier?: WebsiteTier, brief = '', reviewSet?: ReviewSetId): string {
  const copy = contactCopy[locale];
  const selectedTier = reason === 'websites' && tier
    ? getContent(locale).websites.priceTiers.find(item => item.id === tier)
    : undefined;
  const parts = [reason ? `${copy.message} ${copy.reasons[reason]}.` : copy.generalMessage];
  if (selectedTier) parts.push(`${copy.scopeLabel}: ${selectedTier.name} (${selectedTier.price}).`);
  const selectedSet = reason === 'reviews' && reviewSet
    ? reviewsPageCopy[locale].sets.find(item => item.id === reviewSet)
    : undefined;
  if (selectedSet) parts.push(`${locale === 'de' ? 'Gewähltes Set' : 'Selected set'}: ${selectedSet.name} (${selectedSet.price}).`);
  const text = brief.slice(0, CONTACT_BRIEF_LIMIT).trim();
  if (text) parts.push(`${copy.briefTitle}:\n${text}`);
  else if (reason) parts.push((selectedSet ? copy.draftQuestions.reviews.slice(1) : copy.draftQuestions[reason]).join('\n\n'));
  parts.push(copy.quoteRequest);
  return parts.join('\n\n');
}
