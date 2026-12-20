// Structured data for Google. Confirmed facts only, and never a rating of our own business.
import { BUSINESS_NAME, CONFIRMED_ADDRESS, SITE_URL } from './config/business';
import { PHONE_MAIN, PHONE_SECOND } from './config/contact';
import { photo } from './config/photos';
import { products, PricedProduct } from './config/prices';
import { strings } from './content/strings';
import type { Page } from './routes';

const BUSINESS_ID = `${SITE_URL}/#business`;

const business = {
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,
  name: BUSINESS_NAME,
  url: `${SITE_URL}/`,
  telephone: [PHONE_MAIN, PHONE_SECOND].map(({ href }) => href.replace('tel:', '')),
  address: { '@type': 'PostalAddress', ...CONFIRMED_ADDRESS, addressCountry: 'IN' }
};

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
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: item.price,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          price: item.price,
          // The rate on the site is without GST
          valueAddedTaxIncluded: false,
          unitText: item.unit
        },
        seller: { '@id': BUSINESS_ID }
      }
    })
  };
}

export function renderSchema(page: Page): string {
  const graph = [business, ...(page.crumb ? [breadcrumb(page)] : []), ...(page.product ? [product(page)] : [])];
  // "<" is escaped so that text can never close the script tag
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}
