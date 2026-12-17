import { BUSINESS_NAME, SITE_URL } from './config/business';
import type { Page } from './routes';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const meta = (name: string, content: string) =>
  `<meta ${name.startsWith('og:') ? 'property' : 'name'}="${name}" content="${escape(content)}" />`;

/** Everything in <head> that differs from page to page. */
export function renderHead(page: Page): string {
  const url = SITE_URL + page.path;
  return [
    `<title>${escape(page.title)}</title>`,
    meta('description', page.description),
    `<link rel="canonical" href="${url}" />`,
    meta('og:type', 'website'),
    meta('og:site_name', BUSINESS_NAME),
    meta('og:locale', page.lang === 'hi' ? 'hi_IN' : 'en_IN'),
    meta('og:url', url),
    meta('og:title', page.title),
    meta('og:description', page.description),
    meta('og:image', `${SITE_URL}/images/share.jpg`),
    meta('og:image:width', '1200'),
    meta('og:image:height', '630'),
    meta('og:image:alt', 'Precast RCC boundary wall'),
    meta('twitter:card', 'summary_large_image')
  ].join('\n    ');
}
