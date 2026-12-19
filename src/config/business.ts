export const SITE_URL = 'https://www.chanakyacement.com';
export const BUSINESS_NAME = 'Chanakya Cement Products';
export const EMAILS = ['pravinbalda79@gmail.com', 'chanakyacp21@gmail.com'];

// Address confirmed on 20 December 2026.
export const ADDRESS_LINES = ['Rupapur, Khochawa', 'G T Road, Varanasi', 'Uttar Pradesh, India'];
/** The same address for Google. Add postalCode once the PIN code is known. */
export const CONFIRMED_ADDRESS: {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode?: string;
} = {
  streetAddress: 'Rupapur, Khochawa, G T Road',
  addressLocality: 'Varanasi',
  addressRegion: 'Uttar Pradesh'
};

// Not yet confirmed by the owner: the site and Google show different hours.
// HINDI COPY: needs review by a native speaker.
export const HOURS_LINES = {
  en: ['Monday to Saturday: 9:00 am to 6:00 pm', 'Sunday: by appointment'],
  hi: ['सोमवार से शनिवार: सुबह 9 से शाम 6 बजे तक', 'रविवार: पहले समय लेकर']
};
