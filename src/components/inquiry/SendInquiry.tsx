'use client';

import { useId, useRef, useState } from 'react';
import type { Locale } from '../../content/types';
import { MAIL_LIMITS, validateMailInquiry, type MailField } from '../../lib/mail-inquiry';
import { trackInquiryEvent } from '../../lib/telemetry-client';
import styles from './send.module.css';

const copy = {
  de: {
    name: 'Ihr Name', reach: 'E-Mail oder Telefonnummer', reachHint: 'Darüber melde ich mich bei Ihnen.',
    send: 'Anfrage senden', sending: 'Wird gesendet …',
    nameError: 'Bitte geben Sie Ihren Namen ein.', reachError: 'Bitte geben Sie eine gültige E-Mail-Adresse oder Telefonnummer ein.', messageError: 'Bitte beschreiben Sie kurz, worum es geht.',
    limit: 'Es wurden gerade mehrere Anfragen gesendet. Bitte versuchen Sie es in zehn Minuten nochmals oder rufen Sie mich an.',
    failed: 'Das Senden hat nicht geklappt. Ihre Angaben sind noch da. Versuchen Sie es nochmals oder schicken Sie die Anfrage per WhatsApp oder E-Mail.',
    doneTitle: 'Ihre Anfrage ist angekommen.', done: (reach: string) => `Danke. Ich melde mich innert 24 Stunden bei Ihnen: ${reach}`, again: 'Weitere Anfrage schreiben',
    privacy: 'Ihre Angaben gehen verschlüsselt an mein Postfach. Ich nutze sie nur für Ihre Anfrage.',
  },
  en: {
    name: 'Your name', reach: 'Email or phone number', reachHint: 'This is how I will get back to you.',
    send: 'Send enquiry', sending: 'Sending …',
    nameError: 'Please enter your name.', reachError: 'Please enter a valid email address or phone number.', messageError: 'Please describe briefly what it is about.',
    limit: 'Several enquiries have just been sent. Please try again in ten minutes or call me.',
    failed: 'Sending did not work. Your details are still here. Try again, or send the enquiry by WhatsApp or email.',
    doneTitle: 'Your enquiry has arrived.', done: (reach: string) => `Thank you. I will get back to you within 24 hours: ${reach}`, again: 'Write another enquiry',
    privacy: 'Your details go to my mailbox over an encrypted connection. I use them only for your enquiry.',
  },
} as const;

/** Name, contact and one button. The message comes from the form around it. */
export function SendInquiry({ locale, subject, message, initialName = '', onMissingMessage, onSent }: {
  readonly locale: Locale; readonly subject: string; readonly message: string; readonly initialName?: string;
  readonly onMissingMessage?: () => void; readonly onSent?: (sent: boolean) => void;
}) {
  const c = copy[locale];
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const opened = useRef(0);
  const [name, setName] = useState(initialName);
  const [reach, setReach] = useState('');
  const [website, setWebsite] = useState('');
  const [wrong, setWrong] = useState<readonly MailField[]>([]);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'limit' | 'failed'>('idle');
  const touch = () => { if (!opened.current) opened.current = Date.now(); };

  async function send() {
    if (state === 'sending') return;
    const inquiry = { name, reach, subject, message };
    const errors = validateMailInquiry(inquiry);
    setWrong(errors);
    if (errors.length) {
      if (errors[0] === 'message') onMissingMessage?.(); else root.current?.querySelector<HTMLInputElement>(`[name="${errors[0]}"]`)?.focus();
      return;
    }
    setState('sending');
    try {
      const response = await fetch('/api/anfrage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...inquiry, website, elapsed: opened.current ? Date.now() - opened.current : 0 }) });
      if (!response.ok) { setState(response.status === 429 ? 'limit' : 'failed'); return; }
      setState('sent');
      onSent?.(true);
      trackInquiryEvent('inquiry_sent');
      requestAnimationFrame(() => done.current?.focus());
    } catch { setState('failed'); }
  }

  if (state === 'sent') return <div className={styles.sent}>
    <h3 ref={done} tabIndex={-1}>{c.doneTitle}</h3>
    <p>{c.done(reach.trim())}</p>
    <button type="button" className={styles.again} onClick={() => { setState('idle'); opened.current = 0; onSent?.(false); }}>{c.again}</button>
  </div>;

  const field = (key: 'name' | 'reach', value: string, change: (next: string) => void, props: Record<string, string>) => {
    const bad = wrong.includes(key);
    return <div className={styles.field}>
      <label htmlFor={`${id}-${key}`}>{c[key]}</label>
      <input id={`${id}-${key}`} name={key} type="text" value={value} maxLength={MAIL_LIMITS[key]} aria-required aria-invalid={bad || undefined} aria-describedby={bad ? `${id}-${key}-error` : key === 'reach' ? `${id}-reach-hint` : undefined}
        onFocus={touch} onChange={event => { change(event.target.value); setWrong(current => current.filter(item => item !== key)); if (state !== 'idle') setState('idle'); }}
        onKeyDown={event => { if (event.key === 'Enter' && !event.nativeEvent.isComposing) { event.preventDefault(); void send(); } }} {...props} />
      {bad ? <span id={`${id}-${key}-error`} className={styles.error}>{key === 'name' ? c.nameError : c.reachError}</span> : key === 'reach' ? <span id={`${id}-reach-hint`} className={styles.hint}>{c.reachHint}</span> : null}
    </div>;
  };
  return <div ref={root} className={styles.send}>
    <div className={styles.fields}>
      {field('name', name, setName, { autoComplete: 'name', enterKeyHint: 'next' })}
      {field('reach', reach, setReach, { autoComplete: 'email', enterKeyHint: 'send', autoCapitalize: 'none', spellCheck: 'false' })}
    </div>
    {/* Trap for bots: invisible and skipped by keyboard and screen reader. */}
    <div className={styles.trap} aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} /></label></div>
    <button type="button" className={styles.button} data-touch-target onClick={() => void send()} aria-disabled={state === 'sending'}>{state === 'sending' ? c.sending : c.send}</button>
    <p role="status" className={styles.status}>{wrong.includes('message') ? c.messageError : state === 'limit' ? c.limit : state === 'failed' ? c.failed : ''}</p>
    <p className={styles.hint}>{c.privacy}</p>
  </div>;
}
