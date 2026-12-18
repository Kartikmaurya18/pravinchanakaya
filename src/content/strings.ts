// Text shared by every page: menu, footer, buttons and the quote calculator.
const en = {
  nav: [
    { label: 'Home', href: '/en/' },
    { label: 'Products', href: '/en/#products' },
    { label: 'Price', href: '/en/boundary-wall-price/' },
    { label: 'About', href: '/en/about/' },
    { label: 'Contact', href: '/en/contact/' }
  ],
  homeHref: '/en/',
  home: 'Home',
  tagline: 'RCC Boundary Walls, Varanasi',
  skip: 'Skip to main content',
  otherLang: { label: 'हिंदी', lang: 'hi', home: '/' },
  menu: 'Menu',
  breadcrumb: 'Breadcrumb',
  ft: 'ft',
  units: { 'sq ft': 'sq ft', unit: 'unit' },
  gate: 'Gate',
  call: 'Call',
  whatsapp: 'WhatsApp',
  callOrWhatsapp: 'Call or WhatsApp',
  getPrice: 'Get price on WhatsApp',
  contactHeading: 'Contact',
  pagesHeading: 'Pages',
  footerAbout: 'We make precast RCC boundary walls and fit them on your plot.',
  gst: 'GST registered',
  privacy: 'Privacy',
  ctaHeading: 'Tell us the size you need',
  ctaText: 'Add the village or district, and whether you need a gate. We will reply with a price.',
  whatsappMessage: 'Hi, I want a price for a boundary wall.\nLength (ft):\nHeight (ft):\nPlace:\nGate (yes/no):',
  askAbout: (product: string) => `Hi, I want a price for: ${product}`,
  morePhotos: 'Ask for more photos on WhatsApp',
  morePhotosMessage: 'Hi, please send me photos of your boundary walls.',
  sendList: {
    hint: 'Send these in one WhatsApp message, and we will reply with a price.',
    button: 'Send on WhatsApp'
  },
  form: {
    name: 'Your name',
    phone: 'Phone number',
    email: 'Email (optional)',
    message: 'What do you need? Include length, height and place',
    send: 'Send message',
    sending: 'Sending...',
    phoneError: 'Enter a 10-digit phone number',
    emailError: 'Enter a valid email, or leave it empty',
    sent: 'Thank you. Your message has been sent. We will contact you on the phone number you gave.',
    notSent: (phone: string, email: string) =>
      `Sorry, your message was not sent. Please call or WhatsApp us on ${phone}, or email ${email}.`,
    privacy: ['We use these details to answer you. See the ', 'privacy page', '.']
  },
  calc: {
    heading: 'Get your price',
    intro: 'Fill in the size and send it to us on WhatsApp. No email needed.',
    product: 'What do you need?',
    height: 'Height (ft)',
    length: 'Length (ft)',
    quantity: 'Number of rooms',
    place: 'Village or district',
    gate: 'Do you need a gate?',
    fitting: 'Should we fit it?',
    choose: 'Choose',
    yes: 'Yes',
    no: 'No',
    name: 'Your name (optional)',
    summary: 'Your wall',
    roomSummary: 'Your room',
    empty: 'Enter the size to see it here.',
    drawing: 'Sketch only. The person is 5.5 ft tall.',
    wallSize: (h: string, l: string, area: string) => `${h} ft high x ${l} ft long = ${area} sq ft`,
    rooms: (n: number) => (n === 1 ? '1 room' : `${n} rooms`),
    askForPrice: 'Ask for price',
    messageTitle: 'Quote request',
    messageLabels: {
      product: 'Product',
      size: 'Size',
      place: 'Place',
      gate: 'Gate needed',
      fitting: 'Fitting needed',
      estimate: 'Estimate shown on website',
      name: 'Name'
    }
  }
};

export type Strings = typeof en;

// HINDI COPY: needs review by a native speaker before launch (see OWNER-TODO.md).
const hi: Strings = {
  nav: [
    { label: 'मुख्य पेज', href: '/' },
    { label: 'प्रोडक्ट', href: '/#products' },
    { label: 'रेट', href: '/boundary-wall-price/' },
    { label: 'हमारे बारे में', href: '/about/' },
    { label: 'संपर्क', href: '/contact/' }
  ],
  homeHref: '/',
  home: 'मुख्य पेज',
  tagline: 'आरसीसी बाउंड्री वॉल, वाराणसी',
  skip: 'सीधे मुख्य जानकारी पर जाएँ',
  otherLang: { label: 'English', lang: 'en', home: '/en/' },
  menu: 'मेन्यू',
  breadcrumb: 'आप यहाँ हैं',
  ft: 'फीट',
  units: { 'sq ft': 'वर्ग फीट', unit: 'यूनिट' },
  gate: 'गेट',
  call: 'कॉल करें',
  whatsapp: 'WhatsApp',
  callOrWhatsapp: 'कॉल या WhatsApp करें',
  getPrice: 'WhatsApp पर रेट पूछें',
  contactHeading: 'संपर्क',
  pagesHeading: 'पेज',
  footerAbout: 'हम प्रीकास्ट आरसीसी बाउंड्री वॉल बनाते हैं और आपके प्लॉट पर लगाते हैं।',
  gst: 'GST रजिस्टर्ड',
  privacy: 'प्राइवेसी',
  ctaHeading: 'आपको कौन सा साइज़ चाहिए, बताइए',
  ctaText: 'साथ में गाँव या ज़िला लिखिए, और यह भी कि गेट चाहिए या नहीं। हम आपको रेट बता देंगे।',
  whatsappMessage: 'नमस्ते, मुझे बाउंड्री वॉल का रेट चाहिए।\nलंबाई (फीट):\nऊँचाई (फीट):\nगाँव या ज़िला:\nगेट (हाँ/नहीं):',
  askAbout: (product: string) => `नमस्ते, मुझे इसका रेट चाहिए: ${product}`,
  morePhotos: 'WhatsApp पर और फोटो मँगाइए',
  morePhotosMessage: 'नमस्ते, मुझे आपकी बाउंड्री वॉल की फोटो भेजिए।',
  sendList: {
    hint: 'ये बातें एक ही WhatsApp मैसेज में भेज दीजिए, हम आपको रेट बता देंगे।',
    button: 'WhatsApp पर भेजिए'
  },
  form: {
    name: 'आपका नाम',
    phone: 'फ़ोन नंबर',
    email: 'ईमेल (ज़रूरी नहीं)',
    message: 'आपको क्या चाहिए? लंबाई, ऊँचाई और जगह लिखिए',
    send: 'मैसेज भेजिए',
    sending: 'भेज रहे हैं...',
    phoneError: '10 अंकों का फ़ोन नंबर लिखिए',
    emailError: 'सही ईमेल लिखिए, या इसे खाली छोड़ दीजिए',
    sent: 'धन्यवाद। आपका मैसेज पहुँच गया है। हम आपके दिए फ़ोन नंबर पर संपर्क करेंगे।',
    notSent: (phone: string, email: string) =>
      `माफ़ कीजिए, आपका मैसेज नहीं गया। कृपया ${phone} पर कॉल या WhatsApp कीजिए, या ${email} पर ईमेल कीजिए।`,
    privacy: ['यह जानकारी सिर्फ़ आपको जवाब देने के लिए है। देखिए ', 'प्राइवेसी पेज', '।']
  },
  calc: {
    heading: 'अपना रेट पूछिए',
    intro: 'साइज़ भरिए और WhatsApp पर भेज दीजिए। ईमेल की ज़रूरत नहीं है।',
    product: 'आपको क्या चाहिए?',
    height: 'ऊँचाई (फीट)',
    length: 'लंबाई (फीट)',
    quantity: 'कितने कमरे?',
    place: 'गाँव या ज़िला',
    gate: 'गेट चाहिए?',
    fitting: 'दीवार हम लगाएँ?',
    choose: 'चुनिए',
    yes: 'हाँ',
    no: 'नहीं',
    name: 'आपका नाम (ज़रूरी नहीं)',
    summary: 'आपकी दीवार',
    roomSummary: 'आपका कमरा',
    empty: 'साइज़ भरते ही हिसाब यहाँ दिखेगा।',
    drawing: 'यह सिर्फ़ अंदाज़े का चित्र है। आदमी साढ़े पाँच फीट का है।',
    wallSize: (h: string, l: string, area: string) => `${h} फीट ऊँची x ${l} फीट लंबी = ${area} वर्ग फीट`,
    rooms: (n: number) => (n === 1 ? '1 कमरा' : `${n} कमरे`),
    askForPrice: 'रेट पूछिए',
    messageTitle: 'रेट चाहिए',
    messageLabels: {
      product: 'प्रोडक्ट',
      size: 'साइज़',
      place: 'जगह',
      gate: 'गेट चाहिए',
      fitting: 'लगवाना है',
      estimate: 'वेबसाइट पर दिखा अंदाज़ा',
      name: 'नाम'
    }
  }
};

export const strings: Record<'en' | 'hi', Strings> = { en, hi };
