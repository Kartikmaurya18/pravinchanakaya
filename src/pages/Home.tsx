import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CallToAction, ContactButtons } from '../components/ContactButtons';
import { Photo } from '../components/Photo';
import { DaamCalculator } from '../components/DaamCalculator';
import { whatsappUrl } from '../config/contact';
import { formatRupees, products, PricedProduct, ProductKey } from '../config/prices';
import { PHOTO_SIZES } from '../config/photos';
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
      <section className="home-hero" data-track="hero">
        <div className="wrap split">
          <h1>{t.heading}</h1>
          <div>
            <p className="lead">{t.intro}</p>
            <ContactButtons />
          </div>
        </div>
        <Photo name="hero" alt={t.heroAlt} sizes="100vw" eager />
      </section>

      <DaamCalculator compact raised />

      <section className="section" id="products" data-track="products">
        <div className="wrap">
          <h2>{t.productsHeading}</h2>
          <div className="cards">
            {keys.map((key, index) => {
              const href = productPages[key];
              const card = t.products[key];
              const photoName = cardPhotos[key];
              const item: PricedProduct = products[key];
              if (!href || !card || !photoName) return null;
              return (
                <article key={key} className="card">
                  <Photo name={photoName} alt={card.alt} sizes={index === 0 ? PHOTO_SIZES.cardMain : PHOTO_SIZES.cardSide} />
                  <div className="card-body">
                    <h3>
                      <a href={href}>{item.name[lang]}</a>
                    </h3>
                    <p>{card.text}</p>
                    <p className="card-end">
                      {item.price === null ? t.askForPrice : `${formatRupees(item.price)} / ${s.units[item.unit]}`}
                      <ArrowRight aria-hidden="true" />
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="also">
            <h3>{t.alsoHeading}</h3>
            <ul>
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
        </div>
      </section>

      <section className="work">
        <Photo name={t.workPhoto.name} alt={t.workPhoto.alt} sizes="(min-width: 900px) 42vw, 100vw" />
        <div className="work-text">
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
          <div className="photos photos-home">
            {t.photos.map((item, index) => (
              <figure key={item.name}>
                <Photo name={item.name} alt={item.alt} sizes={index === 0 ? PHOTO_SIZES.gridFirst : PHOTO_SIZES.gridOther} />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-concrete">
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
        <div className="wrap block">
          <h2>{t.faqHeading}</h2>
          <div>
            {/* details keeps every answer in the HTML, collapsed by design only */}
            {t.faq.map(({ q, a }) => (
              <details key={q} className="faq">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
