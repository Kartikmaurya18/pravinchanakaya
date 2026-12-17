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

// HINDI COPY: needs review by a native speaker before launch (see OWNER-TODO.md).
const hi: PriceContent = {
  heading: 'रेडीमेड बाउंड्री वॉल का रेट किन बातों से बदलता है',
  intro:
    'बाउंड्री वॉल का रेट वर्ग फीट में होता है, यानी लंबाई x ऊँचाई। रेट ऊँचाई, दूरी और ज़मीन से बदलता है। साइज़ भेजिए, हम रेट बता देंगे।',
  areaHeading: 'अपनी दीवार का वर्ग फीट निकालिए',
  areaText: 'दीवार की लंबाई को ऊँचाई से गुणा कीजिए। 100 फीट लंबी दीवार का हिसाब यह है:',
  areaColumns: ['दीवार की ऊँचाई', '100 फीट दीवार का नाप'],
  areaRows: [
    ['4 फीट', '400 वर्ग फीट'],
    ['5 फीट', '500 वर्ग फीट'],
    ['6 फीट', '600 वर्ग फीट'],
    ['8 फीट', '800 वर्ग फीट']
  ],
  exampleHeading: 'उदाहरण: 1,200 वर्ग फीट का प्लॉट',
  example: [
    'मान लीजिए प्लॉट 30 फीट चौड़ा और 40 फीट लंबा है। चारों तरफ़ का जोड़ 30 + 40 + 30 + 40 = 140 फीट हुआ।',
    '12 फीट का गेट घटा दीजिए। दीवार 128 फीट बची।',
    '6 फीट ऊँचाई पर 128 x 6 = 768 वर्ग फीट दीवार बनी।'
  ],
  changesHeading: 'रेट किन बातों से बदलता है',
  changes: [
    { title: 'ऊँचाई', text: 'ऊँची दीवार पर हवा का ज़ोर ज़्यादा पड़ता है, इसलिए खंभे और नींव ज़्यादा मज़बूत रखने पड़ सकते हैं।' },
    { title: 'दूरी', text: 'कंक्रीट भारी होता है। गाड़ी जितनी दूर जाएगी, हर वर्ग फीट का खर्च उतना बढ़ेगा।' },
    { title: 'ज़मीन', text: 'नरम मिट्टी या पानी भरने वाली ज़मीन में नींव बेहतर चाहिए।' },
    { title: 'लंबाई', text: 'पूरी गाड़ी भरकर सामान जाए तो हर वर्ग फीट का भाड़ा कम पड़ता है।' },
    { title: 'कोने और गेट', text: 'हर कोने और हर गेट पर अलग से खंभे लगते हैं।' }
  ],
  checkHeading: 'दो रेट मिलाने से पहले',
  checkText: 'कम रेट में कुछ छूटा हो सकता है। हर दुकानदार से पूछिए कि रेट में क्या-क्या शामिल है:',
  check: ['पैनल के साथ खंभे', 'नींव', 'गाड़ी का भाड़ा और उतराई', 'दीवार लगाना', 'GST']
};

export const price: Record<'en' | 'hi', PriceContent> = { en, hi };
