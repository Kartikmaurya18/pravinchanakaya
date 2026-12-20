import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactButtons } from '../components/ContactButtons';
import { ContactForm } from '../components/ContactForm';
import { ADDRESS_LINES, EMAILS, HOURS_LINES } from '../config/business';
import { PHONE_MAIN, PHONE_SECOND } from '../config/contact';
import { contactText } from '../content/contact';
import { useLang } from '../i18n';

export function Contact() {
  const lang = useLang();
  const t = contactText[lang].contact;
  const details = [
    {
      Icon: Phone,
      heading: t.phone,
      body: (
        <ul className="contact-phones">
          {[PHONE_MAIN, PHONE_SECOND].map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      )
    },
    {
      Icon: Mail,
      heading: t.email,
      body: (
        <ul>
          {EMAILS.map((email) => (
            <li key={email}>
              <a href={`mailto:${email}`}>{email}</a>
            </li>
          ))}
        </ul>
      )
    },
    {
      Icon: MapPin,
      heading: t.address,
      body: (
        <address>
          {ADDRESS_LINES.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
      )
    },
    { Icon: Clock, heading: t.hours, body: HOURS_LINES[lang].map((line) => <p key={line}>{line}</p>) }
  ];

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
            <div className="panel-side contact-details">
              {details.map(({ Icon, heading, body }) => (
                <div key={heading} className="contact-detail">
                  <span className="icon-badge" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <h3>{heading}</h3>
                    {body}
                  </div>
                </div>
              ))}
            </div>
            <div className="panel-main">
              <h2>{t.formHeading}</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
