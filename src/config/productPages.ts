import type { ProductKey } from './prices';

/** Products that have their own page. Add a line here when a new product page is published. */
export const productPages: Partial<Record<ProductKey, string>> = {
  'boundary-wall': '/products/precast-boundary-wall/',
  'industrial-wall': '/products/industrial-wall/',
  'room-units': '/products/precast-room/'
};
