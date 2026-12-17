// Single source for the WhatsApp number. wa.me needs the country code and no "+".
export const WHATSAPP_NUMBER = '919151577755';

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
