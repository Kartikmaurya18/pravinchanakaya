import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_MAIN, whatsappUrl } from '../config/contact';

const message = `Hi, I want a price for a boundary wall.
Length (ft):
Height (ft):
Place:
Gate (yes/no):`;

/** Call and WhatsApp bar fixed to the bottom of the screen on phones. Styled in utilities.css. */
export function MobileContactBar() {
  return (
    <nav data-track="mobile_bar" className="contact-bar" aria-label="Call or WhatsApp">
      <a href={PHONE_MAIN.href} className="bg-orange-600 text-white font-medium">
        <Phone className="w-5 h-5" aria-hidden="true" />
        Call
      </a>
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="contact-bar-whatsapp text-white font-medium"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        WhatsApp
      </a>
    </nav>
  );
}
