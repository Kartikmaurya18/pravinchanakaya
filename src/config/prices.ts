// The only place prices are set. The product cards and the quote calculator both read this file.
// null means the owner has not confirmed the price, and the site shows "Ask for price".
export interface PricedProduct {
  name: { en: string; hi: string };
  unit: 'sq ft' | 'unit';
  price: number | null;
}

export const products = {
  'boundary-wall': {
    name: { en: 'Precast RCC boundary wall', hi: 'प्रीकास्ट आरसीसी बाउंड्री वॉल' },
    unit: 'sq ft',
    // Confirmed by the owner on 18 December 2026, for every height from 5 to 8 ft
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

/** Rupees per square foot of boundary wall. The दाम calculator, the price page and the Google data all read it. */
export const WALL_RATE: number = products['boundary-wall'].price;

export const formatRupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
