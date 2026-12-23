/** Read at build time by server components: without mailbox access the form offers WhatsApp and e-mail only. */
export const mailEnabled = Boolean(process.env.SMTP_USER && process.env.SMTP_PASSWORD);
