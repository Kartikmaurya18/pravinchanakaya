// Text of the boundary wall price page. The rate itself is in config/prices.ts.
import type { IconItem } from '../components/IconCards';
const en = {
  heading: 'Boundary wall price: ₹120 per sq ft, and what adds to it',
  intro:
    'Our listed rate is ₹120 per square foot of wall, at any height from 5 to 8 ft. Square feet are length x height. Freight, the gate and weak ground are extra, so take the final price in writing.',
  areaHeading: 'Work out your wall in square feet',
  areaText: 'Multiply the length of the wall by its height. This is what 100 feet of wall comes to:',
  areaRows: [
    ['5 ft', '500 sq ft'],
    ['6 ft', '600 sq ft'],
    ['7 ft', '700 sq ft'],
    ['8 ft', '800 sq ft']
  ],
  exampleHeading: 'Example: a 1,200 sq ft plot',
  example: [
    'Take a plot 30 ft wide and 40 ft deep. Its four sides add up to 30 + 40 + 30 + 40 = 140 ft.',
    'Take away a 12 ft gate. That leaves 128 ft of wall.',
    'At 6 ft high, 128 x 6 = 768 sq ft of wall.',
    'At ₹120 per sq ft, that comes to ₹92,160, before freight and the gate.'
  ],
  changesHeading: 'What adds to the price',
  changes: [
    { icon: 'measure', title: 'Height', text: 'The rate is the same from 5 to 8 ft. A taller wall simply has more square feet.' },
    { icon: 'distance', title: 'Distance', text: 'Concrete is heavy. Freight is charged on top of the rate, and grows with distance.' },
    { icon: 'water', title: 'Ground', text: 'Soft soil, or land that fills with water, needs a better footing.' },
    { icon: 'length', title: 'Length', text: 'A full truckload costs less per square foot to bring than a small one.' },
    { icon: 'doors', title: 'Gate', text: 'The gate is priced separately from the wall.' }
  ] as (IconItem & { text: string })[],
  checkHeading: 'Before you compare two prices',
  checkText: 'A low rate may leave something out. Ask each seller whether the price includes:',
  check: ['Posts as well as panels', 'Footing', 'Transport and unloading', 'Fitting', 'GST']
};

export type PriceContent = typeof en;

// HINDI COPY: needs review by a native speaker before launch (see OWNER-TODO.md).
const hi: PriceContent = {
  heading: 'रेडीमेड बाउंड्री वॉल का रेट: ₹120 प्रति वर्ग फीट, और क्या अलग लगता है',
  intro:
    'हमारा दर्ज रेट ₹120 प्रति वर्ग फीट है, 5 से 8 फीट तक हर ऊँचाई पर। वर्ग फीट यानी लंबाई x ऊँचाई। भाड़ा, गेट और कमज़ोर ज़मीन का ख़र्च अलग है, इसलिए पक्का दाम लिखित में लीजिए।',
  areaHeading: 'अपनी दीवार का वर्ग फीट निकालिए',
  areaText: 'दीवार की लंबाई को ऊँचाई से गुणा कीजिए। 100 फीट लंबी दीवार का हिसाब यह है:',
  areaRows: [
    ['5 फीट', '500 वर्ग फीट'],
    ['6 फीट', '600 वर्ग फीट'],
    ['7 फीट', '700 वर्ग फीट'],
    ['8 फीट', '800 वर्ग फीट']
  ],
  exampleHeading: 'उदाहरण: 1,200 वर्ग फीट का प्लॉट',
  example: [
    'मान लीजिए प्लॉट 30 फीट चौड़ा और 40 फीट लंबा है। चारों तरफ़ का जोड़ 30 + 40 + 30 + 40 = 140 फीट हुआ।',
    '12 फीट का गेट घटा दीजिए। दीवार 128 फीट बची।',
    '6 फीट ऊँचाई पर 128 x 6 = 768 वर्ग फीट दीवार बनी।',
    '₹120 प्रति वर्ग फीट पर यह ₹92,160 हुआ। भाड़ा और गेट अलग।'
  ],
  changesHeading: 'दाम में क्या अलग जुड़ता है',
  changes: [
    { icon: 'measure', title: 'ऊँचाई', text: '5 से 8 फीट तक रेट एक ही है। ऊँची दीवार में बस वर्ग फीट ज़्यादा होते हैं।' },
    { icon: 'distance', title: 'दूरी', text: 'कंक्रीट भारी होता है। भाड़ा रेट के ऊपर लगता है और दूरी के साथ बढ़ता है।' },
    { icon: 'water', title: 'ज़मीन', text: 'नरम मिट्टी या पानी भरने वाली ज़मीन में नींव बेहतर चाहिए।' },
    { icon: 'length', title: 'लंबाई', text: 'पूरी गाड़ी भरकर सामान जाए तो हर वर्ग फीट का भाड़ा कम पड़ता है।' },
    { icon: 'doors', title: 'गेट', text: 'गेट का दाम दीवार से अलग है।' }
  ],
  checkHeading: 'दो रेट मिलाने से पहले',
  checkText: 'कम रेट में कुछ छूटा हो सकता है। हर दुकानदार से पूछिए कि रेट में क्या-क्या शामिल है:',
  check: ['पैनल के साथ खंभे', 'नींव', 'गाड़ी का भाड़ा और उतराई', 'दीवार लगाना', 'GST']
};

export const price: Record<'en' | 'hi', PriceContent> = { en, hi };
