import React from 'react';
import { Block } from '../components/Block';
import { ProductPage } from '../components/ProductPage';
import { productText } from '../content/products';
import { useLang } from '../i18n';

export function IndustrialWall() {
  const t = productText[useLang()].industrialWall;
  return (
    <ProductPage
      product="industrial-wall"
      heading={t.heading}
      intro={t.intro}
      photo={{ name: 'img9', alt: t.heroAlt }}
    >
      <section className="section">
        <div className="wrap">
          <Block heading={t.whyHeading}>
            <p className="lead">{t.why}</p>
          </Block>
          <Block heading={t.sendHeading}>
            <ul className="ticks">
              {t.send.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
          <Block heading={t.askHeading}>
            <p>{t.askIntro}</p>
            <ul className="ticks">
              {t.ask.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
        </div>
      </section>
    </ProductPage>
  );
}
