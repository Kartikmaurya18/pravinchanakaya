export const SITE_URL = 'https://www.chanakyacement.com';
export const BUSINESS_NAME = 'Chanakya Cement Products';
export const EMAILS = ['pravinbalda79@gmail.com', 'chanakyacp21@gmail.com'];

// The main address, from the owner on 20 December 2026. "Kachhwa Road" is how the post office of 221313 is spelled.
export const ADDRESS_LINES = [
  'Rupapur, Bhadehra, Kachhwa Road',
  'Varanasi, UP 221313',
  // \u00a0 is a space that keeps "& Petrol Pump" together when the line wraps
  'G.T. Road, behind Vidhan Basera Dhaba &\u00a0Petrol\u00a0Pump'
];
/** The same address for Google. */
export const CONFIRMED_ADDRESS = {
  streetAddress: 'Rupapur, Bhadehra, Kachhwa Road, G.T. Road, behind Vidhan Basera Dhaba & Petrol Pump',
  addressLocality: 'Varanasi',
  addressRegion: 'Uttar Pradesh',
  postalCode: '221313'
};

// Not yet confirmed by the owner: the site and Google show different hours.
// HINDI COPY: needs review by a native speaker.
export const HOURS_LINES = {
  en: ['Monday to Saturday: 9:00 am to 6:00 pm', 'Sunday: by appointment'],
  hi: ['सोमवार से शनिवार: सुबह 9 से शाम 6 बजे तक', 'रविवार: पहले समय लेकर']
};
