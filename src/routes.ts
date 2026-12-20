import type { ComponentType } from 'react';
import { PHONE_MAIN } from './config/contact';
import { formatRupees, GST_LABEL, HIGHEST_AT_RATE, LOWEST_WALL, ProductKey, TALL_WALL, WALL_RATE } from './config/prices';
import { localPath, type Lang } from './i18n';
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

interface PageText {
  title: string;
  description: string;
  crumb?: string;
}

/**
 * Each page once, with its text in both languages. It is published twice:
 * in Hindi at `path`, and in English at /en/ followed by `path`.
 */
interface PageEntry {
  /** The Hindi address, which is the plain one. */
  path: string;
  updated: string;
  product?: Page['product'];
  Component: ComponentType;
  // HINDI COPY: needs review by a native speaker before launch (see OWNER-TODO.md).
  hi: PageText;
  en: PageText;
}

const rate = formatRupees(WALL_RATE);
const tallRate = formatRupees(TALL_WALL.rate);

const entries: PageEntry[] = [
  {
    path: '/',
    updated: '2026-12-20',
    Component: Home,
    hi: {
      title: 'Chanakya Cement | RCC Precast',
      description:
        'वाराणसी में बनी रेडीमेड आरसीसी बाउंड्री वॉल, आपके प्लॉट पर लगाकर। लंबाई और ऊँचाई WhatsApp पर भेजिए और रेट पूछिए।'
    },
    en: {
      title: 'Chanakya Cement | RCC Precast',
      description:
        'Chanakya Cement Products makes precast RCC boundary walls near Varanasi and fits them on your plot. Send the length and height on WhatsApp to get a price.'
    }
  },
  {
    path: '/products/precast-boundary-wall/',
    updated: '2026-12-20',
    product: { key: 'boundary-wall', photoName: 'img3' },
    Component: BoundaryWall,
    hi: {
      title: 'प्रीकास्ट आरसीसी बाउंड्री वॉल | Chanakya Cement Products, वाराणसी',
      description:
        'प्रीकास्ट आरसीसी बाउंड्री वॉल कैसे बनती है, कहाँ लगती है, और रेट बताने के लिए हमें क्या चाहिए। इसे कंपाउंड वॉल या रेडीमेड बाउंड्री वॉल भी कहते हैं।',
      crumb: 'प्रीकास्ट बाउंड्री वॉल'
    },
    en: {
      title: 'Precast RCC Boundary Wall | Chanakya Cement Products, Varanasi',
      description:
        'How a precast RCC boundary wall is built, where it is used, and what we need to give you a price. Also called a compound wall or readymade boundary wall.',
      crumb: 'Precast boundary wall'
    }
  },
  {
    path: '/products/industrial-wall/',
    updated: '2026-12-20',
    product: { key: 'industrial-wall', photoName: 'img9' },
    Component: IndustrialWall,
    hi: {
      title: 'फैक्ट्री के लिए प्रीकास्ट बाउंड्री वॉल | Chanakya Cement Products',
      description:
        'वाराणसी के पास फैक्ट्री, गोदाम, स्कूल और प्लॉटिंग के लिए लंबी प्रीकास्ट आरसीसी दीवार। हमें क्या भेजें और कोटेशन में क्या पूछें।',
      crumb: 'फैक्ट्री और सुरक्षा वॉल'
    },
    en: {
      title: 'Precast Boundary Walls for Factories | Chanakya Cement Products',
      description:
        'Long precast RCC boundary walls for factories, warehouses, schools and plotting schemes near Varanasi. What to send us and what to ask for in a quotation.',
      crumb: 'Industrial wall'
    }
  },
  {
    path: '/products/precast-room/',
    updated: '2026-12-20',
    product: { key: 'room-units', photoName: 'img10' },
    Component: PrecastRoom,
    hi: {
      title: 'गार्ड रूम और स्टोर के लिए प्रीकास्ट कमरे | Chanakya Cement Products',
      description:
        'गार्ड, स्टोर, साइट ऑफ़िस और मज़दूरों के लिए प्रीकास्ट कमरे। जानिए कमरे का रेट किन बातों से बदलता है, और अपना साइज़ WhatsApp पर भेजिए।',
      crumb: 'प्रीकास्ट कमरे'
    },
    en: {
      title: 'Precast Rooms for Guards and Storage | Chanakya Cement Products',
      description:
        'Precast rooms for guards, storage, site offices and workers. See what changes the price of a precast room, and send us your size on WhatsApp.',
      crumb: 'Precast rooms'
    }
  },
  {
    path: '/boundary-wall-price/',
    updated: '2026-12-20',
    Component: Price,
    hi: {
      title: `RCC Precast वॉल रेट: ${rate} प्रति वर्ग फीट + GST | Chanakya Cement`,
      description:
        `रेडीमेड बाउंड्री वॉल ${rate} प्रति वर्ग फीट + ${GST_LABEL}, ${LOWEST_WALL} से ${HIGHEST_AT_RATE} फीट ऊँचाई तक, ${TALL_WALL.height} फीट पर ${tallRate}। GST जोड़कर अपनी दीवार का दाम निकालिए, और WhatsApp पर पक्का दाम लीजिए।`,
      crumb: 'बाउंड्री वॉल का रेट'
    },
    en: {
      title: `RCC Precast Wall Price: ${rate} per sq ft + GST | Chanakya Cement`,
      description:
        `Readymade boundary wall at ${rate} per sq ft + ${GST_LABEL}, from ${LOWEST_WALL} to ${HIGHEST_AT_RATE} ft high, ${tallRate} at ${TALL_WALL.height} ft. Work out your price with GST, and get the final price on WhatsApp.`,
      crumb: 'Boundary wall price'
    }
  },
  {
    path: '/about/',
    updated: '2026-12-20',
    Component: About,
    hi: {
      title: 'Chanakya Cement Products के बारे में | वाराणसी में प्रीकास्ट दीवार',
      description:
        'Chanakya Cement Products वाराणसी के पास आरसीसी खंभे और पैनल ढालता है, उन्हें पहुँचाता है और दीवार खड़ी करता है। हम दीवार बनाते हैं, सीमेंट नहीं बेचते।',
      crumb: 'हमारे बारे में'
    },
    en: {
      title: 'About Chanakya Cement Products | Precast Walls near Varanasi',
      description:
        'Chanakya Cement Products casts RCC posts and panels near Varanasi, delivers them and fits the wall. We are a wall maker, not a brand of cement.',
      crumb: 'About'
    }
  },
  {
    path: '/contact/',
    updated: '2026-12-20',
    Component: Contact,
    hi: {
      title: 'Chanakya Cement Products से संपर्क | फ़ोन और WhatsApp',
      description:
        `बाउंड्री वॉल का रेट जानने के लिए Chanakya Cement Products को ${PHONE_MAIN.label} पर कॉल कीजिए, या WhatsApp कीजिए। फ़ोन नंबर, ईमेल, पता और मैसेज फ़ॉर्म।`,
      crumb: 'संपर्क'
    },
    en: {
      title: 'Contact Chanakya Cement Products | Phone and WhatsApp',
      description:
        `Call Chanakya Cement Products on ${PHONE_MAIN.label}, or ask on WhatsApp, for a boundary wall price. Phone numbers, email, address and a message form.`,
      crumb: 'Contact'
    }
  },
  {
    path: '/privacy/',
    updated: '2026-12-19',
    Component: Privacy,
    hi: {
      title: 'प्राइवेसी | Chanakya Cement Products',
      description:
        'फ़ॉर्म भेजने, कॉल करने या WhatsApp करने पर Chanakya Cement Products की वेबसाइट क्या जानकारी लेती है, क्यों, और उसे कैसे हटवाएँ।',
      crumb: 'प्राइवेसी'
    },
    en: {
      title: 'Privacy | Chanakya Cement Products',
      description:
        'What the Chanakya Cement Products website collects when you send a form, call or use WhatsApp, why it is needed, and how to have it removed.',
      crumb: 'Privacy'
    }
  }
];

const other = (lang: Lang): Lang => (lang === 'hi' ? 'en' : 'hi');

export const pages: Page[] = entries.flatMap(({ path, hi, en, ...shared }) =>
  (['hi', 'en'] as const).map((lang) => ({
    ...shared,
    ...(lang === 'hi' ? hi : en),
    lang,
    path: localPath(lang, path),
    alternate: localPath(other(lang), path)
  }))
);

/** Saved as 404.html, which Vercel shows for any address that does not exist. It is in both languages. */
export const notFoundPage: Page = {
  path: '/404.html',
  lang: 'hi',
  updated: '2026-12-19',
  title: 'पेज नहीं मिला | Page not found | Chanakya Cement Products',
  description: `This page does not exist. Call Chanakya Cement Products on ${PHONE_MAIN.label}, or ask on WhatsApp.`,
  Component: NotFound
};

export const findPage = (pathname: string) => {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return pages.find((page) => page.path === path) ?? notFoundPage;
};
