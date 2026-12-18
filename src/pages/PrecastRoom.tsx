import React from 'react';
import { Block } from '../components/Block';
import { PhotoGrid } from '../components/PhotoGrid';
import { ProductPage } from '../components/ProductPage';
import { productText } from '../content/products';
import { useLang } from '../i18n';

export function PrecastRoom() {
  const t = productText[useLang()].precastRoom;
  return (
    <ProductPage
      product="room-units"
      heading={t.heading}
      intro={t.intro}
      photo={{ name: 'img10', alt: t.heroAlt }}
    >
      <section className="section">
        <div className="wrap">
          <Block heading={t.useHeading}>
            <ul className="ticks">
              {t.use.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
          <Block heading={t.priceHeading}>
            <p>{t.priceIntro}</p>
            <ul className="ticks">
              {t.price.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{t.priceAfter}</p>
          </Block>
        </div>
      </section>
      <PhotoGrid heading={t.photosHeading} photos={t.photos} brick />
    </ProductPage>
  );
}
