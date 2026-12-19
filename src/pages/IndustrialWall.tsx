import React from 'react';
import { IconCards, IconSteps, SectionHead } from '../components/IconCards';
import { ProductPage } from '../components/ProductPage';
import { SendList } from '../components/SendList';
import { products } from '../config/prices';
import { productText } from '../content/products';
import { useLang } from '../i18n';

export function IndustrialWall() {
  const lang = useLang();
  const t = productText[lang].industrialWall;
  return (
    <ProductPage
      product="industrial-wall"
      jumps={t.jumps}
      heading={t.heading}
      intro={t.intro}
      photo={{ name: 'img9', alt: t.heroAlt }}
    >
      <section className="section" id="why">
        <div className="wrap">
          <SectionHead heading={t.whyHeading} intro={t.why} />
          <IconSteps items={t.whySteps} />
        </div>
      </section>
      <section className="section section-concrete" id="send">
        <div className="wrap">
          <SendList heading={t.sendHeading} items={t.send} product={products['industrial-wall'].name[lang]} />
        </div>
      </section>
      <section className="section" id="ask">
        <div className="wrap">
          <SectionHead heading={t.askHeading} intro={t.askIntro} />
          <IconCards items={t.ask} columns={2} />
        </div>
      </section>
    </ProductPage>
  );
}
