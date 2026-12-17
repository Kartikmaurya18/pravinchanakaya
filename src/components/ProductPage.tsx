import React from 'react';
import { products, ProductKey } from '../config/prices';
import { CallToAction, ContactButtons } from './ContactButtons';
import { Photo } from './Photo';
import { QuoteCalculator } from './QuoteCalculator';

interface ProductPageProps {
  product: ProductKey;
  heading: string;
  intro: string;
  hero: { name: string; alt: string };
  children: React.ReactNode;
}

/** Shared frame for product pages. The page itself supplies the sections in the middle. */
export function ProductPage({ product, heading, intro, hero, children }: ProductPageProps) {
  const name = products[product].name.en;
  return (
    <>
      <section className="hero" data-track="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>{heading}</h1>
            <p className="lead">{intro}</p>
            <ContactButtons product={name} />
          </div>
          <Photo {...hero} sizes="(min-width: 900px) 560px, 100vw" eager />
        </div>
      </section>
      {children}
      <QuoteCalculator initialProduct={product} />
      <CallToAction product={name} />
    </>
  );
}
