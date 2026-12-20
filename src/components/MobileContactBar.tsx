import React from 'react';
import { Phone } from 'lucide-react';
import { PHONE_MAIN, whatsappUrl } from '../config/contact';
import { products, ProductKey } from '../config/prices';
import { productPages } from '../config/productPages';
import { useLang, useLocalPath, useStrings } from '../i18n';
import { useWallLink } from '../utils/wallLink';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Call and WhatsApp bar fixed to the bottom of the screen, on phones and tablets. */
export function MobileContactBar({ path }: { path: string }) {
  const t = useStrings();
  const lang = useLang();
  const local = useLocalPath();
  const wallLink = useWallLink();
  // The general message asks for the size of a wall, so the pages of other products name the product instead
  const product = (Object.entries(productPages) as [ProductKey, string][]).find(([, page]) => local(page) === path)?.[0];
  const message = product && product !== 'boundary-wall' ? t.askAbout(products[product].name[lang]) : t.whatsappMessage;

  return (
    <nav className="contact-bar" data-track="mobile_bar" aria-label={t.callOrWhatsapp}>
      <a href={PHONE_MAIN.href} className="contact-bar-call">
        <Phone aria-hidden="true" />
        {t.call}
      </a>
      <a
        href={wallLink ?? whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="contact-bar-whatsapp"
        data-product={wallLink ? 'boundary-wall' : product}
      >
        <WhatsAppIcon />
        {t.whatsapp}
      </a>
    </nav>
  );
}
