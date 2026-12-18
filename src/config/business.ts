export const SITE_URL = 'https://www.chanakyacement.com';
export const BUSINESS_NAME = 'Chanakya Cement Products';
export const EMAILS = ['pravinbalda79@gmail.com', 'chanakyacp21@gmail.com'];

// Shown on the site since before the rebuild, but not yet confirmed by the owner (see OWNER-TODO.md).
export const ADDRESS_LINES = ['Rupapur, Khochawa', 'G T Road, Varanasi', 'Uttar Pradesh, India'];
/**
 * The address for Google. Leave null until the owner confirms the address and PIN code.
 * Once filled in, it is added to the business schema on every page.
 */
export const CONFIRMED_ADDRESS: null | {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
} = null;

// Not yet confirmed by the owner either: the site and Google show different hours.
// HINDI COPY: needs review by a native speaker.
export const HOURS_LINES = {
  en: ['Monday to Saturday: 9:00 am to 6:00 pm', 'Sunday: by appointment'],
  hi: ['सोमवार से शनिवार: सुबह 9 से शाम 6 बजे तक', 'रविवार: पहले समय लेकर']
};
