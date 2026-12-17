import React from 'react';
import { CallToAction, ContactButtons } from '../components/ContactButtons';
import { Photo } from '../components/Photo';
import { QuoteCalculator } from '../components/QuoteCalculator';
import { whatsappUrl } from '../config/contact';
import { formatRupees, products, PricedProduct, ProductKey } from '../config/prices';
import { productPages } from '../config/productPages';
import { home } from '../content/home';
import { useLang, useStrings } from '../i18n';

const cardPhotos: Partial<Record<ProductKey, string>> = {
  'boundary-wall': 'img3',
  'industrial-wall': 'img9',
  'room-units': 'img10'
};

export function Home() {
  const lang = useLang();
  const s = useStrings();
  const t = home[lang];
  const keys = Object.keys(products) as ProductKey[];

  return (
    <>
      <section className="hero" data-track="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>{t.heading}</h1>
            <p className="lead">{t.intro}</p>
            <ContactButtons />
          </div>
          <Photo name="img5" alt={t.heroAlt} sizes="(min-width: 900px) 560px, 100vw" eager />
        </div>
      </section>

      <section className="section section-white" id="products" data-track="products">
        <div className="wrap">
          <h2>{t.productsHeading}</h2>
          <div className="cards">
            {keys.map((key) => {
              const href = productPages[key];
              const card = t.products[key];
              const photoName = cardPhotos[key];
              const item: PricedProduct = products[key];
              if (!href || !card || !photoName) return null;
              return (
                <article key={key} className="card">
                  <Photo name={photoName} alt={card.alt} sizes="(min-width: 768px) 360px, 100vw" />
                  <div className="card-body">
                    <h3>
                      <a href={href}>{item.name[lang]}</a>
                    </h3>
                    <p>{card.text}</p>
                    <div className="card-end">
                      <span className="card-price">
                        {item.price === null ? t.askForPrice : `${formatRupees(item.price)} / ${item.unit}`}
                      </span>
                      <a href={href} className="button button-outline" aria-label={`${t.readMore}: ${item.name[lang]}`}>
                        {t.readMore}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <h3 className="also-heading">{t.alsoHeading}</h3>
          <ul className="also">
            {keys
              .filter((key) => !productPages[key])
              .map((key) => (
                <li key={key}>
                  <a
                    href={whatsappUrl(s.askAbout(products[key].name[lang]))}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-product={key}
                  >
                    {products[key].name[lang]}: {t.askForPrice}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <QuoteCalculator />

      <section className="section section-white">
        <div className="wrap">
          <h2>{t.stepsHeading}</h2>
          <ol className="steps">
            {t.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="photos">
        <div className="wrap">
          <h2>{t.photosHeading}</h2>
          <div className="photos">
            {t.photos.map((item) => (
              <figure key={item.name}>
                <Photo name={item.name} alt={item.alt} sizes="(min-width: 768px) 270px, 50vw" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="wrap">
          <h2>{t.compareHeading}</h2>
          <table className="compare">
            <thead>
              <tr>
                <td />
                <th scope="col">{t.comparePrecast}</th>
                <th scope="col">{t.compareBrick}</th>
              </tr>
            </thead>
            <tbody>
              {t.compare.map(([label, precast, brick]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td data-label={t.comparePrecast}>{precast}</td>
                  <td data-label={t.compareBrick}>{brick}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" data-track="faq">
        <div className="wrap narrow">
          <h2>{t.faqHeading}</h2>
          {/* details keeps every answer in the HTML, collapsed by design only */}
          {t.faq.map(({ q, a }) => (
            <details key={q} className="faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}
