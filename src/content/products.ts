// Text of the three product pages. A sentence with a link in it is split into
// [before the link, the link, after the link]. Icons are named from components/icons.ts.
import type { IconItem } from '../components/IconCards';

type Linked = [string, string, string];
type Photo = { name: string; alt: string; caption: string };
type Step = IconItem & { text: string };
/** A link at the top of the page to one of its sections, by the section's id. */
type Jump = { id: string; label: string };

const en = {
  boundaryWall: {
    heading: 'Precast RCC boundary wall',
    jumps: [
      { id: 'how', label: 'How it is built' },
      { id: 'where', label: 'Where it is used' },
      { id: 'compare', label: 'Precast or brick' },
      { id: 'photos', label: 'Photos' },
      { id: 'daam', label: 'Price' }
    ] as Jump[],
    intro:
      'Concrete posts and panels, made at our yard near Varanasi and fitted on your plot. Some people call it a compound wall or a readymade boundary wall. It is the same wall.',
    heroAlt: 'Precast boundary wall running along a green field',
    howHeading: 'How the wall is built',
    howLead: 'RCC means concrete with steel inside it. The wall goes up in three parts.',
    howSteps: [
      { icon: 'footing', title: 'Footing', text: 'A footing is made in the ground for each post.' },
      { icon: 'posts', title: 'Posts', text: 'The posts stand straight in the footing, with grooves down their sides.' },
      { icon: 'panels', title: 'Panels', text: 'The panels slide into the grooves, one on top of another, until the wall reaches the height you want.' }
    ] as Step[],
    howText:
      'The posts and panels are already cast when they reach you. Most of the work on your plot is the footing, setting the posts straight, and placing the panels.',
    whereHeading: 'Where people use it',
    where: [
      { icon: 'plot', title: 'Around a new plot, to mark and protect the boundary' },
      { icon: 'house', title: 'Around houses and farmhouses' },
      { icon: 'farm', title: 'Around farms and orchards' },
      { icon: 'school', title: 'Around schools, godowns and other open ground' }
    ] as IconItem[],
    factory: ['For a factory or another large site, see the ', 'industrial wall page', '.'] as Linked,
    compareHeading: 'Precast wall or brick wall?',
    comparePrecast: 'Precast wall',
    compareBrick: 'Brick wall',
    compare: [
      ['Where it is made', 'Panels are cast at a yard and brought to you', 'Built on your plot, brick by brick'],
      ['Work on your plot', 'Set the posts, then slide in the panels', 'Masonry, then plaster if you want it, with time to cure'],
      ['Taking it down later', 'Panels can often be lifted out and used again', 'It has to be broken'],
      ['When it suits', 'Long, straight runs that must go up quickly', 'Short or unusual shapes, or when you want a plastered finish']
    ],
    photosHeading: 'Photos',
    photos: [
      { name: 'img8', alt: 'Precast wall panels with a wave-shaped top', caption: 'Panels with a wave-shaped top' },
      { name: 'img12', alt: 'Precast posts standing in a brick footing', caption: 'Posts set in a brick footing' },
      { name: 'img4', alt: 'Precast boundary wall turning a corner', caption: 'Wall turning a corner' }
    ] as Photo[],
    needHeading: 'What we need to give you a price',
    need: [
      'Total length of the wall in feet',
      'Height you want',
      'Village or district',
      'How many gates, and how wide',
      'A photo of the plot, if you have one'
    ],
    length: [
      'Not sure of the length? Add up all the sides of the plot, then take away the gate. The ',
      'price page',
      ' shows how, with an example.'
    ] as Linked,
    beforeHeading: 'Before work starts',
    before: [
      { icon: 'neighbours', title: 'Agree the boundary', text: 'Agree the line with your neighbours, and mark it clearly.' },
      { icon: 'deliver', title: 'Keep a way open', text: 'The truck needs a way to reach the plot.' },
      { icon: 'water', title: 'Tell us about the ground', text: 'Soft ground, or land that fills with water, changes the footing.' }
    ] as Step[]
  },
  industrialWall: {
    heading: 'Precast boundary walls for factories and large sites',
    jumps: [
      { id: 'why', label: 'Why precast' },
      { id: 'send', label: 'What to send' },
      { id: 'ask', label: 'What to ask' },
      { id: 'quote', label: 'Get a price' }
    ] as Jump[],
    intro: 'Long RCC walls for factories, warehouses, schools and plotting schemes, made near Varanasi and fitted on site.',
    heroAlt: 'Long precast wall around a large open ground',
    whyHeading: 'Why precast suits a long wall',
    why: 'A long wall is the same post and panel repeated many times, so two jobs can run side by side.',
    whySteps: [
      { icon: 'cast', title: 'At the yard', text: 'Posts and panels are cast.' },
      { icon: 'footing', title: 'On site, at the same time', text: 'The footing is dug.' }
    ] as Step[],
    sendHeading: 'What to send us',
    send: [
      'A site plan, or the length of each side',
      'The height you need, and anything going on top, such as wire fencing',
      'The number and width of gates',
      'The date by which the wall must be finished',
      'Any tender or BOQ you are working from'
    ],
    askHeading: 'What to ask for in the quotation',
    askIntro: 'Ask every supplier for the same details, so that you can compare them fairly.',
    ask: [
      { icon: 'measure', title: 'Panel thickness, and distance between posts' },
      { icon: 'panels', title: 'Concrete grade, and the steel used' },
      { icon: 'footing', title: 'Footing size for your ground' },
      { icon: 'bill', title: 'Whether transport, unloading, fitting and GST are included' }
    ] as IconItem[]
  },
  precastRoom: {
    heading: 'Precast rooms',
    jumps: [
      { id: 'use', label: 'Uses' },
      { id: 'price', label: 'What changes the price' },
      { id: 'photos', label: 'Photos' },
      { id: 'quote', label: 'Get a price' }
    ] as Jump[],
    intro: 'Rooms built from precast posts and wall panels. Tell us the size you need, and we will give you a price.',
    heroAlt: 'Row of precast rooms with doors and windows',
    useHeading: 'What a precast room can be used for',
    use: [
      { icon: 'guard', title: 'Guard room at a gate' },
      { icon: 'store', title: 'Store room on a farm or work site' },
      { icon: 'office', title: 'Site office' },
      { icon: 'workers', title: 'Rooms for workers' }
    ] as IconItem[],
    priceHeading: 'What changes the price',
    priceIntro: 'There is no single price for a room, because the size and fittings differ each time. These matter most:',
    price: [
      { icon: 'measure', title: 'Length, width and height' },
      { icon: 'doors', title: 'Number of doors and windows' },
      { icon: 'house', title: 'Type of roof' },
      { icon: 'services', title: 'Floor, wiring and plumbing, if you want them' },
      { icon: 'distance', title: 'Distance from our yard' }
    ] as IconItem[],
    priceAfter: 'Ask for a written quotation that says which of these are included.',
    photosHeading: 'Photos',
    photos: [
      { name: 'img2', alt: 'Precast building with a red roof and a precast wall beside it', caption: 'Precast building with a red roof' },
      { name: 'img1', alt: 'Small precast room with a blue roof, a door and a window', caption: 'Small room with a blue roof' }
    ] as Photo[]
  }
};

// HINDI COPY: needs review by a native speaker before launch (see OWNER-TODO.md).
const hi: typeof en = {
  boundaryWall: {
    heading: 'प्रीकास्ट आरसीसी बाउंड्री वॉल',
    jumps: [
      { id: 'how', label: 'कैसे बनती है' },
      { id: 'where', label: 'कहाँ लगती है' },
      { id: 'compare', label: 'प्रीकास्ट या ईंट' },
      { id: 'photos', label: 'फोटो' },
      { id: 'daam', label: 'दाम' }
    ],
    intro:
      'कंक्रीट के खंभे और पैनल, जो वाराणसी के पास हमारे यार्ड में बनते हैं और आपके प्लॉट पर लगाए जाते हैं। कुछ लोग इसे कंपाउंड वॉल या रेडीमेड बाउंड्री वॉल कहते हैं। दीवार वही है।',
    heroAlt: 'हरे खेत के किनारे लगी प्रीकास्ट बाउंड्री वॉल',
    howHeading: 'दीवार कैसे बनती है',
    howLead: 'आरसीसी का मतलब है ऐसा कंक्रीट जिसके अंदर सरिया हो। दीवार तीन हिस्सों में खड़ी होती है।',
    howSteps: [
      { icon: 'footing', title: 'नींव', text: 'हर खंभे के लिए ज़मीन में नींव बनती है।' },
      { icon: 'posts', title: 'खंभे', text: 'खंभे नींव में सीधे खड़े किए जाते हैं। उनके किनारों पर खाँचे होते हैं।' },
      { icon: 'panels', title: 'पैनल', text: 'पैनल खाँचों में एक के ऊपर एक सरकाए जाते हैं, जब तक दीवार आपकी चाही ऊँचाई तक न पहुँच जाए।' }
    ],
    howText:
      'खंभे और पैनल आपके पास पहले से ढले हुए पहुँचते हैं। आपके प्लॉट पर ज़्यादातर काम नींव बनाने, खंभों को सीधा खड़ा करने और पैनल लगाने का होता है।',
    whereHeading: 'लोग इसे कहाँ लगाते हैं',
    where: [
      { icon: 'plot', title: 'नए प्लॉट के चारों ओर, सीमा तय करने और उसे बचाने के लिए' },
      { icon: 'house', title: 'घर और फ़ार्महाउस के चारों ओर' },
      { icon: 'farm', title: 'खेत और बाग़ के चारों ओर' },
      { icon: 'school', title: 'स्कूल, गोदाम और दूसरी खुली ज़मीन के चारों ओर' }
    ],
    factory: ['फैक्ट्री या किसी बड़ी जगह के लिए ', 'फैक्ट्री वॉल का पेज', ' देखिए।'],
    compareHeading: 'प्रीकास्ट दीवार या ईंट की दीवार?',
    comparePrecast: 'प्रीकास्ट दीवार',
    compareBrick: 'ईंट की दीवार',
    compare: [
      ['कहाँ बनती है', 'पैनल यार्ड में बनकर आपके पास आते हैं', 'आपके प्लॉट पर एक-एक ईंट जोड़कर'],
      ['प्लॉट पर काम', 'खंभे खड़े करना, फिर पैनल बैठाना', 'चिनाई, चाहें तो प्लास्टर, और तराई का समय'],
      ['बाद में हटानी हो', 'पैनल अक्सर निकालकर दोबारा लग जाते हैं', 'तोड़नी पड़ती है'],
      ['कब ठीक रहती है', 'लंबी, सीधी दीवार जो जल्दी खड़ी करनी हो', 'छोटी या टेढ़ी जगह, या जब प्लास्टर वाली दीवार चाहिए']
    ],
    photosHeading: 'फोटो',
    photos: [
      { name: 'img8', alt: 'लहरदार ऊपरी किनारे वाले प्रीकास्ट पैनल', caption: 'लहरदार किनारे वाले पैनल' },
      { name: 'img12', alt: 'ईंट की नींव में खड़े प्रीकास्ट खंभे', caption: 'ईंट की नींव में लगे खंभे' },
      { name: 'img4', alt: 'कोने पर मुड़ती प्रीकास्ट बाउंड्री वॉल', caption: 'कोने पर मुड़ती दीवार' }
    ],
    needHeading: 'रेट बताने के लिए हमें क्या चाहिए',
    need: [
      'दीवार की कुल लंबाई, फीट में',
      'कितनी ऊँचाई चाहिए',
      'गाँव या ज़िला',
      'कितने गेट, और कितने चौड़े',
      'प्लॉट की फोटो, अगर आपके पास हो'
    ],
    length: [
      'लंबाई पता नहीं? प्लॉट की सारी तरफ़ें जोड़िए, फिर गेट की चौड़ाई घटा दीजिए। ',
      'रेट वाले पेज',
      ' पर उदाहरण के साथ पूरा तरीका दिया है।'
    ],
    beforeHeading: 'काम शुरू होने से पहले',
    before: [
      { icon: 'neighbours', title: 'सीमा तय कीजिए', text: 'पड़ोसियों के साथ सीमा तय कर लीजिए, और उस पर साफ़ निशान लगा दीजिए।' },
      { icon: 'deliver', title: 'रास्ता खुला रखिए', text: 'ट्रक को प्लॉट तक पहुँचने का रास्ता चाहिए।' },
      { icon: 'water', title: 'ज़मीन के बारे में बताइए', text: 'नरम ज़मीन, या जिसमें पानी भरता हो, उसमें नींव बदल जाती है।' }
    ]
  },
  industrialWall: {
    heading: 'फैक्ट्री और बड़ी जगहों के लिए प्रीकास्ट बाउंड्री वॉल',
    jumps: [
      { id: 'why', label: 'प्रीकास्ट क्यों' },
      { id: 'send', label: 'क्या भेजें' },
      { id: 'ask', label: 'क्या पूछें' },
      { id: 'quote', label: 'रेट पूछिए' }
    ],
    intro: 'फैक्ट्री, गोदाम, स्कूल और प्लॉटिंग के लिए लंबी आरसीसी दीवार, वाराणसी के पास बनी और साइट पर लगाई गई।',
    heroAlt: 'बड़े खुले मैदान के चारों ओर लंबी प्रीकास्ट दीवार',
    whyHeading: 'लंबी दीवार के लिए प्रीकास्ट क्यों ठीक है',
    why: 'लंबी दीवार में एक ही तरह का खंभा और पैनल बार-बार लगता है, इसलिए दो काम साथ-साथ चल सकते हैं।',
    whySteps: [
      { icon: 'cast', title: 'यार्ड में', text: 'खंभे और पैनल ढलते हैं।' },
      { icon: 'footing', title: 'उसी समय साइट पर', text: 'नींव खुदती है।' }
    ],
    sendHeading: 'हमें क्या भेजें',
    send: [
      'साइट का नक्शा, या हर तरफ़ की लंबाई',
      'कितनी ऊँचाई चाहिए, और ऊपर कुछ लगना है तो वह भी, जैसे तार की बाड़',
      'कितने गेट, और कितने चौड़े',
      'दीवार किस तारीख़ तक पूरी चाहिए',
      'कोई टेंडर या BOQ, अगर काम उसी के हिसाब से है'
    ],
    askHeading: 'कोटेशन में क्या पूछें',
    askIntro: 'हर सप्लायर से यही बातें पूछिए, ताकि आप सबकी ठीक से तुलना कर सकें।',
    ask: [
      { icon: 'measure', title: 'पैनल की मोटाई, और खंभों के बीच की दूरी' },
      { icon: 'panels', title: 'कंक्रीट का ग्रेड, और कौन सा सरिया लगा है' },
      { icon: 'footing', title: 'आपकी ज़मीन के लिए नींव का साइज़' },
      { icon: 'bill', title: 'भाड़ा, उतराई, फिटिंग और GST उसमें जुड़े हैं या नहीं' }
    ]
  },
  precastRoom: {
    heading: 'प्रीकास्ट कमरे',
    jumps: [
      { id: 'use', label: 'किस काम आता है' },
      { id: 'price', label: 'रेट किससे बदलता है' },
      { id: 'photos', label: 'फोटो' },
      { id: 'quote', label: 'रेट पूछिए' }
    ],
    intro: 'प्रीकास्ट खंभों और दीवार पैनलों से बने कमरे। आपको जो साइज़ चाहिए वह बताइए, हम आपको रेट बता देंगे।',
    heroAlt: 'दरवाज़ों और खिड़कियों वाले प्रीकास्ट कमरों की कतार',
    useHeading: 'प्रीकास्ट कमरा किस काम आता है',
    use: [
      { icon: 'guard', title: 'गेट पर गार्ड रूम' },
      { icon: 'store', title: 'खेत या साइट पर स्टोर रूम' },
      { icon: 'office', title: 'साइट ऑफ़िस' },
      { icon: 'workers', title: 'मज़दूरों के रहने के कमरे' }
    ],
    priceHeading: 'रेट किन बातों से बदलता है',
    priceIntro: 'कमरे का कोई एक रेट नहीं होता, क्योंकि हर बार साइज़ और सामान अलग होता है। सबसे ज़्यादा फ़र्क इनसे पड़ता है:',
    price: [
      { icon: 'measure', title: 'लंबाई, चौड़ाई और ऊँचाई' },
      { icon: 'doors', title: 'कितने दरवाज़े और खिड़कियाँ' },
      { icon: 'house', title: 'छत किस तरह की है' },
      { icon: 'services', title: 'फ़र्श, बिजली और पानी का काम, अगर चाहिए' },
      { icon: 'distance', title: 'हमारे यार्ड से दूरी' }
    ],
    priceAfter: 'लिखित कोटेशन माँगिए, जिसमें लिखा हो कि इनमें से क्या-क्या शामिल है।',
    photosHeading: 'फोटो',
    photos: [
      { name: 'img2', alt: 'लाल छत वाली प्रीकास्ट इमारत और पास में प्रीकास्ट दीवार', caption: 'लाल छत वाली प्रीकास्ट इमारत' },
      { name: 'img1', alt: 'नीली छत, दरवाज़े और खिड़की वाला छोटा प्रीकास्ट कमरा', caption: 'नीली छत वाला छोटा कमरा' }
    ]
  }
};

export const productText = { en, hi };
