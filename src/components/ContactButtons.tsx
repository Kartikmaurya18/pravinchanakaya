import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_MAIN, whatsappUrl } from '../config/contact';
import { useStrings } from '../i18n';

interface ContactButtonsProps {
  /** Product named in the WhatsApp message. Leave out for a general enquiry. */
  product?: string;
}

export function ContactButtons({ product }: ContactButtonsProps) {
  const t = useStrings();
  return (
    <div className="buttons">
      <a
        href={whatsappUrl(product ? t.askAbout(product) : t.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="button button-whatsapp"
        data-product={product}
      >
        <MessageCircle aria-hidden="true" />
        {t.getPrice}
      </a>
      <a href={PHONE_MAIN.href} className="button button-outline">
        <Phone aria-hidden="true" />
        {t.call} {PHONE_MAIN.label}
      </a>
    </div>
  );
}

/** Closing section of a page. */
export function CallToAction({ product }: ContactButtonsProps) {
  const t = useStrings();
  return (
    <section className="cta" data-track="page_end">
      <div className="wrap">
        <h2>{t.ctaHeading}</h2>
        <p>{t.ctaText}</p>
        <ContactButtons product={product} />
      </div>
    </section>
  );
}
