import React from 'react';
import { Block } from '../components/Block';
import { CallToAction } from '../components/ContactButtons';
import { PageHero } from '../components/ProductPage';

export function About() {
  return (
    <>
      <PageHero
        heading="About Chanakya Cement Products"
        intro="We make precast RCC boundary walls near Varanasi, and we fit them. We are a wall maker, not a brand of cement."
        photo={{ name: 'img13', alt: 'Chanakya Cement Products sign made from precast wall panels' }}
      />
      <section className="section">
        <div className="wrap">
          <Block heading="What we do">
            <p className="lead">
              We cast concrete posts and panels at our yard, bring them to your plot and put the wall up.
            </p>
            <ul className="ticks">
              <li>
                <a href="/products/precast-boundary-wall/">Boundary walls</a> for plots, houses and farms
              </li>
              <li>
                <a href="/products/industrial-wall/">Long walls</a> for factories, schools and large sites
              </li>
              <li>
                <a href="/products/precast-room/">Precast rooms</a> for guards, storage and site offices
              </li>
            </ul>
          </Block>
          <Block heading="What to check before you order">
            <p>
              Ask to see the panels, check their thickness and the steel, and ask where you can look at a finished wall
              near you. Do this with any supplier, not only with us.
            </p>
            <p>
              Our phone numbers and address are on the <a href="/contact/">contact page</a>. Please call before you
              visit.
            </p>
          </Block>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
