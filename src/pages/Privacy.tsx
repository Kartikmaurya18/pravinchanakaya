import React from 'react';
import { BUSINESS_NAME, EMAILS } from '../config/business';
import { PHONE_MAIN } from '../config/contact';
import { analyticsEnabled } from '../utils/analytics';
import { sheetEnabled } from '../utils/enquiry';

export function Privacy() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Privacy</h1>
          <p className="lead">What this website collects, why, and how to have it removed.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          <p>Last updated: 17 December 2026</p>

          <h2>When you send the contact form</h2>
          <p>
            We receive the name, phone number and message you type, and your email address if you give one. We use them to
            answer your enquiry and prepare your price.
          </p>
          <p>The message reaches our inbox through EmailJS, a service that sends emails for websites.</p>
          {sheetEnabled && <p>We also keep a copy in a Google Sheet, so that no enquiry is lost.</p>}

          <h2>When you use the price calculator</h2>
          <p>
            What you type stays on your own phone or computer. It reaches us only if you press the WhatsApp button and send
            the message.
          </p>

          <h2>When you call or use WhatsApp</h2>
          <p>
            We see your number and whatever you tell us. WhatsApp also handles your messages under its own privacy policy.
          </p>

          <h2>When you only visit</h2>
          <p>
            Our hosting company, Vercel, handles technical details such as your IP address in order to show you the pages.
          </p>
          {analyticsEnabled && (
            <p>
              We use Google Analytics to count visits, and taps on the call and WhatsApp buttons. It stores cookies on your
              device. We do not send it your name, phone number or message.
            </p>
          )}

          <h2>To see, correct or delete your details</h2>
          <p>
            Call {BUSINESS_NAME} on <a href={PHONE_MAIN.href}>{PHONE_MAIN.label}</a> or write to{' '}
            <a href={`mailto:${EMAILS[0]}`}>{EMAILS[0]}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
