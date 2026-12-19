import React from 'react';
import { Phone } from 'lucide-react';
import { PHONE_MAIN, whatsappUrl } from '../config/contact';
import { useStrings } from '../i18n';
import { VoiceHint } from './ContactButtons';
import { WhatsAppIcon } from './WhatsAppIcon';

interface SendListProps {
  heading: string;
  intro?: string;
  items: string[];
  /** Product named at the top of the WhatsApp message. */
  product: string;
  children?: React.ReactNode;
}

/**
 * What we need from the customer, as a numbered list beside a WhatsApp button.
 * The button opens WhatsApp with the same list typed out, ready to fill in.
 */
export function SendList({ heading, intro, items, product, children }: SendListProps) {
  const s = useStrings();
  const message = [s.askAbout(product), ...items.map((item) => `${item}:`)].join('\n');

  return (
    <div className="send-card">
      <div className="send-card-main">
        <h2>{heading}</h2>
        {intro && <p>{intro}</p>}
        <ol className="send-items">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        {children}
      </div>
      <div className="send-card-side">
        <p>{s.sendList.hint}</p>
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-whatsapp"
          data-product={product}
        >
          <WhatsAppIcon />
          {s.sendList.button}
        </a>
        <VoiceHint />
        <a href={PHONE_MAIN.href} className="send-card-call">
          <Phone aria-hidden="true" />
          {s.call} {PHONE_MAIN.label}
        </a>
      </div>
    </div>
  );
}
