// The only place prices are set. The product cards and the quote calculator both read this file.
// null means the owner has not confirmed the price, and the site shows "Ask for price".
export interface PricedProduct {
  name: string;
  unit: 'sq ft' | 'unit';
  price: number | null;
}

export const products = {
  'boundary-wall': { name: 'RCC Precast Boundary Wall', unit: 'sq ft', price: null },
  'compound-wall': { name: 'RCC Compound Wall', unit: 'sq ft', price: null },
  'room-units': { name: 'Precast Room Units', unit: 'unit', price: null },
  'folding-wall': { name: 'Folding Compound Wall', unit: 'sq ft', price: null },
  'decorative-panels': { name: 'Decorative Wall Panels', unit: 'sq ft', price: null },
  'security-walls': { name: 'Security Wall Systems', unit: 'sq ft', price: null },
} satisfies Record<string, PricedProduct>;

export type ProductKey = keyof typeof products;

export const formatRupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

export const priceLabel = ({ price, unit }: PricedProduct) =>
  price === null ? 'Ask for price' : `${formatRupees(price)} per ${unit}`;
