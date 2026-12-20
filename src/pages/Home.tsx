import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CallToAction, ContactButtons } from '../components/ContactButtons';
import { Photo } from '../components/Photo';
import { PhotoGrid } from '../components/PhotoGrid';
import { DaamCalculator } from '../components/DaamCalculator';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { whatsappUrl } from '../config/contact';
import { formatRupees, GST_LABEL, products, PricedProduct, ProductKey, WALL_RATE } from '../config/prices';
import { PHOTO_SIZES } from '../config/photos';
import { productPages } from '../config/productPages';
import { home } from '../content/home';
import { useLang, useLocalPath, useStrings } from '../i18n';

const cardPhotos: Partial<Record<ProductKey, string>> = {
  'boundary-wall': 'img3',
  'industrial-wall': 'img9',
  'room-units': 'img10'
};

export function Home() {
  const lang = useLang();
  const s = useStrings();
  const t = home[lang];
  const local = useLocalPath();
  const keys = Object.keys(products) as ProductKey[];

  return (
    <>
      <section className="home-hero" data-track="hero">
        <div className="wrap split">
          <h1>{t.heading}</h1>
          <div>
            {/* The first question is the rate, so it is answered on the first screen */}
            <p className="price-badge">
              <span className="price-badge-amount">{formatRupees(WALL_RATE)}</span>
              <span className="price-badge-unit">
                {t.priceUnit} + {GST_LABEL}
              </span>
              <span className="price-badge-note">{t.priceNote}</span>
            </p>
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
                      <a href={local(href)}>{item.name[lang]}</a>
                    </h3>
                    <p>{card.text}</p>
                    <p className="card-end">
                      {item.price === null ? t.askForPrice : `${formatRupees(item.price)} / ${s.units[item.unit]} + ${GST_LABEL}`}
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
                      {products[key].name[lang]}
                      <span>
                        {t.askForPrice}
                        <WhatsAppIcon />
                      </span>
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

      <PhotoGrid id="photos" heading={t.photosHeading} intro={t.photosIntro} photos={t.photos} />

      <section className="section" data-track="faq">
        <div className="wrap block">
          <h2>{t.faqHeading}</h2>
          <div>
            {/* details keeps every answer in the HTML, collapsed by design only */}
            {t.faq.map(({ q, a, more }) => (
              <details key={q} className="faq">
                <summary>{q}</summary>
                <p>
                  {a}
                  {more && (
                    <>
                      {' '}
                      <a href={local(more.path)}>{more.label}</a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
