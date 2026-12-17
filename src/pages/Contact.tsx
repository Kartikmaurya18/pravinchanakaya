import React from 'react';
import { ContactButtons } from '../components/ContactButtons';
import { ContactForm } from '../components/ContactForm';
import { ADDRESS_LINES, EMAILS, HOURS_LINES } from '../config/business';
import { PHONE_MAIN, PHONE_SECOND } from '../config/contact';

export function Contact() {
  return (
    <div data-track="contact">
      <section className="page-head page-head-tall">
        <div className="wrap split">
          <h1>Contact Chanakya Cement Products</h1>
          <div>
            <p className="lead">WhatsApp or a call is quickest. Tell us the length, height and place of your wall.</p>
            <ContactButtons />
          </div>
        </div>
      </section>
      <section className="raised">
        <div className="wrap">
          <div className="panel">
            <div className="panel-main">
              <h2>Send a message</h2>
              <ContactForm />
            </div>
            <div className="panel-side contact-details">
              <h3>Phone</h3>
              <ul className="contact-phones">
                {[PHONE_MAIN, PHONE_SECOND].map(({ href, label }) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
              <h3>Email</h3>
              <ul>
                {EMAILS.map((email) => (
                  <li key={email}>
                    <a href={`mailto:${email}`}>{email}</a>
                  </li>
                ))}
              </ul>
              <h3>Address</h3>
              <address>
                {ADDRESS_LINES.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <h3>Hours</h3>
              {HOURS_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
