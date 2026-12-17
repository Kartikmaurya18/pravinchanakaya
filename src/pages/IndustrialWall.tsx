import React from 'react';
import { Block } from '../components/Block';
import { ProductPage } from '../components/ProductPage';

export function IndustrialWall() {
  return (
    <ProductPage
      product="industrial-wall"
      heading="Precast boundary walls for factories and large sites"
      intro="Long RCC walls for factories, warehouses, schools and plotting schemes, made near Varanasi and fitted on site."
      photo={{ name: 'img9', alt: 'Long precast wall around a large open ground' }}
    >
      <section className="section">
        <div className="wrap">
          <Block heading="Why precast suits a long wall">
            <p className="lead">
              A long wall is the same post and panel repeated many times. The panels can be cast at the yard while the
              footing is being dug on site, so the two jobs run side by side.
            </p>
          </Block>
          <Block heading="What to send us">
            <ul className="ticks">
              <li>A site plan, or the length of each side</li>
              <li>The height you need, and anything going on top, such as wire fencing</li>
              <li>The number and width of gates</li>
              <li>The date by which the wall must be finished</li>
              <li>Any tender or BOQ you are working from</li>
            </ul>
          </Block>
          <Block heading="What to ask for in the quotation">
            <p>Ask every supplier for the same details, so that you can compare them fairly.</p>
            <ul className="ticks">
              <li>Panel thickness, and distance between posts</li>
              <li>Concrete grade, and the steel used</li>
              <li>Footing size for your ground</li>
              <li>Whether transport, unloading, fitting and GST are included</li>
            </ul>
          </Block>
        </div>
      </section>
    </ProductPage>
  );
}
