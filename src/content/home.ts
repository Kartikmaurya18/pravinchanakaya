// Homepage text and photos.
import { addGst, formatRupees, GST_LABEL, HIGHEST_AT_RATE, LOWEST_WALL, ProductKey, TALL_WALL, WALL_RATE } from '../config/prices';

/** The wall in the first question: 130 ft long and 6 ft high */
const example = addGst(130 * 6 * WALL_RATE);
const tallRate = formatRupees(TALL_WALL.rate);

const en = {
  heading: 'RCC boundary wall',
  priceUnit: 'per sq ft',
  priceNote: `From ${LOWEST_WALL} to ${HIGHEST_AT_RATE} ft high. A ${TALL_WALL.height} ft wall is ${tallRate} + GST. Freight, the gate and weak ground are extra.`,
  heroAlt: 'Precast boundary wall with a wave-shaped top',
  productsHeading: 'What we make',
  products: {
    'boundary-wall': {
      text: 'Posts and panels for plots, houses and farms. Also called a compound wall or readymade boundary wall.',
      alt: 'Precast boundary wall beside a field'
    },
    'industrial-wall': {
      text: 'Long walls for factories, warehouses, schools and other large sites.',
      alt: 'Long precast wall around a large open ground'
    },
    'room-units': {
      text: 'Rooms built from precast posts and panels, such as a store or guard room.',
      alt: 'Row of precast rooms with doors and windows'
    }
  } as Partial<Record<ProductKey, { text: string; alt: string }>>,
  readMore: 'See details',
  askForPrice: 'Ask for price',
  alsoHeading: 'We also make',
  stepsHeading: 'How it works',
  steps: [
    { title: 'Send the size', text: 'Tell us the length, height and place on WhatsApp or by phone.' },
    { title: 'Get your price', text: 'We look at the site and give you a quotation.' },
    { title: 'We make the panels', text: 'Posts and panels are cast at our yard, not on your plot.' },
    { title: 'We bring and fit them', text: 'Our team delivers the wall and puts it up.' }
  ],
  workPhoto: { name: 'img6', alt: 'Workers lifting a metal frame beside a precast wall' },
  photosHeading: 'Photos',
  photosIntro: 'What precast walls and rooms look like.',
  photos: [
    { name: 'img4', alt: 'Precast boundary wall turning a corner', caption: 'Wall turning a corner' },
    { name: 'img12', alt: 'Precast posts standing in a brick footing', caption: 'Posts set in a brick footing' },
    { name: 'img2', alt: 'Precast building with a red roof and a precast wall beside it', caption: 'Precast building with a red roof' }
  ],
  faqHeading: 'Questions people ask',
  faq: [
    {
      q: 'How much does a boundary wall cost?',
      a: `Our listed rate is ${formatRupees(WALL_RATE)} per square foot of wall + ${GST_LABEL}, from ${LOWEST_WALL} to ${HIGHEST_AT_RATE} ft high. A ${TALL_WALL.height} ft wall is ${tallRate} per square foot + ${GST_LABEL}. A wall 130 ft long and 6 ft high is 780 sq ft. That is ${formatRupees(example.base)} + ${formatRupees(example.gst)} GST = ${formatRupees(example.total)}. Freight, the gate and weak ground are extra, so take the final price in writing.`
    },
    {
      q: 'Do you fit the wall too?',
      a: 'Yes. We deliver the posts and panels and our team puts the wall up.'
    },
    {
      q: 'How is a precast wall different from a brick wall?',
      a: 'The panels are cast at a yard and slid between posts on your plot, instead of building the wall brick by brick on site. Panels can often be lifted out and used again later. A brick wall suits short or unusual shapes, or a plastered finish.',
      more: { label: 'Compare the two in full', path: '/products/precast-boundary-wall/' }
    },
    {
      q: 'Is a compound wall different from a boundary wall?',
      a: 'No. They are two names for the same wall around a plot.'
    },
    {
      q: 'Can you make a size that is not standard?',
      a: 'Yes. Send us the size or a drawing and we will tell you what is possible.'
    },
    {
      q: 'Which places do you serve?',
      a: 'We are near Varanasi and work in Uttar Pradesh and nearby areas. Send us your village or district and we will tell you if we can deliver there.'
    }
  ] as { q: string; a: string; more?: { label: string; path: string } }[]
};

export type HomeContent = typeof en;

// HINDI COPY: needs review by a native speaker before launch (see OWNER-TODO.md).
const hi: HomeContent = {
  heading: 'RCC बाउंड्री वॉल',
  priceUnit: 'प्रति वर्ग फीट',
  priceNote: `${LOWEST_WALL} से ${HIGHEST_AT_RATE} फीट तक यही रेट, ${TALL_WALL.height} फीट पर ${tallRate} + GST। भाड़ा, गेट और कमज़ोर ज़मीन का ख़र्च अलग।`,
  heroAlt: 'लहरदार ऊपरी किनारे वाली प्रीकास्ट दीवार',
  productsHeading: 'हम क्या बनाते हैं',
  products: {
    'boundary-wall': {
      text: 'प्लॉट, घर और खेत के लिए खंभे और पैनल। इसे कंपाउंड वॉल या रेडीमेड बाउंड्री वॉल भी कहते हैं।',
      alt: 'खेत के किनारे प्रीकास्ट बाउंड्री वॉल'
    },
    'industrial-wall': {
      text: 'फैक्ट्री, गोदाम, स्कूल और दूसरी बड़ी जगहों के लिए लंबी दीवार।',
      alt: 'बड़े खुले मैदान के चारों ओर लंबी प्रीकास्ट दीवार'
    },
    'room-units': {
      text: 'प्रीकास्ट खंभों और पैनल से बने कमरे, जैसे स्टोर या गार्ड रूम।',
      alt: 'दरवाज़े और खिड़की वाले प्रीकास्ट कमरे'
    }
  },
  readMore: 'और जानिए',
  askForPrice: 'रेट पूछिए',
  alsoHeading: 'हम यह भी बनाते हैं',
  stepsHeading: 'काम कैसे होता है',
  steps: [
    { title: 'साइज़ भेजिए', text: 'WhatsApp या फ़ोन पर लंबाई, ऊँचाई और जगह बताइए।' },
    { title: 'रेट लीजिए', text: 'हम जगह देखकर आपको कोटेशन देते हैं।' },
    { title: 'हम पैनल बनाते हैं', text: 'खंभे और पैनल हमारे यार्ड में ढलते हैं, आपके प्लॉट पर नहीं।' },
    { title: 'हम लाकर लगाते हैं', text: 'हमारी टीम सामान पहुँचाती है और दीवार खड़ी करती है।' }
  ],
  workPhoto: { name: 'img6', alt: 'प्रीकास्ट दीवार के पास लोहे का फ्रेम उठाते मज़दूर' },
  photosHeading: 'फोटो',
  photosIntro: 'प्रीकास्ट दीवार और कमरे ऐसे दिखते हैं।',
  photos: [
    { name: 'img4', alt: 'कोने पर मुड़ती प्रीकास्ट बाउंड्री वॉल', caption: 'कोने पर मुड़ती दीवार' },
    { name: 'img12', alt: 'ईंट की नींव में खड़े प्रीकास्ट खंभे', caption: 'ईंट की नींव में लगे खंभे' },
    { name: 'img2', alt: 'लाल छत वाली प्रीकास्ट इमारत और पास में प्रीकास्ट दीवार', caption: 'लाल छत वाली प्रीकास्ट इमारत' }
  ],
  faqHeading: 'लोग यह पूछते हैं',
  faq: [
    {
      q: 'बाउंड्री वॉल बनाने में कितना खर्च आएगा?',
      a: `हमारा दर्ज रेट ${formatRupees(WALL_RATE)} प्रति वर्ग फीट + ${GST_LABEL} है, ${LOWEST_WALL} से ${HIGHEST_AT_RATE} फीट ऊँचाई तक। ${TALL_WALL.height} फीट ऊँची दीवार का रेट ${tallRate} प्रति वर्ग फीट + ${GST_LABEL} है। 130 फीट लंबी और 6 फीट ऊँची दीवार 780 वर्ग फीट की हुई, यानी ${formatRupees(example.base)} + ${formatRupees(example.gst)} GST = ${formatRupees(example.total)}। भाड़ा, गेट और कमज़ोर ज़मीन का ख़र्च अलग है, इसलिए पक्का दाम लिखित में लीजिए।`
    },
    {
      q: 'क्या दीवार आप ही लगाते हैं?',
      a: 'हाँ। खंभे और पैनल हम पहुँचाते हैं और हमारी टीम दीवार खड़ी करती है।'
    },
    {
      q: 'प्रीकास्ट दीवार ईंट की दीवार से कैसे अलग है?',
      a: 'पैनल यार्ड में ढलकर आते हैं और आपके प्लॉट पर खंभों के बीच बैठा दिए जाते हैं, ईंट-ईंट जोड़कर दीवार नहीं उठानी पड़ती। पैनल अक्सर बाद में निकालकर दोबारा लग जाते हैं। छोटी या टेढ़ी जगह, या प्लास्टर वाली दीवार के लिए ईंट ठीक रहती है।',
      more: { label: 'पूरी तुलना देखिए', path: '/products/precast-boundary-wall/' }
    },
    {
      q: 'कंपाउंड वॉल और बाउंड्री वॉल में क्या फ़र्क है?',
      a: 'कोई फ़र्क नहीं। प्लॉट के चारों ओर की एक ही दीवार के ये दो नाम हैं।'
    },
    {
      q: 'क्या अलग साइज़ की दीवार बन सकती है?',
      a: 'हाँ। साइज़ या नक्शा भेज दीजिए, हम बता देंगे कि क्या बन सकता है।'
    },
    {
      q: 'आप कहाँ-कहाँ काम करते हैं?',
      a: 'हम वाराणसी के पास हैं और उत्तर प्रदेश और आसपास काम करते हैं। अपना गाँव या ज़िला भेजिए, हम बता देंगे कि वहाँ पहुँचा सकते हैं या नहीं।'
    }
  ]
};

export const home: Record<'en' | 'hi', HomeContent> = { en, hi };
