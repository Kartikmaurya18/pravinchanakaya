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

export const strings: Record<'en' | 'hi', Strings> = { en, hi: en };
