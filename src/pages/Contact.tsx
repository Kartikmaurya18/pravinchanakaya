import React from 'react';
import { ContactButtons } from '../components/ContactButtons';
import { ContactForm } from '../components/ContactForm';
import { ADDRESS_LINES, EMAILS, HOURS_LINES } from '../config/business';
import { PHONE_MAIN, PHONE_SECOND } from '../config/contact';

export function Contact() {
  return (
    <section className="hero" data-track="contact">
      <div className="wrap">
        <h1>Contact Chanakya Cement Products</h1>
        <p className="lead">WhatsApp or a call is quickest. Tell us the length, height and place of your wall.</p>
        <ContactButtons />
        <div className="contact-grid">
          <div className="contact-details">
            <h2>Phone</h2>
            <ul>
              {[PHONE_MAIN, PHONE_SECOND].map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
            <h2>Email</h2>
            <ul>
              {EMAILS.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              ))}
            </ul>
            <h2>Address</h2>
            <address>
              {ADDRESS_LINES.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <h2>Hours</h2>
            {HOURS_LINES.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div>
            <h2>Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
