import React from 'react';
import { CircleCheck } from 'lucide-react';
import { CallToAction } from '../components/ContactButtons';
import { PlotDrawing } from '../components/Drawings';
import { DaamCalculator } from '../components/DaamCalculator';
import { IconCards, SectionHead } from '../components/IconCards';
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
          <SectionHead heading={t.changesHeading} />
          <IconCards items={t.changes} columns={3} />
          <div className="check-card">
            <div>
              <h2>{t.checkHeading}</h2>
              <p>{t.checkText}</p>
            </div>
            <ul className="chips">
              {t.check.map((item) => (
                <li key={item}>
                  <CircleCheck aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
