/** Shared rules for enquiries sent by the site itself. Used by the form and by the server. */
export const MAIL_LIMITS = { name: 100, reach: 160, message: 6000, subject: 140 } as const;
/** A person needs longer than this to fill the form; simple bots do not. */
export const MIN_FILL_MS = 2500;

export interface MailInquiry { readonly name: string; readonly reach: string; readonly subject: string; readonly message: string }
export type MailField = 'name' | 'reach' | 'message';

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
export function isEmail(value: string): boolean { return value.length <= MAIL_LIMITS.reach && EMAIL.test(value.trim()); }
/** Swiss and international numbers, written the way people write them. */
export function isPhone(value: string): boolean {
  const text = value.trim();
  return /^\+?[\d\s()/.'-]+$/.test(text) && (text.match(/\d/g)?.length ?? 0) >= 9 && (text.match(/\d/g)?.length ?? 0) <= 15;
}

export function validateMailInquiry(value: MailInquiry): readonly MailField[] {
  const wrong: MailField[] = [];
  if (!value.name.trim() || value.name.length > MAIL_LIMITS.name) wrong.push('name');
  if (!isEmail(value.reach) && !isPhone(value.reach)) wrong.push('reach');
  if (!value.message.trim() || value.message.length > MAIL_LIMITS.message) wrong.push('message');
  return wrong;
}

/** Header values must stay on one line. */
export function oneLine(value: string): string { return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim(); }

/** Accepts only the expected text fields. Returns null for anything else. */
export function readMailInquiry(body: unknown): (MailInquiry & { readonly website: string; readonly elapsed: number }) | null {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const data = body as Record<string, unknown>;
  const text = (key: string) => (typeof data[key] === 'string' ? data[key] : null);
  const name = text('name'), reach = text('reach'), subject = text('subject'), message = text('message'), website = text('website');
  if (name === null || reach === null || subject === null || message === null || website === null || typeof data.elapsed !== 'number') return null;
  return { name, reach, subject: oneLine(subject).slice(0, MAIL_LIMITS.subject), message, website, elapsed: data.elapsed };
}
