import React from 'react';
import { ContactButtons } from '../components/ContactButtons';
import { contactText } from '../content/contact';
import { localPath } from '../i18n';

/** One page for every unknown address, so it gives the way back in both languages, Hindi first. */
export function NotFound() {
  const { hi, en } = contactText;
  const text = (lang: 'hi' | 'en') => {
    const [start, home, middle, price, end] = contactText[lang].notFound.text;
    return (
      <>
        {start}
        <a href={localPath(lang, '/')}>{home}</a>
        {middle}
        <a href={localPath(lang, '/boundary-wall-price/')}>{price}</a>
        {end}
      </>
    );
  };

  return (
    <section className="page-head page-head-tall" data-track="not_found">
      <div className="wrap">
        <h1>{hi.notFound.heading}</h1>
        <p className="lead">{text('hi')}</p>
        <p className="lead" lang="en">
          <strong>{en.notFound.heading}.</strong> {text('en')}
        </p>
        <ContactButtons />
      </div>
    </section>
  );
}
