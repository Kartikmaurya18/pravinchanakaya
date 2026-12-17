import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_MAIN, whatsappUrl } from '../config/contact';
import { useStrings } from '../i18n';

/** Call and WhatsApp bar fixed to the bottom of the screen on phones. */
export function MobileContactBar() {
  const t = useStrings();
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
        <MessageCircle aria-hidden="true" />
        {t.whatsapp}
      </a>
    </nav>
  );
}
