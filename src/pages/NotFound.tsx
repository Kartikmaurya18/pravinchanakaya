import React from 'react';
import { ContactButtons } from '../components/ContactButtons';

export function NotFound() {
  return (
    <section className="page-head page-head-tall" data-track="not_found">
      <div className="wrap">
        <h1>This page does not exist</h1>
        <p className="lead">
          The link may be old. Go to the <a href="/">homepage</a>, see the{' '}
          <a href="/boundary-wall-price/">price page</a>, or ask us directly.
        </p>
        <p className="lead" lang="hi">
          यह पेज नहीं मिला। <a href="/hi/">मुख्य पेज</a> पर जाइए, या हमें सीधे कॉल या WhatsApp कीजिए।
        </p>
        <ContactButtons />
      </div>
    </section>
  );
}
