import React from 'react';
import { Mic, Phone } from 'lucide-react';
import { PHONE_MAIN, whatsappUrl } from '../config/contact';
import { useStrings } from '../i18n';
import { WhatsAppIcon } from './WhatsAppIcon';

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
        <WhatsAppIcon />
        {t.getPrice}
      </a>
      <a href={PHONE_MAIN.href} className="button button-call">
        <Phone aria-hidden="true" />
        {t.call} {PHONE_MAIN.label}
      </a>
    </div>
  );
}

/** For people who find typing in Hindi on a phone hard: WhatsApp takes voice messages. */
export function VoiceHint() {
  const t = useStrings();
  return (
    <p className="voice-hint">
      <Mic aria-hidden="true" />
      {t.voiceHint}
    </p>
  );
}

/** Closing section of a page. */
export function CallToAction({ product }: ContactButtonsProps) {
  const t = useStrings();
  return (
    <section className="cta" data-track="page_end">
      <div className="wrap split">
        <h2>{t.ctaHeading}</h2>
        <div>
          <p className="lead">{t.ctaText}</p>
          <ContactButtons product={product} />
          <VoiceHint />
        </div>
      </div>
    </section>
  );
}
