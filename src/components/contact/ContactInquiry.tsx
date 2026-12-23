"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "../../content/types";
import { contactCopy } from "../../content/contact-copy";
import { reviewsPageCopy } from "../../content/service-pages-copy";
import { getReviewSet, getServiceReason, getWebsiteTier, serviceReasons } from "../../lib/contact-inquiry";
import { useReviewSet, useServiceReason, useWebsiteTier } from "./use-service-reason";
import { getContent } from '../../lib/locales';
import { ContactActions } from "./ContactActions";
import { SendInquiry } from '../inquiry/SendInquiry';
import styles from "./entry.module.css";
import { buildContactMessage, CONTACT_BRIEF_LIMIT } from "../../lib/contact-message";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function ContactInquiry({ locale, mail = false }: { readonly locale: Locale; readonly mail?: boolean }) {
  const reason = useServiceReason();
  const tier = useWebsiteTier();
  const reviewSet = useReviewSet();
  const selectedSet = reviewsPageCopy[locale].sets.find(item => item.id === reviewSet);
  const copy = contactCopy[locale];
  const hydrated = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [brief, setBrief] = useState('');
  const [copyResult, setCopyResult] = useState<{ message: string; state: 'copied' | 'fallback' } | null>(null);
  const message = buildContactMessage(locale, reason ?? undefined, tier ?? undefined, brief, reviewSet ?? undefined);
  const copyState = copyResult?.message === message ? copyResult.state : 'idle';
  const selectedTier = reason === 'websites' ? getContent(locale).websites.priceTiers.find(item => item.id === tier) : undefined;
  async function copyMessage() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(message);
      setCopyResult({ message, state: 'copied' });
    } catch { setCopyResult({ message, state: 'fallback' }); }
  }
  const selection = [selectedTier, selectedSet].find(Boolean);
  const [sent, setSent] = useState(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  return <div className={styles.inquiry} data-chosen={selection ? true : undefined}>
    <noscript><p className={styles.notice}>{copy.noScript}</p></noscript>
    {selection && !sent ? <p className={styles.chosen}><span>{copy.selected}</span><strong>{selection.name}</strong><strong>{selection.price}</strong></p> : null}
    <div className={styles.reason} hidden={!hydrated || sent}>
      <div className={styles.pickers}>
        <div>
          <label htmlFor="contact-reason">{copy.reason}</label>
          <select id="contact-reason" value={reason ?? ""} onChange={(event) => {
            setCopyResult(null);
            const next = getServiceReason(new URLSearchParams({ service: event.target.value }));
            window.history.replaceState(window.history.state, "", `${window.location.pathname}${next ? `?service=${next}` : ""}`);
            window.dispatchEvent(new PopStateEvent("popstate"));
          }}>
            <option value="">{copy.general}</option>
            {serviceReasons.map((id) => <option key={id} value={id}>{copy.reasons[id]}</option>)}
          </select>
        </div>
        {reason === 'websites' ? <div>
          <label htmlFor="contact-tier">{locale === 'de' ? 'Website-Umfang' : 'Website scope'}</label>
          <select id="contact-tier" value={tier ?? ''} onChange={event => {
            setCopyResult(null);
            const next = getWebsiteTier(new URLSearchParams({ service: 'websites', tier: event.target.value }));
            window.history.replaceState(window.history.state, '', `${window.location.pathname}?service=websites${next ? `&tier=${next}` : ''}`);
            window.dispatchEvent(new PopStateEvent('popstate'));
          }}>
            <option value="">{locale === 'de' ? 'Gemeinsam klären' : 'Help me choose'}</option>
            {getContent(locale).websites.priceTiers.map(item => <option value={item.id} key={item.id}>{item.name} · {item.price}</option>)}
          </select>
        </div> : null}
        {reason === 'reviews' ? <div>
          <label htmlFor="contact-set">{locale === 'de' ? 'Set' : 'Set'}</label>
          <select id="contact-set" value={reviewSet ?? ''} onChange={event => {
            setCopyResult(null);
            const next = getReviewSet(new URLSearchParams({ service: 'reviews', set: event.target.value }));
            window.history.replaceState(window.history.state, '', `${window.location.pathname}?service=reviews${next ? `&set=${next}` : ''}`);
            window.dispatchEvent(new PopStateEvent('popstate'));
          }}>
            <option value="">{locale === 'de' ? 'Gemeinsam klären' : 'Help me choose'}</option>
            {reviewsPageCopy[locale].sets.map(item => <option value={item.id} key={item.id}>{item.name} · {item.price}</option>)}
          </select>
        </div> : null}
      </div>
      <label htmlFor="contact-brief">{copy.briefLabel}</label>
      {reason ? <p id="contact-brief-hint" className={styles.notice}>{copy.prompts[reason]}</p> : null}
      <textarea ref={textarea} id="contact-brief" rows={5} value={brief} maxLength={CONTACT_BRIEF_LIMIT}
        placeholder={copy.briefPlaceholder} aria-describedby={reason ? 'contact-brief-hint' : undefined}
        onChange={event => { setBrief(event.target.value.slice(0, CONTACT_BRIEF_LIMIT)); setCopyResult(null); }} />
      {brief.length > CONTACT_BRIEF_LIMIT * .8 ? <p className={styles.characterCount}>{brief.length} / {CONTACT_BRIEF_LIMIT} {copy.characters}</p> : null}
    </div>
    {hydrated && mail ? <SendInquiry locale={locale} subject={`${copy.subject}: ${reason ? copy.reasons[reason] : copy.general}`} message={brief.trim() || selection ? message : ''} onMissingMessage={() => textarea.current?.focus()} onSent={setSent} /> : null}
    <div className={styles.copyBlock} role="group" aria-label={copy.handoffTitle} hidden={!hydrated || sent}>
      {mail ? <p className={styles.notice}>{copy.orApp}</p> : null}
      <ContactActions locale={locale} reason={reason ?? undefined} message={message} draft compact emphasize={!mail} immediate />
      {mail ? null : <p className={styles.notice}>{copy.handoffHint}</p>}
      <button className={styles.copyButton} type="button" onClick={copyMessage}>{copy.copyAction}</button>
      {copyState !== 'idle' ? <p className={styles.notice} role="status">{copyState === 'copied' ? copy.copied : copy.copyFallback}</p> : null}
      {copyState === 'fallback' ? <>
        <label htmlFor="contact-draft">{copy.draftLabel}</label>
        <textarea id="contact-draft" value={message} readOnly rows={8} onFocus={event => event.currentTarget.select()} />
      </> : null}
    </div>
  </div>;
}
