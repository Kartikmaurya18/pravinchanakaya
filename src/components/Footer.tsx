import React from 'react';
import { Phone } from 'lucide-react';
import { ADDRESS_LINES, BUSINESS_NAME, EMAILS } from '../config/business';
import type { PHONE_MAIN } from '../config/contact';
import { products, ProductKey } from '../config/prices';
import { productPages } from '../config/productPages';
import { useLang, useLocalPath, useStrings } from '../i18n';

export function Footer({ phones }: { phones: (typeof PHONE_MAIN)[] }) {
  const t = useStrings();
  const lang = useLang();
  const local = useLocalPath();

  return (
    <footer className="site-footer" data-track="footer">
      <div className="wall-end" aria-hidden="true" />
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{BUSINESS_NAME}</p>
          <p>{t.footerAbout}</p>
          <p>{t.gst}</p>
        </div>
        <div>
          <h2>{t.contactHeading}</h2>
          <ul className="footer-phones">
            {phones.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>
                  <Phone aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="footer-emails">
            {EMAILS.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            ))}
          </ul>
          <address>
            {ADDRESS_LINES.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </div>
        <nav aria-label={t.pagesHeading}>
          <h2>{t.pagesHeading}</h2>
          <ul>
            {t.nav.map(({ label, href }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
            {Object.entries(productPages).map(([key, href]) => (
              <li key={href}>
                <a href={local(href)}>{products[key as ProductKey].name[lang]}</a>
              </li>
            ))}
            <li>
              <a href={local('/privacy/')}>{t.privacy}</a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="wrap footer-end" suppressHydrationWarning>
        © {new Date().getFullYear()} {BUSINESS_NAME}
      </p>
    </footer>
  );
}
