import React from 'react';
import { ContactButtons } from '../components/ContactButtons';
import { ContactForm } from '../components/ContactForm';
import { ADDRESS_LINES, EMAILS, HOURS_LINES } from '../config/business';
import { PHONE_MAIN, PHONE_SECOND } from '../config/contact';
import { contactText } from '../content/contact';
import { useLang } from '../i18n';

export function Contact() {
  const lang = useLang();
  const t = contactText[lang].contact;
  return (
    <div data-track="contact">
      <section className="page-head page-head-tall">
        <div className="wrap split">
          <h1>{t.heading}</h1>
          <div>
            <p className="lead">{t.intro}</p>
            <ContactButtons />
          </div>
        </div>
      </section>
      <section className="raised">
        <div className="wrap">
          <div className="panel">
            <div className="panel-main">
              <h2>{t.formHeading}</h2>
              <ContactForm />
            </div>
            <div className="panel-side contact-details">
              <h3>{t.phone}</h3>
              <ul className="contact-phones">
                {[PHONE_MAIN, PHONE_SECOND].map(({ href, label }) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
              <h3>{t.email}</h3>
              <ul>
                {EMAILS.map((email) => (
                  <li key={email}>
                    <a href={`mailto:${email}`}>{email}</a>
                  </li>
                ))}
              </ul>
              <h3>{t.address}</h3>
              <address>
                {ADDRESS_LINES.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <h3>{t.hours}</h3>
              {HOURS_LINES[lang].map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
