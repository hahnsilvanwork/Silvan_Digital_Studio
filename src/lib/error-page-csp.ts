/**
 * Policy for the 404 document, the only page rendered at request time.
 * It has no form, no user data and echoes nothing from the address, so its
 * inline runtime scripts are allowed as such. The previous per-request nonce
 * did not match behind the CDN and left the page without a working menu.
 */
export const errorPageCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://vitals.vercel-insights.com",
  "media-src 'self'",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');
