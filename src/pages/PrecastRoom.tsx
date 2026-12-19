import React from 'react';
import { IconCards, SectionHead } from '../components/IconCards';
import { PhotoGrid } from '../components/PhotoGrid';
import { ProductPage } from '../components/ProductPage';
import { productText } from '../content/products';
import { useLang } from '../i18n';

export function PrecastRoom() {
  const t = productText[useLang()].precastRoom;
  return (
    <ProductPage
      product="room-units"
      jumps={t.jumps}
      heading={t.heading}
      intro={t.intro}
      photo={{ name: 'img10', alt: t.heroAlt }}
    >
      <section className="section" id="use">
        <div className="wrap">
          <SectionHead heading={t.useHeading} />
          <IconCards items={t.use} columns={4} />
        </div>
      </section>
      <section className="section section-concrete" id="price">
        <div className="wrap">
          <SectionHead heading={t.priceHeading} intro={t.priceIntro} />
          <IconCards items={t.price} columns={3} />
          <p className="section-note">{t.priceAfter}</p>
        </div>
      </section>
      <PhotoGrid id="photos" heading={t.photosHeading} photos={t.photos} brick />
    </ProductPage>
  );
}
