// Text of the three product pages. A sentence with a link in it is split into
// [before the link, the link, after the link].
type Linked = [string, string, string];
type Photo = { name: string; alt: string; caption: string };

const en = {
  boundaryWall: {
    heading: 'Precast RCC boundary wall',
    intro:
      'Concrete posts and panels, made at our yard near Varanasi and fitted on your plot. Some people call it a compound wall or a readymade boundary wall. It is the same wall.',
    heroAlt: 'Precast boundary wall running along a green field',
    howHeading: 'How the wall is built',
    howLead:
      'RCC means concrete with steel inside it. The posts stand in a footing in the ground. The panels slide into grooves in the posts, one on top of another, until the wall reaches the height you want.',
    howText:
      'The posts and panels are already cast when they reach you. Most of the work on your plot is the footing, setting the posts straight, and placing the panels.',
    whereHeading: 'Where people use it',
    where: [
      'Around a new plot, to mark and protect the boundary',
      'Around houses and farmhouses',
      'Around farms and orchards',
      'Around schools, godowns and other open ground'
    ],
    factory: ['For a factory or another large site, see the ', 'industrial wall page', '.'] as Linked,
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
    before:
      'Agree the boundary line with your neighbours and mark it clearly. Keep a way open for the truck to reach the plot. Tell us if the ground is soft or fills with water, because that changes the footing.'
  },
  industrialWall: {
    heading: 'Precast boundary walls for factories and large sites',
    intro: 'Long RCC walls for factories, warehouses, schools and plotting schemes, made near Varanasi and fitted on site.',
    heroAlt: 'Long precast wall around a large open ground',
    whyHeading: 'Why precast suits a long wall',
    why: 'A long wall is the same post and panel repeated many times. The panels can be cast at the yard while the footing is being dug on site, so the two jobs run side by side.',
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
      'Panel thickness, and distance between posts',
      'Concrete grade, and the steel used',
      'Footing size for your ground',
      'Whether transport, unloading, fitting and GST are included'
    ]
  },
  precastRoom: {
    heading: 'Precast rooms',
    intro: 'Rooms built from precast posts and wall panels. Tell us the size you need, and we will give you a price.',
    heroAlt: 'Row of precast rooms with doors and windows',
    useHeading: 'What a precast room can be used for',
    use: ['Guard room at a gate', 'Store room on a farm or work site', 'Site office', 'Rooms for workers'],
    priceHeading: 'What changes the price',
    priceIntro: 'There is no single price for a room, because the size and fittings differ each time. These matter most:',
    price: [
      'Length, width and height',
      'Number of doors and windows',
      'Type of roof',
      'Floor, wiring and plumbing, if you want them',
      'Distance from our yard'
    ],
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
    intro:
      'कंक्रीट के खंभे और पैनल, जो वाराणसी के पास हमारे यार्ड में बनते हैं और आपके प्लॉट पर लगाए जाते हैं। कुछ लोग इसे कंपाउंड वॉल या रेडीमेड बाउंड्री वॉल कहते हैं। दीवार वही है।',
    heroAlt: 'हरे खेत के किनारे लगी प्रीकास्ट बाउंड्री वॉल',
    howHeading: 'दीवार कैसे बनती है',
    howLead:
      'आरसीसी का मतलब है ऐसा कंक्रीट जिसके अंदर सरिया हो। खंभे ज़मीन में बनी नींव में खड़े होते हैं। पैनल खंभों के खाँचों में एक के ऊपर एक सरकाए जाते हैं, जब तक दीवार आपकी चाही ऊँचाई तक न पहुँच जाए।',
    howText:
      'खंभे और पैनल आपके पास पहले से ढले हुए पहुँचते हैं। आपके प्लॉट पर ज़्यादातर काम नींव बनाने, खंभों को सीधा खड़ा करने और पैनल लगाने का होता है।',
    whereHeading: 'लोग इसे कहाँ लगाते हैं',
    where: [
      'नए प्लॉट के चारों ओर, सीमा तय करने और उसे बचाने के लिए',
      'घर और फ़ार्महाउस के चारों ओर',
      'खेत और बाग़ के चारों ओर',
      'स्कूल, गोदाम और दूसरी खुली ज़मीन के चारों ओर'
    ],
    factory: ['फैक्ट्री या किसी बड़ी जगह के लिए ', 'फैक्ट्री वॉल का पेज', ' देखिए।'],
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
    before:
      'पड़ोसियों के साथ सीमा तय कर लीजिए और उस पर साफ़ निशान लगा दीजिए। ट्रक के प्लॉट तक पहुँचने का रास्ता खुला रखिए। अगर ज़मीन नरम है या उसमें पानी भरता है तो हमें बताइए, क्योंकि इससे नींव बदल जाती है।'
  },
  industrialWall: {
    heading: 'फैक्ट्री और बड़ी जगहों के लिए प्रीकास्ट बाउंड्री वॉल',
    intro: 'फैक्ट्री, गोदाम, स्कूल और प्लॉटिंग के लिए लंबी आरसीसी दीवार, वाराणसी के पास बनी और साइट पर लगाई गई।',
    heroAlt: 'बड़े खुले मैदान के चारों ओर लंबी प्रीकास्ट दीवार',
    whyHeading: 'लंबी दीवार के लिए प्रीकास्ट क्यों ठीक है',
    why: 'लंबी दीवार में एक ही तरह का खंभा और पैनल बार-बार लगता है। जब तक साइट पर नींव खुद रही होती है, तब तक यार्ड में पैनल ढल सकते हैं, इसलिए दोनों काम साथ-साथ चलते हैं।',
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
      'पैनल की मोटाई, और खंभों के बीच की दूरी',
      'कंक्रीट का ग्रेड, और कौन सा सरिया लगा है',
      'आपकी ज़मीन के लिए नींव का साइज़',
      'भाड़ा, उतराई, फिटिंग और GST उसमें जुड़े हैं या नहीं'
    ]
  },
  precastRoom: {
    heading: 'प्रीकास्ट कमरे',
    intro: 'प्रीकास्ट खंभों और दीवार पैनलों से बने कमरे। आपको जो साइज़ चाहिए वह बताइए, हम आपको रेट बता देंगे।',
    heroAlt: 'दरवाज़ों और खिड़कियों वाले प्रीकास्ट कमरों की कतार',
    useHeading: 'प्रीकास्ट कमरा किस काम आता है',
    use: ['गेट पर गार्ड रूम', 'खेत या साइट पर स्टोर रूम', 'साइट ऑफ़िस', 'मज़दूरों के रहने के कमरे'],
    priceHeading: 'रेट किन बातों से बदलता है',
    priceIntro: 'कमरे का कोई एक रेट नहीं होता, क्योंकि हर बार साइज़ और सामान अलग होता है। सबसे ज़्यादा फ़र्क इनसे पड़ता है:',
    price: [
      'लंबाई, चौड़ाई और ऊँचाई',
      'कितने दरवाज़े और खिड़कियाँ',
      'छत किस तरह की है',
      'फ़र्श, बिजली और पानी का काम, अगर चाहिए',
      'हमारे यार्ड से दूरी'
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
