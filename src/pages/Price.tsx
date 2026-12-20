import React from 'react';
import { CircleCheck } from 'lucide-react';
import { CallToAction } from '../components/ContactButtons';
import { PlotDrawing } from '../components/Drawings';
import { DaamCalculator } from '../components/DaamCalculator';
import { IconCards, SectionHead } from '../components/IconCards';
import { addGst, formatRupees, HIGHEST_WALL, WALL_HEIGHTS, wallRate } from '../config/prices';
import { price, together } from '../content/price';
import { useLang, useStrings } from '../i18n';

export function Price() {
  const t = price[useLang()];
  const s = useStrings();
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
          {/* Each wall is drawn to scale, so they can be compared */}
          <ul className="heights" style={{ '--highest': HIGHEST_WALL } as React.CSSProperties}>
            {WALL_HEIGHTS.map((feet) => {
              const area = feet * 100;
              const rate = wallRate(feet);
              return (
                <li key={feet} style={{ '--ft': feet } as React.CSSProperties}>
                  <span className="heights-wall">
                    <b>{`${feet} ${s.ft}`}</b>
                  </span>
                  <span>{`${formatRupees(rate)} × ${together(`${area.toLocaleString('en-IN')} ${s.units['sq ft']}`)}`}</span>
                  <b>{formatRupees(addGst(area * rate).total)}</b>
                </li>
              );
            })}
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
