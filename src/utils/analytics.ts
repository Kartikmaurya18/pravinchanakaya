// Google Analytics 4. Off unless VITE_GA_ID is set when the site is built.
// Never pass names, phone numbers, emails or message text to track().
type EventName = 'whatsapp_click' | 'call_click' | 'price_calculated' | 'quote_request';
type EventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const GA_ID: string | undefined = import.meta.env.VITE_GA_ID;
export const analyticsEnabled = import.meta.env.PROD && !!GA_ID && GA_ID !== 'G-XXXXXXXXXX';

// gtag.js only reads entries that are real `arguments` objects, not arrays
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments);
}

export function track(event: EventName, params: EventParams = {}) {
  if (analyticsEnabled) gtag('event', event, params);
}

/** Loads GA4 and records taps on every phone and WhatsApp link on the page. */
export function initAnalytics() {
  if (!analyticsEnabled) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
  gtag('js', new Date());
  gtag('config', GA_ID);

  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest?.('a');
    if (!link) return;
    const params = {
      location: link.closest('[data-track]')?.getAttribute('data-track') ?? 'other',
      product: link.dataset.product ?? 'none'
    };
    if (link.href.startsWith('tel:')) track('call_click', params);
    if (link.href.startsWith('https://wa.me/')) track('whatsapp_click', params);
  });
}
