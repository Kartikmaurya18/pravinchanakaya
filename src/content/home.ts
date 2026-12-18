// Homepage text and photos.
import type { ProductKey } from '../config/prices';

const en = {
  heading: 'Strong boundary walls, made in Varanasi and fitted on your plot',
  intro:
    'Precast RCC boundary walls for homes, farms, schools and factories. Tell us the length and height, and get a price on WhatsApp.',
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
  compareHeading: 'Precast wall or brick wall?',
  comparePrecast: 'Precast wall',
  compareBrick: 'Brick wall',
  compare: [
    ['Where it is made', 'Panels are cast at a yard and brought to you', 'Built on your plot, brick by brick'],
    ['Work on your plot', 'Set the posts, then slide in the panels', 'Masonry, then plaster if you want it, with time to cure'],
    ['Taking it down later', 'Panels can often be lifted out and used again', 'It has to be broken'],
    ['When it suits', 'Long, straight runs that must go up quickly', 'Short or unusual shapes, or when you want a plastered finish']
  ],
  faqHeading: 'Questions people ask',
  faq: [
    {
      q: 'How much does a boundary wall cost?',
      a: 'Our listed rate is ₹120 per square foot of wall, from 5 to 8 ft high. A wall 130 ft long and 6 ft high is 780 sq ft, about ₹93,600. Freight, the gate and weak ground are extra, so take the final price in writing.'
    },
    {
      q: 'Do you fit the wall too?',
      a: 'Yes. We deliver the posts and panels and our team puts the wall up.'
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
  ]
};

export type HomeContent = typeof en;

// HINDI COPY: needs review by a native speaker before launch (see OWNER-TODO.md).
const hi: HomeContent = {
  heading: 'वाराणसी में बनी मज़बूत बाउंड्री वॉल, आपके प्लॉट पर लगाकर',
  intro:
    'घर, खेत, स्कूल और फैक्ट्री के लिए रेडीमेड आरसीसी बाउंड्री वॉल। लंबाई और ऊँचाई बताइए, रेट WhatsApp पर मिल जाएगा।',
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
  compareHeading: 'प्रीकास्ट दीवार या ईंट की दीवार?',
  comparePrecast: 'प्रीकास्ट दीवार',
  compareBrick: 'ईंट की दीवार',
  compare: [
    ['कहाँ बनती है', 'पैनल यार्ड में बनकर आपके पास आते हैं', 'आपके प्लॉट पर एक-एक ईंट जोड़कर'],
    ['प्लॉट पर काम', 'खंभे खड़े करना, फिर पैनल बैठाना', 'चिनाई, चाहें तो प्लास्टर, और तराई का समय'],
    ['बाद में हटानी हो', 'पैनल अक्सर निकालकर दोबारा लग जाते हैं', 'तोड़नी पड़ती है'],
    ['कब ठीक रहती है', 'लंबी, सीधी दीवार जो जल्दी खड़ी करनी हो', 'छोटी या टेढ़ी जगह, या जब प्लास्टर वाली दीवार चाहिए']
  ],
  faqHeading: 'लोग यह पूछते हैं',
  faq: [
    {
      q: 'बाउंड्री वॉल बनाने में कितना खर्च आएगा?',
      a: 'हमारा दर्ज रेट ₹120 प्रति वर्ग फीट है, 5 से 8 फीट ऊँचाई तक। 130 फीट लंबी और 6 फीट ऊँची दीवार 780 वर्ग फीट की हुई, यानी करीब ₹93,600। भाड़ा, गेट और कमज़ोर ज़मीन का ख़र्च अलग है, इसलिए पक्का दाम लिखित में लीजिए।'
    },
    {
      q: 'क्या दीवार आप ही लगाते हैं?',
      a: 'हाँ। खंभे और पैनल हम पहुँचाते हैं और हमारी टीम दीवार खड़ी करती है।'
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
