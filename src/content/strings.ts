// Text shared by every page: menu, footer, buttons and the quote calculator.
const en = {
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/#products' },
    { label: 'Price', href: '/boundary-wall-price/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' }
  ],
  homeHref: '/',
  home: 'Home',
  tagline: 'RCC Boundary Walls, Varanasi',
  skip: 'Skip to main content',
  otherLang: { label: 'हिंदी', lang: 'hi', home: '/hi/' },
  menu: 'Menu',
  breadcrumb: 'Breadcrumb',
  call: 'Call',
  whatsapp: 'WhatsApp',
  callOrWhatsapp: 'Call or WhatsApp',
  getPrice: 'Get price on WhatsApp',
  contactHeading: 'Contact',
  pagesHeading: 'Pages',
  footerAbout: 'We make precast RCC boundary walls and fit them on your plot.',
  gst: 'GST registered',
  privacy: 'Privacy',
  ctaHeading: 'Tell us the length and height of your wall',
  ctaText: 'Add the village or district, and whether you need a gate. We will reply with a price.',
  whatsappMessage: 'Hi, I want a price for a boundary wall.\nLength (ft):\nHeight (ft):\nPlace:\nGate (yes/no):',
  askAbout: (product: string) => `Hi, I want a price for: ${product}`,
  calc: {
    heading: 'Get a price for your wall',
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
    wallSize: (h: string, l: string, area: string) => `${h} ft high x ${l} ft long = ${area} sq ft`,
    rooms: (n: number) => (n === 1 ? '1 room' : `${n} rooms`),
    askForPrice: 'Ask for price',
    estimateNote: 'Estimate for the product only. Delivery and fitting are quoted separately.',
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
    { label: 'मुख्य पेज', href: '/hi/' },
    { label: 'प्रोडक्ट', href: '/hi/#products' },
    { label: 'रेट', href: '/hi/boundary-wall-price/' },
    { label: 'हमारे बारे में', href: '/about/' },
    { label: 'संपर्क', href: '/contact/' }
  ],
  homeHref: '/hi/',
  home: 'मुख्य पेज',
  tagline: 'आरसीसी बाउंड्री वॉल, वाराणसी',
  skip: 'सीधे मुख्य जानकारी पर जाएँ',
  otherLang: { label: 'English', lang: 'en', home: '/' },
  menu: 'मेन्यू',
  breadcrumb: 'आप यहाँ हैं',
  call: 'कॉल करें',
  whatsapp: 'WhatsApp',
  callOrWhatsapp: 'कॉल या WhatsApp करें',
  getPrice: 'WhatsApp पर रेट पूछें',
  contactHeading: 'संपर्क',
  pagesHeading: 'पेज',
  footerAbout: 'हम प्रीकास्ट आरसीसी बाउंड्री वॉल बनाते हैं और आपके प्लॉट पर लगाते हैं।',
  gst: 'GST रजिस्टर्ड',
  privacy: 'प्राइवेसी',
  ctaHeading: 'अपनी दीवार की लंबाई और ऊँचाई बताइए',
  ctaText: 'साथ में गाँव या ज़िला लिखिए, और यह भी कि गेट चाहिए या नहीं। हम आपको रेट बता देंगे।',
  whatsappMessage: 'नमस्ते, मुझे बाउंड्री वॉल का रेट चाहिए।\nलंबाई (फीट):\nऊँचाई (फीट):\nगाँव या ज़िला:\nगेट (हाँ/नहीं):',
  askAbout: (product: string) => `नमस्ते, मुझे इसका रेट चाहिए: ${product}`,
  calc: {
    heading: 'अपनी दीवार का रेट पूछिए',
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
    wallSize: (h: string, l: string, area: string) => `${h} फीट ऊँची x ${l} फीट लंबी = ${area} वर्ग फीट`,
    rooms: (n: number) => (n === 1 ? '1 कमरा' : `${n} कमरे`),
    askForPrice: 'रेट पूछिए',
    estimateNote: 'यह सिर्फ़ सामान का अंदाज़ा है। गाड़ी और लगाने का खर्च अलग है।',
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
