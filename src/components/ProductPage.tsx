import React from 'react';
import { products, ProductKey } from '../config/prices';
import { useLang, useStrings } from '../i18n';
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
  /** Links under the top of the page to its sections, for long pages on phones. */
  jumps?: { id: string; label: string }[];
}

/** Shared frame for product pages. The page itself supplies the sections in the middle. */
export function ProductPage({ product, children, calculator, jumps, ...hero }: ProductPageProps) {
  const name = products[product].name[useLang()];
  const t = useStrings();
  return (
    <>
      <PageHero {...hero}>
        <ContactButtons product={name} />
        {/* Under the buttons, so they are on the first screen of a phone */}
        {jumps && (
          <nav className="jumps" aria-label={t.onThisPage}>
            {jumps.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        )}
      </PageHero>
      {children}
      {calculator ?? <QuoteCalculator initialProduct={product} />}
      <CallToAction product={name} />
    </>
  );
}
