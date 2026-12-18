import React from 'react';
import { Phone } from 'lucide-react';
import { PHONE_MAIN, whatsappUrl } from '../config/contact';
import { daam } from '../content/daam';
import { useLang, useStrings } from '../i18n';
import { useLiveQuote } from '../utils/liveQuote';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Call and WhatsApp bar fixed to the bottom of the screen on phones. */
export function MobileContactBar() {
  const t = useStrings();
  const estimate = daam[useLang()].estimate;
  const quote = useLiveQuote();
  if (quote) {
    return (
      <nav className="contact-bar" data-track="mobile_bar" aria-label={t.callOrWhatsapp}>
        <a href="#daam-price" className="contact-bar-price">
          <small>{estimate}</small>
          {quote.price}
        </a>
        <a
          href={quote.href}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-bar-whatsapp"
          data-product="boundary-wall"
        >
          <WhatsAppIcon />
          {t.whatsapp}
        </a>
      </nav>
    );
  }
  return (
    <nav className="contact-bar" data-track="mobile_bar" aria-label={t.callOrWhatsapp}>
      <a href={PHONE_MAIN.href} className="contact-bar-call">
        <Phone aria-hidden="true" />
        {t.call}
      </a>
      <a
        href={whatsappUrl(t.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="contact-bar-whatsapp"
      >
        <WhatsAppIcon />
        {t.whatsapp}
      </a>
    </nav>
  );
}
