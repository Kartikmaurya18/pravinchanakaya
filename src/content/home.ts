// Homepage text and photos.
import type { ProductKey } from '../config/prices';

const en = {
  heading: 'Strong boundary walls, made in Varanasi and fitted on your plot',
  intro:
    'Precast RCC boundary walls for homes, farms, schools and factories. Tell us the length and height, and get a price on WhatsApp.',
  heroAlt: 'Corner of a finished precast boundary wall around a plot',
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
  photosHeading: 'Photos',
  photos: [
    { name: 'img8', alt: 'Precast boundary wall with a wave-shaped top', caption: 'Wall with a wave-shaped top' },
    { name: 'img12', alt: 'Precast posts standing in a brick footing', caption: 'Posts set in a brick footing' },
    { name: 'img4', alt: 'Precast boundary wall turning a corner', caption: 'Wall turning a corner' },
    { name: 'img6', alt: 'Workers lifting a metal frame beside a precast wall', caption: 'Work beside a new wall' }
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
      a: 'It depends on the length, height, distance and ground. Send us these on WhatsApp and we will give you a price for your wall.'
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

export const home: Record<'en' | 'hi', HomeContent> = { en, hi: en };
