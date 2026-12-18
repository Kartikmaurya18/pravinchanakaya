import React from 'react';
import { Block } from '../components/Block';
import { CallToAction } from '../components/ContactButtons';
import { PlotDrawing } from '../components/Drawings';
import { DaamCalculator } from '../components/DaamCalculator';
import { formatRupees, WALL_RATE } from '../config/prices';
import { price } from '../content/price';
import { useLang } from '../i18n';

export function Price() {
  const t = price[useLang()];
  return (
    <>
      <section className="page-head page-head-tall">
        <div className="wrap split">
          <h1>{t.heading}</h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>
      <DaamCalculator raised />
      <section className="section">
        <div className="wrap">
          <h2>{t.areaHeading}</h2>
          <p className="lead">{t.areaText}</p>
          <ul className="heights">
            {t.areaRows.map(([height, area]) => (
              // Each block is drawn as tall as its wall, so the four can be compared
              <li key={height} style={{ '--ft': parseInt(height, 10) } as React.CSSProperties}>
                <span className="heights-wall">
                  <b>{height}</b>
                </span>
                <span className="heights-area">
                  {area}
                  <br />
                  {formatRupees(parseInt(area.replace(/,/g, ''), 10) * WALL_RATE)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section-concrete">
        <div className="wrap example">
          <PlotDrawing label={t.example[0]} />
          <div>
            <h2>{t.exampleHeading}</h2>
            <ol>
              {t.example.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>{t.changesHeading}</h2>
          <dl className="reasons">
            {t.changes.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <Block heading={t.checkHeading}>
            <p>{t.checkText}</p>
            <ul className="ticks">
              {t.check.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
