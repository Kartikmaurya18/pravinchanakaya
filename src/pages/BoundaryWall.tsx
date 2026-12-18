import React from 'react';
import { Block } from '../components/Block';
import { DaamCalculator } from '../components/DaamCalculator';
import { PhotoGrid } from '../components/PhotoGrid';
import { ProductPage } from '../components/ProductPage';
import { productText } from '../content/products';
import { useLang, useLocalPath } from '../i18n';

export function BoundaryWall() {
  const t = productText[useLang()].boundaryWall;
  const local = useLocalPath();
  const [factoryBefore, factoryLink, factoryAfter] = t.factory;
  const [lengthBefore, lengthLink, lengthAfter] = t.length;

  return (
    <ProductPage
      product="boundary-wall"
      calculator={<DaamCalculator />}
      heading={t.heading}
      intro={t.intro}
      photo={{ name: 'img3', alt: t.heroAlt }}
    >
      <section className="section">
        <div className="wrap">
          <Block heading={t.howHeading}>
            <p className="lead">{t.howLead}</p>
            <p>{t.howText}</p>
          </Block>
          <Block heading={t.whereHeading}>
            <ul className="ticks">
              {t.where.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              {factoryBefore}
              <a href={local('/products/industrial-wall/')}>{factoryLink}</a>
              {factoryAfter}
            </p>
          </Block>
        </div>
      </section>
      <PhotoGrid heading={t.photosHeading} photos={t.photos} brick />
      <section className="section">
        <div className="wrap">
          <Block heading={t.needHeading}>
            <ul className="ticks">
              {t.need.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              {lengthBefore}
              <a href={local('/boundary-wall-price/')}>{lengthLink}</a>
              {lengthAfter}
            </p>
          </Block>
          <Block heading={t.beforeHeading}>
            <p>{t.before}</p>
          </Block>
        </div>
      </section>
    </ProductPage>
  );
}
