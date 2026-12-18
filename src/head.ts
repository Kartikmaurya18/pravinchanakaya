import { BUSINESS_NAME, SITE_URL } from './config/business';
import { notFoundPage } from './routes';
import type { Page } from './routes';
import { renderSchema } from './schema';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const meta = (name: string, content: string) =>
  `<meta ${name.startsWith('og:') ? 'property' : 'name'}="${name}" content="${escape(content)}" />`;

/** Tells Google that the English and Hindi versions are the same page, and that Hindi is the default. */
function alternateLinks({ path, lang, alternate }: Page): string[] {
  if (!alternate) return [];
  const [en, hi] = lang === 'en' ? [path, alternate] : [alternate, path];
  return [
    ['hi', hi],
    ['en', en],
    ['x-default', hi]
  ].map(([code, target]) => `<link rel="alternate" hreflang="${code}" href="${SITE_URL}${target}" />`);
}

/** Everything in <head> that differs from page to page. */
export function renderHead(page: Page): string {
  if (page === notFoundPage) {
    return `<title>${escape(page.title)}</title>\n    ${meta('robots', 'noindex')}`;
  }

  const url = SITE_URL + page.path;
  return [
    `<title>${escape(page.title)}</title>`,
    meta('description', page.description),
    `<link rel="canonical" href="${url}" />`,
    ...alternateLinks(page),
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
    meta('twitter:card', 'summary_large_image'),
    renderSchema(page)
  ].join('\n    ');
}
