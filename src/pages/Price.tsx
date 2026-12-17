import React from 'react';
import { CallToAction } from '../components/ContactButtons';
import { QuoteCalculator } from '../components/QuoteCalculator';
import { price } from '../content/price';
import { useLang } from '../i18n';

export function Price() {
  const t = price[useLang()];
  return (
    <>
      <section className="hero hero-text">
        <div className="wrap narrow">
          <h1>{t.heading}</h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>
      <QuoteCalculator />
      <section className="section section-white">
        <div className="wrap narrow">
          <h2>{t.areaHeading}</h2>
          <p>{t.areaText}</p>
          <table>
            <thead>
              <tr>
                {t.areaColumns.map((label) => (
                  <th key={label} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.areaRows.map(([height, area]) => (
                <tr key={height}>
                  <td>{height}</td>
                  <td>{area}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h2>{t.exampleHeading}</h2>
          <ol>
            {t.example.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          <h2>{t.changesHeading}</h2>
          <dl>
            {t.changes.map(({ title, text }) => (
              <React.Fragment key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </React.Fragment>
            ))}
          </dl>
          <h2>{t.checkHeading}</h2>
          <p>{t.checkText}</p>
          <ul>
            {t.check.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
