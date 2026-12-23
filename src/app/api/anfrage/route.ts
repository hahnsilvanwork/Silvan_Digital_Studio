import { createTransport } from 'nodemailer';
import { isEmail, MIN_FILL_MS, oneLine, readMailInquiry, validateMailInquiry } from '../../../lib/mail-inquiry';
import { createRateLimit } from '../../../lib/rate-limit';

export const runtime = 'nodejs';
export const maxDuration = 20;
export const preferredRegion = 'fra1';

const allow = createRateLimit(5, 10 * 60 * 1000);
const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status, headers: { 'Cache-Control': 'no-store' } });

/** Sends an enquiry from the site to the studio's own mailbox. Nothing is stored. */
export async function POST(request: Request) {
  const { SMTP_USER: user, SMTP_PASSWORD: pass, SMTP_HOST: host = 'mail.infomaniak.com', INQUIRY_TO: to = user } = process.env;
  if (!user || !pass) return reply(503, 'unavailable');

  // Only pages of this very host may post here.
  const origin = request.headers.get('origin');
  try { if (!origin || new URL(origin).host !== request.headers.get('host')) return reply(403, 'origin'); } catch { return reply(403, 'origin'); }
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, 'type');

  const raw = await request.text();
  if (raw.length > 20_000) return reply(413, 'length');
  let data;
  try { data = readMailInquiry(JSON.parse(raw)); } catch { data = null; }
  if (!data) return reply(400, 'format');
  // A filled trap field or an instant submit is a bot. It gets a normal answer and no mail.
  if (data.website || data.elapsed < MIN_FILL_MS) return reply(200);
  const wrong = validateMailInquiry(data);
  if (wrong.length) return reply(422, wrong.join(','));
  const address = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (!allow(address)) return reply(429, 'limit');

  const name = oneLine(data.name), reach = oneLine(data.reach);
  try {
    await createTransport({ host, port: 465, secure: true, auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12_000 }).sendMail({
      from: { name: 'Website silvandigital.ch', address: user },
      to,
      replyTo: isEmail(reach) ? { name, address: reach } : undefined,
      subject: `${data.subject || 'Anfrage'} · ${name}`,
      text: `${data.message.trim()}\n\n---\nName: ${name}\nErreichbar: ${reach}\nGesendet über das Formular auf silvandigital.ch`,
    });
    return reply(200);
  } catch (error) {
    // No personal data in the log, only the technical cause.
    console.error('Enquiry mail failed:', (error as { code?: string }).code ?? 'unknown');
    return reply(502, 'mail');
  }
}
