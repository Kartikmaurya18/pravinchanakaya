// Single source for the WhatsApp number. wa.me needs the country code and no "+".
export const WHATSAPP_NUMBER = '918383048884';

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

/** The number that every Call button dials. It is shown first and largest. */
export const PHONE_MAIN = { href: 'tel:+918383048884', label: '83830 48884' };
export const PHONE_SECOND = { href: 'tel:+919151577755', label: '91515 77755' };

/** The numbers in the header, menu and footer. The homepage shows only the main one. */
export const phonesOn = (home: boolean) => (home ? [PHONE_MAIN] : [PHONE_MAIN, PHONE_SECOND]);

/** Both numbers as text, for messages and the saved price photo. */
export const PHONES_TEXT = `${PHONE_MAIN.label}, ${PHONE_SECOND.label}`;
