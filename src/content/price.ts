// Text of the boundary wall price page. The rates themselves are in config/prices.ts.
import type { IconItem } from '../components/IconCards';
import { addGst, formatRupees, GST_LABEL, HIGHEST_AT_RATE, LOWEST_WALL, TALL_WALL, WALL_RATE, withGst } from '../config/prices';

const rate = formatRupees(WALL_RATE);
const rateWithGst = formatRupees(withGst(WALL_RATE));
const tallRate = formatRupees(TALL_WALL.rate);
const tallRateWithGst = formatRupees(withGst(TALL_WALL.rate));
/** Keeps a phrase on one line when the text around it wraps */
export const together = (text: string) => text.replace(/ /g, '\u00a0');
/** The example below: 128 ft of wall, 6 ft high */
const example = addGst(128 * 6 * WALL_RATE);

const en = {
  heading: `Boundary wall price: ${together(`${rate} per sq ft`)} ${together(`+ ${GST_LABEL}`)}`,
  intro: `With GST, that is ${rateWithGst} per square foot of wall, at any height from ${LOWEST_WALL} to ${HIGHEST_AT_RATE} ft. A ${TALL_WALL.height} ft wall is ${tallRate} + ${GST_LABEL}, which is ${tallRateWithGst}. Square feet are length x height. Freight, the gate and weak ground are extra, so take the final price in writing.`,
  areaHeading: 'Work out your wall in square feet',
  areaText: `Multiply the length of the wall by its height. This is what 100 feet of wall costs, with ${GST_LABEL}:`,
  exampleHeading: 'Example: a 1,200 sq ft plot',
  example: [
    'Take a plot 30 ft wide and 40 ft deep. Its four sides add up to 30 + 40 + 30 + 40 = 140 ft.',
    'Take away a 12 ft gate. That leaves 128 ft of wall.',
    'At 6 ft high, 128 x 6 = 768 sq ft of wall.',
    `At ${rate} per sq ft, that comes to ${formatRupees(example.base)}.`,
    `Add ${GST_LABEL}, ${formatRupees(example.gst)}. The total is ${formatRupees(example.total)}, before freight and the gate.`
  ],
  changesHeading: 'What adds to the price',
  changes: [
    { icon: 'bill', title: 'GST', text: `${GST_LABEL} is charged on top of the rate. The price above already has it.` },
    { icon: 'measure', title: 'Height', text: `The rate is the same from ${LOWEST_WALL} to ${HIGHEST_AT_RATE} ft. At ${TALL_WALL.height} ft it is ${tallRate}. A taller wall also has more square feet.` },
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
  heading: `रेडीमेड बाउंड्री वॉल ${together('का रेट:')} ${together(`${rate} प्रति वर्ग फीट`)} ${together(`+ ${GST_LABEL}`)}`,
  intro: `GST जोड़कर यह ${rateWithGst} प्रति वर्ग फीट हुआ, ${LOWEST_WALL} से ${HIGHEST_AT_RATE} फीट तक हर ऊँचाई पर। ${TALL_WALL.height} फीट ऊँची दीवार का रेट ${tallRate} + ${GST_LABEL} है, यानी ${tallRateWithGst}। वर्ग फीट यानी लंबाई x ऊँचाई। भाड़ा, गेट और कमज़ोर ज़मीन का ख़र्च अलग है, इसलिए पक्का दाम लिखित में लीजिए।`,
  areaHeading: 'अपनी दीवार का वर्ग फीट निकालिए',
  areaText: `दीवार की लंबाई को ऊँचाई से गुणा कीजिए। 100 फीट लंबी दीवार का दाम, ${GST_LABEL} जोड़कर:`,
  exampleHeading: 'उदाहरण: 1,200 वर्ग फीट का प्लॉट',
  example: [
    'मान लीजिए प्लॉट 30 फीट चौड़ा और 40 फीट लंबा है। चारों तरफ़ का जोड़ 30 + 40 + 30 + 40 = 140 फीट हुआ।',
    '12 फीट का गेट घटा दीजिए। दीवार 128 फीट बची।',
    '6 फीट ऊँचाई पर 128 x 6 = 768 वर्ग फीट दीवार बनी।',
    `${rate} प्रति वर्ग फीट पर यह ${formatRupees(example.base)} हुआ।`,
    `इसमें ${GST_LABEL} के ${formatRupees(example.gst)} जोड़िए। कुल ${formatRupees(example.total)} हुआ। भाड़ा और गेट अलग।`
  ],
  changesHeading: 'दाम में क्या अलग जुड़ता है',
  changes: [
    { icon: 'bill', title: 'GST', text: `रेट के ऊपर ${GST_LABEL} लगता है। ऊपर दिखे दाम में यह जुड़ा हुआ है।` },
    { icon: 'measure', title: 'ऊँचाई', text: `${LOWEST_WALL} से ${HIGHEST_AT_RATE} फीट तक रेट एक ही है। ${TALL_WALL.height} फीट पर रेट ${tallRate} है। ऊँची दीवार में वर्ग फीट भी ज़्यादा होते हैं।` },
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
