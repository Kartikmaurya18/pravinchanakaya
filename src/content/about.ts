// About page text.
import type { ProductKey } from '../config/prices';

type Icon = 'cast' | 'deliver' | 'fit' | 'see' | 'measure' | 'visit' | 'paper';

const en = {
  heading: 'About Chanakya Cement Products',
  intro: 'We make precast RCC boundary walls near Varanasi, and we fit them. We are a wall maker, not a brand of cement.',
  heroAlt: 'Chanakya Cement Products sign made from precast wall panels',
  whatHeading: 'What we do',
  whatIntro: 'The wall is made before it reaches you. Three jobs, from our yard to your plot:',
  work: [
    { icon: 'cast', title: 'We cast', text: 'Posts and panels are made at our yard, not on your plot.' },
    { icon: 'deliver', title: 'We deliver', text: 'They reach your plot by truck, ready to fit.' },
    { icon: 'fit', title: 'We fit', text: 'The posts stand in a footing, and the panels slide in between them.' }
  ] as { icon: Icon; title: string; text: string }[],
  makeHeading: 'What we make',
  make: [
    { key: 'boundary-wall', photo: 'img3', text: 'For plots, houses and farms', alt: 'Precast boundary wall beside a field' },
    { key: 'industrial-wall', photo: 'img9', text: 'For factories, schools and large sites', alt: 'Long precast wall around a large open ground' },
    { key: 'room-units', photo: 'img10', text: 'For guards, storage and site offices', alt: 'Row of precast rooms with doors and windows' }
  ] as { key: ProductKey; photo: string; text: string; alt: string }[],
  seeMore: 'See details',
  checkHeading: 'What to check before you order',
  checkIntro: 'Do this with any supplier, not only with us.',
  checks: [
    { icon: 'see', title: 'See the panels', text: 'Ask to see real posts and panels before you pay anything.' },
    { icon: 'measure', title: 'Check thickness and steel', text: 'Ask how thick the panels are, and what steel is inside them.' },
    { icon: 'visit', title: 'Look at a finished wall', text: 'Ask where you can see a wall that is already standing near you.' },
    { icon: 'paper', title: 'Get the price in writing', text: 'Check whether transport, fitting and GST are included in it.' }
  ] as { icon: Icon; title: string; text: string }[],
  visitHeading: 'Before you visit',
  visitText: 'Please call before you come to the yard.',
  address: 'Address',
  hours: 'Hours',
  allContact: 'All contact details'
};

// HINDI COPY: needs review by a native speaker before launch (see OWNER-TODO.md).
const hi: typeof en = {
  heading: 'Chanakya Cement Products के बारे में',
  intro: 'हम वाराणसी के पास प्रीकास्ट आरसीसी बाउंड्री वॉल बनाते हैं, और उसे लगाते भी हैं। हम दीवार बनाने वाले हैं, सीमेंट का ब्रांड नहीं।',
  heroAlt: 'प्रीकास्ट पैनलों से बना Chanakya Cement Products का बोर्ड',
  whatHeading: 'हम क्या करते हैं',
  whatIntro: 'दीवार आपके पास पहुँचने से पहले ही बन जाती है। हमारे यार्ड से आपके प्लॉट तक, तीन काम:',
  work: [
    { icon: 'cast', title: 'हम ढालते हैं', text: 'खंभे और पैनल हमारे यार्ड में बनते हैं, आपके प्लॉट पर नहीं।' },
    { icon: 'deliver', title: 'हम पहुँचाते हैं', text: 'ये ट्रक से आपके प्लॉट तक पहुँचते हैं, लगाने के लिए तैयार।' },
    { icon: 'fit', title: 'हम लगाते हैं', text: 'खंभे नींव में खड़े होते हैं, और पैनल उनके बीच सरकाए जाते हैं।' }
  ],
  makeHeading: 'हम क्या बनाते हैं',
  make: [
    { key: 'boundary-wall', photo: 'img3', text: 'प्लॉट, घर और खेत के लिए', alt: 'खेत के किनारे लगी प्रीकास्ट बाउंड्री वॉल' },
    { key: 'industrial-wall', photo: 'img9', text: 'फैक्ट्री, स्कूल और बड़ी जगहों के लिए', alt: 'बड़े खुले मैदान के चारों ओर लंबी प्रीकास्ट दीवार' },
    { key: 'room-units', photo: 'img10', text: 'गार्ड, स्टोर और साइट ऑफ़िस के लिए', alt: 'दरवाज़ों और खिड़कियों वाले प्रीकास्ट कमरों की कतार' }
  ],
  seeMore: 'पूरी जानकारी',
  checkHeading: 'ऑर्डर से पहले क्या देखें',
  checkIntro: 'यह हर सप्लायर के साथ कीजिए, सिर्फ़ हमारे साथ नहीं।',
  checks: [
    { icon: 'see', title: 'पैनल देखिए', text: 'कोई भी पैसा देने से पहले असली खंभे और पैनल दिखाने को कहिए।' },
    { icon: 'measure', title: 'मोटाई और सरिया जाँचिए', text: 'पूछिए कि पैनल कितने मोटे हैं, और उनके अंदर कौन सा सरिया है।' },
    { icon: 'visit', title: 'बनी हुई दीवार देखिए', text: 'पूछिए कि आपके आसपास कहाँ ऐसी दीवार खड़ी है जिसे आप देख सकें।' },
    { icon: 'paper', title: 'रेट लिखित में लीजिए', text: 'देखिए कि भाड़ा, फिटिंग और GST उसमें जुड़े हैं या नहीं।' }
  ],
  visitHeading: 'आने से पहले',
  visitText: 'यार्ड पर आने से पहले एक बार कॉल कर लीजिए।',
  address: 'पता',
  hours: 'समय',
  allContact: 'संपर्क की पूरी जानकारी'
};

export const about = { en, hi };
