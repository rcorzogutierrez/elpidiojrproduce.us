/**
 * Google Analytics 4 for the public site. Base.astro loads gtag.js (async, only in the production
 * build) and measures the WhatsApp, phone and email links; the quote and photo zoom call `track`.
 * Events to look for in Analytics → Reports → Engagement → Events (or Realtime):
 * whatsapp_click, phone_click, email_click, add_to_quote, quote_sent, photo_zoom.
 */

/** Measurement ID of the site's Analytics property. Change it here if the property changes. */
export const GA_ID = 'G-ZV7ETRYV4C';

type Gtag = (command: 'event', name: string, params?: Record<string, string | number>) => void;

/** Sends one event to Analytics. Does nothing in `astro dev` or if gtag.js was blocked. */
export function track(name: string, params: Record<string, string | number> = {}): void {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === 'function') gtag('event', name, params);
}
