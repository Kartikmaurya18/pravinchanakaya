import type { ComponentType } from 'react';
import type { ProductKey } from './config/prices';
import type { Lang } from './i18n';
import { About } from './pages/About';
import { BoundaryWall } from './pages/BoundaryWall';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { IndustrialWall } from './pages/IndustrialWall';
import { NotFound } from './pages/NotFound';
import { PrecastRoom } from './pages/PrecastRoom';
import { Price } from './pages/Price';
import { Privacy } from './pages/Privacy';

export interface Page {
  /** Always starts and ends with a slash. */
  path: string;
  lang: Lang;
  title: string;
  description: string;
  /** Date the page's content last changed, for the sitemap. Update it when you edit the page. */
  updated: string;
  /** Name in the breadcrumb. Left out on the homepages. */
  crumb?: string;
  /** The same page in the other language. */
  alternate?: string;
  /** Set on product pages, for the Product schema. */
  product?: { key: ProductKey; photoName: string };
  Component: ComponentType;
}

export const pages: Page[] = [
  {
    path: '/',
    lang: 'en',
    updated: '2026-12-18',
    title: 'Precast RCC Boundary Walls in Varanasi | Chanakya Cement Products',
    description:
      'Chanakya Cement Products makes precast RCC boundary walls near Varanasi and fits them on your plot. Send the length and height on WhatsApp to get a price.',
    alternate: '/hi/',
    Component: Home
  },
  {
    path: '/hi/',
    lang: 'hi',
    updated: '2026-12-18',
    title: 'रेडीमेड बाउंड्री वॉल, वाराणसी | Chanakya Cement Products',
    description:
      'वाराणसी में बनी रेडीमेड आरसीसी बाउंड्री वॉल, आपके प्लॉट पर लगाकर। लंबाई और ऊँचाई WhatsApp पर भेजिए और रेट पूछिए।',
    alternate: '/',
    Component: Home
  },
  {
    path: '/products/precast-boundary-wall/',
    lang: 'en',
    updated: '2026-12-18',
    title: 'Precast RCC Boundary Wall | Chanakya Cement Products, Varanasi',
    description:
      'How a precast RCC boundary wall is built, where it is used, and what we need to give you a price. Also called a compound wall or readymade boundary wall.',
    crumb: 'Precast boundary wall',
    product: { key: 'boundary-wall', photoName: 'img3' },
    Component: BoundaryWall
  },
  {
    path: '/products/industrial-wall/',
    lang: 'en',
    updated: '2026-12-17',
    title: 'Precast Boundary Walls for Factories | Chanakya Cement Products',
    description:
      'Long precast RCC boundary walls for factories, warehouses, schools and plotting schemes near Varanasi. What to send us and what to ask for in a quotation.',
    crumb: 'Industrial wall',
    product: { key: 'industrial-wall', photoName: 'img9' },
    Component: IndustrialWall
  },
  {
    path: '/products/precast-room/',
    lang: 'en',
    updated: '2026-12-17',
    title: 'Precast Rooms for Guards and Storage | Chanakya Cement Products',
    description:
      'Precast rooms for guards, storage, site offices and workers. See what changes the price of a precast room, and send us your size on WhatsApp.',
    crumb: 'Precast rooms',
    product: { key: 'room-units', photoName: 'img10' },
    Component: PrecastRoom
  },
  {
    path: '/boundary-wall-price/',
    lang: 'en',
    updated: '2026-12-18',
    title: 'Boundary Wall Price: ₹120 per sq ft | Chanakya Cement Products',
    description:
      'Readymade boundary wall at ₹120 per sq ft, from 5 to 8 ft high. Work out the price of your wall, see what is extra, and get the final price on WhatsApp.',
    crumb: 'Boundary wall price',
    alternate: '/hi/boundary-wall-price/',
    Component: Price
  },
  {
    path: '/hi/boundary-wall-price/',
    lang: 'hi',
    updated: '2026-12-18',
    title: 'रेडीमेड बाउंड्री वॉल रेट: ₹120 प्रति वर्ग फीट | Chanakya Cement',
    description:
      'रेडीमेड बाउंड्री वॉल ₹120 प्रति वर्ग फीट, 5 से 8 फीट ऊँचाई तक। अपनी दीवार का दाम निकालिए, जानिए क्या अलग लगता है, और WhatsApp पर पक्का दाम लीजिए।',
    crumb: 'बाउंड्री वॉल का रेट',
    alternate: '/boundary-wall-price/',
    Component: Price
  },
  {
    path: '/about/',
    lang: 'en',
    updated: '2026-12-17',
    title: 'About Chanakya Cement Products | Precast Walls near Varanasi',
    description:
      'Chanakya Cement Products casts RCC posts and panels near Varanasi, delivers them and fits the wall. We are a wall maker, not a brand of cement.',
    crumb: 'About',
    Component: About
  },
  {
    path: '/contact/',
    lang: 'en',
    updated: '2026-12-17',
    title: 'Contact Chanakya Cement Products | Phone and WhatsApp',
    description:
      'Call or WhatsApp Chanakya Cement Products on 91515 77755 for a boundary wall price. Phone numbers, email, address and a message form.',
    crumb: 'Contact',
    Component: Contact
  },
  {
    path: '/privacy/',
    lang: 'en',
    updated: '2026-12-17',
    title: 'Privacy | Chanakya Cement Products',
    description:
      'What the Chanakya Cement Products website collects when you send a form, call or use WhatsApp, why it is needed, and how to have it removed.',
    crumb: 'Privacy',
    Component: Privacy
  }
];

/** Saved as 404.html, which Vercel shows for any address that does not exist. */
export const notFoundPage: Page = {
  path: '/404.html',
  lang: 'en',
  updated: '2026-12-17',
  title: 'Page not found | Chanakya Cement Products',
  description: 'This page does not exist. Call or WhatsApp Chanakya Cement Products on 91515 77755.',
  Component: NotFound
};

export const findPage = (pathname: string) => {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return pages.find((page) => page.path === path) ?? notFoundPage;
};
