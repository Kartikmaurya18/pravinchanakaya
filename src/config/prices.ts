// The only place prices and the GST percent are set. Every page and both calculators read this file.
// Prices are without GST. null means the owner has not confirmed the price, and the site shows "Ask for price".
export interface PricedProduct {
  name: { en: string; hi: string };
  unit: 'sq ft' | 'unit';
  price: number | null;
}

export const products = {
  'boundary-wall': {
    name: { en: 'Precast RCC boundary wall', hi: 'प्रीकास्ट आरसीसी बाउंड्री वॉल' },
    unit: 'sq ft',
    // Confirmed by the owner on 18 December 2026. The 10 ft wall has its own rate, see TALL_WALL
    price: 120
  },
  'industrial-wall': {
    name: { en: 'Industrial and security wall', hi: 'फैक्ट्री और सुरक्षा वॉल' },
    unit: 'sq ft',
    price: null
  },
  'folding-wall': {
    name: { en: 'Folding compound wall', hi: 'फोल्डिंग कंपाउंड वॉल' },
    unit: 'sq ft',
    price: null
  },
  'decorative-panels': {
    name: { en: 'Decorative wall panels', hi: 'डिज़ाइन वाले वॉल पैनल' },
    unit: 'sq ft',
    price: null
  },
  'room-units': {
    name: { en: 'Precast room', hi: 'प्रीकास्ट कमरा' },
    unit: 'unit',
    price: null
  }
} satisfies Record<string, PricedProduct>;

export type ProductKey = keyof typeof products;

/** Rupees per square foot of boundary wall, for every height below TALL_WALL. */
export const WALL_RATE: number = products['boundary-wall'].price;

/** Walls from this height up, in feet, cost more per square foot. Set by the owner on 20 December 2026. */
export const TALL_WALL = { height: 10, rate: 150 };

/** Rupees per square foot for a wall of this height. Every wall price on the site is worked out with it. */
export const wallRate = (height: number) => (height < TALL_WALL.height ? WALL_RATE : TALL_WALL.rate);

/**
 * The wall heights offered, in feet. Set by the owner on 20 December 2026.
 * The calculator's buttons, the price chart and "6 to 9 ft" in the text all come from this list.
 */
export const WALL_HEIGHTS = [6, 7, 8, 9, 10];
export const LOWEST_WALL = Math.min(...WALL_HEIGHTS);
export const HIGHEST_WALL = Math.max(...WALL_HEIGHTS);
/** The highest wall that still costs WALL_RATE */
export const HIGHEST_AT_RATE = Math.max(...WALL_HEIGHTS.filter((height) => height < TALL_WALL.height));

/** Added on top of every price above. Set by the owner on 20 December 2026. */
const GST_PERCENT = 18;
/** "18% GST", the same in English and Hindi. */
export const GST_LABEL = `${GST_PERCENT}% GST`;

/** A rate with GST in it, in rupees and paise. */
export const withGst = (rate: number) => (rate * (100 + GST_PERCENT)) / 100;

/** Adds GST to an amount. Whole rupees, so the three figures always add up on screen. */
export const addGst = (amount: number) => {
  const base = Math.round(amount);
  const gst = Math.round((base * GST_PERCENT) / 100);
  return { base, gst, total: base + gst };
};

/** ₹1,10,448, or ₹141.60 when there are paise. */
export const formatRupees = (amount: number) =>
  `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 })}`;
