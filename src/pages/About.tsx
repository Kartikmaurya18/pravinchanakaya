import React from 'react';
import { CallToAction } from '../components/ContactButtons';
import { Photo } from '../components/Photo';

export function About() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>About Chanakya Cement Products</h1>
            <p className="lead">
              We make precast RCC boundary walls near Varanasi, and we fit them. We are a wall maker, not a brand of
              cement.
            </p>
          </div>
          <Photo
            name="img13"
            alt="Chanakya Cement Products sign made from precast wall panels"
            sizes="(min-width: 900px) 560px, 100vw"
            eager
          />
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap narrow">
          <h2>What we do</h2>
          <p>We cast concrete posts and panels at our yard, bring them to your plot and put the wall up.</p>
          <ul>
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
          <h2>What to check before you order</h2>
          <p>
            Ask to see the panels, check their thickness and the steel, and ask where you can look at a finished wall
            near you. Do this with any supplier, not only with us.
          </p>
          <p>
            Our phone numbers and address are on the <a href="/contact/">contact page</a>. Please call before you visit.
          </p>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
