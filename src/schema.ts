// Structured data for Google. Confirmed facts only, and never a rating of our own business.
import { BUSINESS_NAME, CONFIRMED_ADDRESS, SITE_URL } from './config/business';
import { phonesOn } from './config/contact';
import { photo } from './config/photos';
import { HIGHEST_AT_RATE, LOWEST_WALL, PricedProduct, products, TALL_WALL } from './config/prices';
import { strings } from './content/strings';
import type { Page } from './routes';

const BUSINESS_ID = `${SITE_URL}/#business`;

const business = (page: Page) => ({
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,
  name: BUSINESS_NAME,
  url: `${SITE_URL}/`,
  telephone: phonesOn(page.path === strings[page.lang].homeHref).map(({ href }) => href.replace('tel:', '')),
  address: { '@type': 'PostalAddress', ...CONFIRMED_ADDRESS, addressCountry: 'IN' }
});

function breadcrumb(page: Page) {
  const t = strings[page.lang];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.home, item: SITE_URL + t.homeHref },
      { '@type': 'ListItem', position: 2, name: page.crumb, item: SITE_URL + page.path }
    ]
  };
}

/** A price for Google. The rate on the site is without GST. */
const offer = (price: number, unit: PricedProduct['unit'], name?: string) => ({
  '@type': 'Offer',
  name,
  priceCurrency: 'INR',
  price,
  priceSpecification: {
    '@type': 'UnitPriceSpecification',
    priceCurrency: 'INR',
    price,
    valueAddedTaxIncluded: false,
    unitText: unit
  },
  seller: { '@id': BUSINESS_ID }
});

function product(page: Page) {
  const { key, photoName } = page.product!;
  const item: PricedProduct = products[key];
  return {
    '@type': 'Product',
    name: item.name[page.lang],
    description: page.description,
    image: SITE_URL + photo(photoName).src,
    url: SITE_URL + page.path,
    brand: { '@type': 'Brand', name: BUSINESS_NAME },
    // Added by itself once the price is confirmed in config/prices.ts
    ...(item.price !== null && {
      offers:
        key === 'boundary-wall'
          ? [
              offer(item.price, item.unit, `${LOWEST_WALL} to ${HIGHEST_AT_RATE} ft high`),
              offer(TALL_WALL.rate, item.unit, `${TALL_WALL.height} ft high`)
            ]
          : offer(item.price, item.unit)
    })
  };
}

export function renderSchema(page: Page): string {
  const graph = [business(page), ...(page.crumb ? [breadcrumb(page)] : []), ...(page.product ? [product(page)] : [])];
  // "<" is escaped so that text can never close the script tag
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}
