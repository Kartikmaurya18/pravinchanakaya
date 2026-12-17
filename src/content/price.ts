// Text of the boundary wall price page. The worked numbers are arithmetic, not prices.
const en = {
  heading: 'Boundary wall price: what changes the rate',
  intro:
    'A boundary wall is priced by the square foot, which is length x height. The rate depends on the height, the distance and the ground. Send us your size and we will give you a price.',
  areaHeading: 'Work out your wall in square feet',
  areaText: 'Multiply the length of the wall by its height. This is what 100 feet of wall comes to:',
  areaColumns: ['Wall height', 'Area of a 100 ft wall'],
  areaRows: [
    ['4 ft', '400 sq ft'],
    ['5 ft', '500 sq ft'],
    ['6 ft', '600 sq ft'],
    ['8 ft', '800 sq ft']
  ],
  exampleHeading: 'Example: a 1,200 sq ft plot',
  example: [
    'Take a plot 30 ft wide and 40 ft deep. Its four sides add up to 30 + 40 + 30 + 40 = 140 ft.',
    'Take away a 12 ft gate. That leaves 128 ft of wall.',
    'At 6 ft high, 128 x 6 = 768 sq ft of wall.'
  ],
  changesHeading: 'What changes the rate',
  changes: [
    { title: 'Height', text: 'Wind pushes harder on a taller wall, so the posts and footing may need to be stronger.' },
    { title: 'Distance', text: 'Concrete is heavy. The further the truck travels, the more each square foot costs.' },
    { title: 'Ground', text: 'Soft soil, or land that fills with water, needs a better footing.' },
    { title: 'Length', text: 'A full truckload costs less per square foot to bring than a small one.' },
    { title: 'Corners and gates', text: 'Every corner and gate needs extra posts.' }
  ],
  checkHeading: 'Before you compare two prices',
  checkText: 'A low rate may leave something out. Ask each seller whether the price includes:',
  check: ['Posts as well as panels', 'Footing', 'Transport and unloading', 'Fitting', 'GST']
};

export type PriceContent = typeof en;

export const price: Record<'en' | 'hi', PriceContent> = { en, hi: en };
