import React from 'react';
import { EMAILS } from '../config/business';
import { PHONE_MAIN } from '../config/contact';
import { contactText } from '../content/contact';
import { useLang } from '../i18n';
import { analyticsEnabled } from '../utils/analytics';
import { sheetEnabled } from '../utils/enquiry';

export function Privacy() {
  const t = contactText[useLang()].privacy;
  const [before, middle, after] = t.rights;
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>{t.heading}</h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          <p>{t.updated}</p>

          <h2>{t.formHeading}</h2>
          <p>{t.form}</p>
          <p>{t.emailjs}</p>
          {sheetEnabled && <p>{t.sheet}</p>}

          <h2>{t.calcHeading}</h2>
          <p>{t.calc}</p>

          <h2>{t.callHeading}</h2>
          <p>{t.call}</p>

          <h2>{t.visitHeading}</h2>
          <p>{t.visit}</p>
          {analyticsEnabled && <p>{t.analytics}</p>}

          <h2>{t.rightsHeading}</h2>
          <p>
            {before}
            <a href={PHONE_MAIN.href}>{PHONE_MAIN.label}</a>
            {middle}
            <a href={`mailto:${EMAILS[0]}`}>{EMAILS[0]}</a>
            {after}
          </p>
        </div>
      </section>
    </>
  );
}
