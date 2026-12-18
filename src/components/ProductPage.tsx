import React from 'react';
import { products, ProductKey } from '../config/prices';
import { useLang } from '../i18n';
import { CallToAction, ContactButtons } from './ContactButtons';
import { Photo } from './Photo';
import { QuoteCalculator } from './QuoteCalculator';

interface PageHeroProps {
  heading: string;
  intro: string;
  photo: { name: string; alt: string };
  children?: React.ReactNode;
}

/** Top of an inner page: text on the left, photo running to the right edge of the screen. */
export function PageHero({ heading, intro, photo, children }: PageHeroProps) {
  return (
    <section className="page-hero" data-track="hero">
      <div className="page-hero-text">
        <h1>{heading}</h1>
        <p className="lead">{intro}</p>
        {children}
      </div>
      <Photo {...photo} sizes="(min-width: 900px) 50vw, 100vw" eager />
    </section>
  );
}

interface ProductPageProps extends PageHeroProps {
  product: ProductKey;
  /** Replaces the general calculator, as on the boundary wall page. */
  calculator?: React.ReactNode;
}

/** Shared frame for product pages. The page itself supplies the sections in the middle. */
export function ProductPage({ product, children, calculator, ...hero }: ProductPageProps) {
  const name = products[product].name[useLang()];
  return (
    <>
      <PageHero {...hero}>
        <ContactButtons product={name} />
      </PageHero>
      {children}
      {calculator ?? <QuoteCalculator initialProduct={product} />}
      <CallToAction product={name} />
    </>
  );
}
